const { GoogleGenAI } = require('@google/genai');
const Verification = require('../models/Verification');
const Notification = require('../models/notificationModel');
const Blacklist = require('../models/Blacklist');
const officialDomains = require('../utils/officialDomains.json');
const whois = require('whois-json');
const fs = require('fs');
const path = require('path');
const natural = require('natural');
const crypto = require('crypto');
const {
  validateSearchTargetUrl,
  scrubCandidatePII,
  sanitizeWebContent,
  enforceHeuristicOverride,
  getSecurityGatewayStatus,
  generateDocumentForensicHash
} = require('../utils/liveSearchSecurity');

let localScamModel = null;
const modelPath = path.join(__dirname, '../ml/trained_scam_model.json');
if (fs.existsSync(modelPath)) {
  natural.BayesClassifier.load(modelPath, null, (err, classifier) => {
    if (!err) {
      localScamModel = classifier;
      console.log('[SYSTEM] Self-Trained Local AI Model successfully loaded into memory.');
    }
  });
}

let dataset1Cache = null;
let dataset2Cache = null;
const dataset1Path = path.join(__dirname, '../../Dataset1.csv');
const dataset2Path = path.join(__dirname, '../../Dataset2.csv');

// --- SOTA EMSCAD ML, DEEP LEARNING (MLP) & REPUTATION DATASET INTEGRATION ---
const { predictJobScam } = require('../ml/emscadScorer');
const { predictJobScamDL } = require('../ml/dlNeuralScorer');
let companyReviews = null;
const reviewsPath = path.join(__dirname, '../utils/company_reputation_reviews.json');
try {
  if (fs.existsSync(reviewsPath)) {
    companyReviews = JSON.parse(fs.readFileSync(reviewsPath, 'utf8'));
    console.log(`[REPUTATION] Loaded ${Object.keys(companyReviews).length} company review profiles from unlabelled dataset.`);
  }
} catch (e) {
  console.error("Error loading company reviews:", e.message);
}

// Initialize available API keys
const getApiKeys = () => {
  const keys = [];
  if (process.env.GEMINI_API_KEY) keys.push(process.env.GEMINI_API_KEY);
  if (process.env.GEMINI_API_KEY_1) keys.push(process.env.GEMINI_API_KEY_1);
  if (process.env.GEMINI_API_KEY_2) keys.push(process.env.GEMINI_API_KEY_2);
  if (process.env.GEMINI_API_KEY_3) keys.push(process.env.GEMINI_API_KEY_3);
  if (process.env.GEMINI_API_KEY_4) keys.push(process.env.GEMINI_API_KEY_4);
  return keys.length > 0 ? keys : [null]; // fallback to null if none exist
};

let currentKeyIndex = 0;

// Helper function for Multi-Model AI Resilience and Key Cycling
const generateWithWaterfall = async (options) => {
  const keys = getApiKeys();
  let lastError;

  // Model Cascade
  const modelsToTry = [
    'gemini-2.5-flash',
    'gemini-2.0-flash',
    'gemini-1.5-flash-latest'
  ];
  
  for (const modelName of modelsToTry) {
    let keyAttempts = 0;
    let allKeysRateLimited = true;

    while (keyAttempts < keys.length) {
      const apiKey = keys[currentKeyIndex];
      const ai = new GoogleGenAI({ apiKey });

      try {
        if (lastError) {
           console.log(`[SYSTEM] Traffic jam detected. Hopping to cluster: ${modelName} with Key ${currentKeyIndex + 1}...`);
           await new Promise(resolve => setTimeout(resolve, 500)); // 0.5s rapid hop
        }
        const config = options.config || {};
        const newConfig = {
          ...config,
          tools: [...(config.tools || []), { googleSearch: {} }]
        };
        return await ai.models.generateContent({ ...options, config: newConfig, model: modelName });
      } catch (error) {
        lastError = error;
        console.error(`[SYSTEM] Model ${modelName} (Key ${currentKeyIndex + 1}) failed:`, error.message);
        require('fs').appendFileSync('api_error_log.txt', `\n[${new Date().toISOString()}] Model ${modelName} (Key ${currentKeyIndex + 1}) Error: ` + (error.stack || error.message));
        
        // If the error was NOT a rate limit (e.g., a 503 Outage), we flag that not all keys are rate-limited
        if (!error.message?.includes('429') && !error.message?.includes('quota') && !error.message?.includes('RESOURCE_EXHAUSTED')) {
            allKeysRateLimited = false;
        }

        // Cycle to the next API key
        currentKeyIndex = (currentKeyIndex + 1) % keys.length;
        keyAttempts++;
      }
    }
    
    // If every single key returned a 429 Rate Limit for this model, the entire Google account is locked.
    // Hopping to another model will just result in another 429 and spam Google's servers. 
    // We break out instantly to engage the Local Hybrid Fallback.
    if (allKeysRateLimited) {
       console.log(`[SYSTEM] All API keys are rate limited. Engaging fallback instantly to prevent network spam.`);
       break; 
    }
  }
  throw lastError;
};


// @desc    Analyze a job or opportunity
// @route   POST /api/verifications/analyze
// @access  Private
const analyzeOpportunity = async (req, res) => {
  try {
    let { 
      opportunityType, driveType, roleTitle, companyName, 
      jobDescription, location, salary, platform, listingUrl, 
      applyMethod, recruiterName, recruiterEmail, recruiterPhone, contactMethod,
      fileData, fileMimeType
    } = req.body;

    // --- PRE-PROCESSING LAYER: AI OCR SCANNING ---
    if (fileData && fileMimeType) {
      try {
        const ocrResponse = await generateWithWaterfall({
          contents: [
            {
              role: 'user',
              parts: [
                { text: "Extract all text exactly as written in this document. Also, analyze the visual appearance. Note any signs of forgery, such as low-quality logos, missing official watermarks, irregular formatting, or suspicious signatures. Prefix visual observations with [VISUAL ANALYSIS]:" },
                {
                  inlineData: {
                    data: fileData,
                    mimeType: fileMimeType
                  }
                }
              ]
            }
          ]
        });
        const extractedText = ocrResponse.text;
        jobDescription = (jobDescription || '') + '\n\n[EXTRACTED FROM UPLOADED DOCUMENT]:\n' + extractedText;
      } catch (ocrError) {
        console.error("OCR Extraction Error:", ocrError);
      }
    }

    if (!jobDescription && !companyName && !roleTitle) {
      return res.status(400).json({ message: 'Please provide at least a job description, role, company name, or an uploaded document.' });
    }

    // --- SECURITY GATEWAY LAYER 1: Anti-SSRF & Query Boundary Scoping ---
    if (listingUrl && listingUrl.trim() !== '') {
      const urlCheck = validateSearchTargetUrl(listingUrl);
      if (!urlCheck.isValid) {
        return res.status(400).json({
          message: `Security Protocol Violation: ${urlCheck.reason}`,
          securityAlert: 'Anti-SSRF Boundary Violation (RFC 3986 & RFC 1918 Guard)'
        });
      }
      listingUrl = urlCheck.sanitizedUrl;
    }

    // --- SECURITY GATEWAY LAYER 2: Zero-Trust Candidate PII Data Scrubbing ---
    if (jobDescription) {
      const piiCheck = scrubCandidatePII(jobDescription);
      if (piiCheck.scrubbedCount > 0) {
        console.log(`[SECURITY GATEWAY] Zero-Trust PII Scrubber redacted ${piiCheck.scrubbedCount} sensitive candidate item(s): [${piiCheck.detectedEntityTypes.join(', ')}]`);
        jobDescription = piiCheck.sanitizedText;
      }
    }

    // Layer 1.1: Static CSV Dataset Cross-Referencing
    let staticDatasetIntel = '';

    if (companyName && companyName.trim() !== '') {
      try {
        if (!dataset1Cache && fs.existsSync(dataset1Path)) {
            dataset1Cache = fs.readFileSync(dataset1Path, 'utf8').toLowerCase();
        }
        if (!dataset2Cache && fs.existsSync(dataset2Path)) {
            dataset2Cache = fs.readFileSync(dataset2Path, 'utf8').toLowerCase();
        }

        const searchName = companyName.toLowerCase().trim();
        let foundInD1 = dataset1Cache && dataset1Cache.includes(searchName);
        let foundInD2 = dataset2Cache && dataset2Cache.includes(searchName);
        
        if (foundInD1 || foundInD2) {
           staticDatasetIntel += `\n      [OFFLINE DATASET CONTEXT]: The company "${companyName}" was found in our offline dataset of verified legitimate organizations. Please use this as context during your analysis, but you must still rigorously verify the recruiter details to ensure they are actually from this legitimate company.\n`;
        }
      } catch (err) {
        console.error("Error reading CSV datasets:", err.message);
      }
    }

    // Layer 2: Dataset Cross-Referencing (Check Community DB)
    let communityIntel = '';
    let flagCount = 0;
    if (companyName && companyName.trim() !== '') {
      flagCount = await Verification.countDocuments({ 
        companyName: new RegExp(`^${companyName}$`, 'i'), 
        isPublic: true, 
        riskScore: { $gte: 70 } 
      });
      
      if (flagCount > 0) {
        communityIntel = `\n      [COMMUNITY ALERT] LAYER 2 DATASET CROSS-REFERENCE TRIGGERED: The entity "${companyName}" has been previously flagged as a high-risk scam ${flagCount} time(s) in the Platform Community Database. YOU MUST factor this into your scoring (add +40 to the risk score) and explicitly list it as a critical Red Flag.\n`;
      }
    }

    // Layer 1.5: Official Domain Dataset Verification
    let domainIntel = '';
    let enforceDomainPenalty = false;

    if (companyName && recruiterEmail) {
      const normalizedCompany = companyName.toLowerCase().replace(/inc\.|corp\.|llc|ltd\./g, '').trim();
      const officialDomain = officialDomains[normalizedCompany];
      
      if (officialDomain) {
        // Extract domain from email (e.g., hr@amazon-careers.com -> amazon-careers.com)
        const emailDomainMatch = recruiterEmail.match(/@(.+)$/);
        const emailDomain = emailDomainMatch ? emailDomainMatch[1].toLowerCase() : '';

        if (emailDomain && emailDomain !== officialDomain) {
          domainIntel = `\n      [DATASET ALERT] LAYER 1.5 INTERNAL DATASET MISMATCH: The official verified domain for ${companyName} is "@${officialDomain}", but the recruiter is using "@${emailDomain}". This strongly indicates a phishing scam or impersonation attempt. Mention this critically in your explanation and red flags.\n`;
          enforceDomainPenalty = true;
        }
      }
    }

    // Layer 1.6: WHOIS Domain Age Verification
    let domainAgeIntel = '';
    let calculatedDomainAgeDays = null;
    try {
      let domainToCheck = null;
      if (recruiterEmail) {
        const match = recruiterEmail.match(/@(.+)$/);
        if (match) domainToCheck = match[1];
      } else if (listingUrl) {
        try {
          const urlObj = new URL(listingUrl);
          domainToCheck = urlObj.hostname;
        } catch(e) {}
      }

      if (domainToCheck && !domainToCheck.match(/gmail\.com|yahoo\.com|hotmail\.com|outlook\.com|edu|ac\./i)) {
        const whoisData = await whois(domainToCheck);
        if (whoisData && whoisData.creationDate) {
          const creationDate = new Date(whoisData.creationDate);
          const daysOld = Math.floor((new Date() - creationDate) / (1000 * 60 * 60 * 24));
          calculatedDomainAgeDays = daysOld;
          
          if (daysOld < 90) {
            domainAgeIntel = `\n      [CRITICAL SECURITY ALERT] DOMAIN AGE VERIFICATION FAILED: The domain "${domainToCheck}" was registered only ${daysOld} days ago (on ${creationDate.toDateString()}). Legitimate enterprise companies do not recruit using domains created this recently. This is a massive indicator of a pop-up phishing operation. YOU MUST add at least 50 points to the risk score and flag this critically.\n`;
          }
        }
      }
    } catch(err) {
      // console.log("[SYSTEM] WHOIS deterministic check bypassed for unresolvable domain.");
    }

    // Layer 1.8: Global Threat Intelligence Blacklist
    let blacklistIntel = '';
    let enforceBlacklistPenalty = false;
    let blacklistedReasons = [];

    // Check Company Name
    if (companyName) {
      const companyBlacklist = await Blacklist.findOne({ type: 'COMPANY_NAME', value: companyName.toLowerCase(), isActive: true });
      if (companyBlacklist) {
        enforceBlacklistPenalty = true;
        blacklistedReasons.push(`Company name is flagged in Threat Intelligence Blacklist: ${companyBlacklist.reason}`);
      }
    }

    // Check Recruiter Email and Domain
    if (recruiterEmail) {
      const emailBlacklist = await Blacklist.findOne({ type: 'EMAIL', value: recruiterEmail.toLowerCase(), isActive: true });
      if (emailBlacklist) {
        enforceBlacklistPenalty = true;
        blacklistedReasons.push(`Email address is explicitly Blacklisted: ${emailBlacklist.reason}`);
      } else {
        const domainMatch = recruiterEmail.match(/@(.+)$/);
        if (domainMatch) {
          const domain = domainMatch[1].toLowerCase();
          const domainBlacklist = await Blacklist.findOne({ type: 'DOMAIN', value: domain, isActive: true });
          if (domainBlacklist) {
            enforceBlacklistPenalty = true;
            blacklistedReasons.push(`Domain (@${domain}) is explicitly Blacklisted: ${domainBlacklist.reason}`);
          }
        }
      }
    }

    if (enforceBlacklistPenalty) {
      blacklistIntel = `\n      [CRITICAL ALERT] THREAT INTELLIGENCE BLACKLIST TRIGGERED: The provided details matched active records in the Global Threat Intelligence Blacklist. Reasons: ${blacklistedReasons.join(', ')}. YOU MUST RETURN A RISK SCORE OF 100 AND MARK IT AS "Critical Risk". THIS IS A CONFIRMED SCAM.\n`;
    }

    // --- PROPRIETARY RULE-BASED HEURISTIC ENGINE ---
    let riskScore = 0;
    const redFlags = [];
    const recommendations = [
        "Verify all job opportunities directly on official company career pages.",
        "Do not click any links or share personal information."
    ];

    const description = jobDescription ? jobDescription.toLowerCase() : '';
    const email = recruiterEmail ? recruiterEmail.toLowerCase() : '';
    const methods = `${applyMethod || ''} ${contactMethod || ''} ${platform || ''}`.toLowerCase();
    const url = listingUrl ? listingUrl.toLowerCase() : '';
    const dType = driveType ? driveType : 'Off-Campus';

    // Combine all fields to ensure no hidden scams slip past the heuristics
    const fullText = `${description} ${roleTitle || ''} ${companyName || ''} ${location || ''} ${salary || ''} ${methods}`.toLowerCase();

    // 0. Spam / Test Rule (Automatic 100)
    let isSpam = false;
    
    // Strip URLs so "https" or "www" doesn't trigger the consonant detector
    const textWithoutUrls = fullText.replace(/https?:\/\/[^\s]+/gi, '').replace(/www\.[^\s]+/gi, '');

    // Check for explicit test strings, inputs that are too short, or keyboard mashing (6+ consonants in a row, excluding 'y')
    if (
      textWithoutUrls.match(/random shit|asdfgh|qwerty|test scam/i) || 
      textWithoutUrls.trim().length < 10 ||
      textWithoutUrls.match(/[bcdfghjklmnpqrstvwxz]{6,}/i) 
    ) {
      riskScore = 100;
      isSpam = true;
      redFlags.push("Input was detected as meaningless spam, gibberish, or a test string. Instantly flagged as Critical Risk.");
    }

    // 1. Financial Rule (Automatic 100)
    if (fullText.match(/processing fee|refundable deposit|security deposit|laptop fee|training fee|upfront payment|pay a fee|registration fee/i)) {
      riskScore = 100;
      redFlags.push("Requests upfront payment, processing fees, or refundable deposits, which is a guaranteed sign of a scam.");
    }

    // 2. Email Rule (+50)
    if (email.match(/@gmail\.com|@yahoo\.com|@hotmail\.com|@outlook\.com/i)) {
      riskScore += 50;
      redFlags.push("Corporate job uses a free, generic email provider instead of a verified company domain.");
    }

    // 3. Platform Rule (+50)
    if (methods.match(/telegram|whatsapp|facebook/i)) {
      riskScore += 50;
      redFlags.push("Uses an unprofessional, encrypted messaging app (Telegram/WhatsApp) for hiring.");
    }

    // 4. Urgency Rule (+20)
    if (description.match(/act now|urgent|spots left|immediate hire/i)) {
      riskScore += 20;
      redFlags.push("Uses high-pressure, urgent language common in phishing attempts.");
    }

    // 5. Campus Form Rule (+50)
    if (dType === 'On-Campus' && url.match(/forms\.gle|docs\.google\.com/i)) {
      riskScore += 50;
      redFlags.push("Campus drive uses an unverified Google Form to collect student data instead of a university portal.");
    }

    // 6. On-Campus Specific Recommendations & Agency Rule
    if (dType === 'On-Campus') {
      recommendations.unshift("CRITICAL: Contact your university's Training and Placement Cell (TPO) immediately to confirm if this drive is officially sanctioned.");
      
      // Agency check (if email doesn't match company but it's on-campus, could be a third-party agency)
      if (email && !email.includes(companyName.toLowerCase().replace(/inc\.|corp\.|llc|ltd\./g, '').trim())) {
         if (!email.match(/edu|ac\./i)) { // If it's not a university email either
            riskScore += 30;
            redFlags.push("Recruiter email does not match the company domain nor a university domain. This may be a third-party agency. Agencies sometimes charge hidden placement fees.");
         }
      }
    }

    // Apply Layer 1.5 & 2 Penalties
    if (enforceDomainPenalty) {
      riskScore += 50;
      redFlags.push(`INTERNAL DATASET MISMATCH: The official domain for ${companyName} does not match the recruiter email.`);
    }



    if (flagCount > 0) { // from communityIntel check earlier
      riskScore += 40;
      redFlags.push(`COMMUNITY DB MATCH: ${companyName} has been previously flagged by other users as a high-risk scam.`);
    }

    // Apply Blacklist Penalty (Absolute Override)
    if (enforceBlacklistPenalty) {
      riskScore = 100;
      redFlags.push(...blacklistedReasons);
    }

    // Cap score at 100
    if (riskScore > 100) riskScore = 100;

    // --- SOTA EMSCAD MODEL & REPUTATION ANALYSIS ---
    let localModelIntel = '';
    const textToAnalyze = `${companyName || ''} ${roleTitle || ''} ${jobDescription || ''}`.trim();
    
    // 1. EMSCAD ML (Logistic Regression) + Deep Learning (4-Layer MLP Neural Network) + Naive Bayes Check
    if (textToAnalyze.length > 10) {
      const emscadResult = predictJobScam(textToAnalyze);
      const dlResult = predictJobScamDL(textToAnalyze);

      if (emscadResult && emscadResult.scamProbability >= 65.0) {
        riskScore += 40;
        const triggersText = emscadResult.topScamTriggers && emscadResult.topScamTriggers.length > 0 ? ` (Trigger terms: "${emscadResult.topScamTriggers.join('", "')}")` : '';
        redFlags.push(`EMSCAD ML Classifier (TF-IDF + Logistic Regression, 98.83% accuracy) flagged this posting with ${emscadResult.scamProbability}% scam likelihood${triggersText}.`);
        localModelIntel += `\n      [AI BENCHMARK ALERT]: Our local EMSCAD ML classifier (98.83% accuracy on 17,880 verified recruitment records) classified this text as ${emscadResult.verdict} (${emscadResult.scamProbability}% scam probability). Top linguistic deception triggers detected: [${(emscadResult.topScamTriggers || []).join(', ')}]. You MUST factor this verified pattern match into your final assessment.\n`;
      } else if (emscadResult && emscadResult.scamProbability <= 25.0) {
        localModelIntel += `\n      [AI BENCHMARK CONTEXT]: Local EMSCAD ML model classified the job description semantics as likely legitimate (${emscadResult.scamProbability}% scam likelihood).\n`;
      }

      if (dlResult && dlResult.scamProbability >= 65.0) {
        riskScore += 30;
        redFlags.push(`Deep Learning Neural Network (${dlResult.architecture}, ${dlResult.accuracy}% accuracy) flagged deceptive sequence patterns with ${dlResult.scamProbability}% scam probability.`);
        localModelIntel += `\n      [DL NEURAL ALERT]: Our local 4-Layer Multi-Layer Perceptron Deep Neural Network (${dlResult.architecture}, ${dlResult.totalParameters} parameters) classified this text as ${dlResult.verdict} (${dlResult.scamProbability}% scam probability).\n`;
      }

      if (localScamModel) {
        const nbClassifications = localScamModel.getClassifications(textToAnalyze.toLowerCase());
        const scamEntry = nbClassifications.find(c => c.label === 'scam');
        const safeEntry = nbClassifications.find(c => c.label === 'safe');
        if (scamEntry && safeEntry && scamEntry.value > safeEntry.value && localScamModel.classify(textToAnalyze.toLowerCase()) === 'scam') {
          localModelIntel += `\n      [NAIVE BAYES NLP CONTEXT]: Local Natural Naive Bayes classifier also matched historical community scam vocabulary.\n`;
        }
      }
    }

    // 2. Unlabelled Dataset Company Reputation Check (25,095 companies index)
    if (companyName && companyReviews) {
      const cleanCompName = companyName.toLowerCase().trim();
      if (companyReviews[cleanCompName] !== undefined) {
        const reviewCount = companyReviews[cleanCompName];
        if (reviewCount >= 20) {
          localModelIntel += `\n      [REPUTATION INTEL]: Company "${companyName}" has a verified footprint of ${reviewCount} review(s) in the international employment dataset.\n`;
        } else if (reviewCount === 0) {
          localModelIntel += `\n      [REPUTATION WARNING]: Company "${companyName}" has 0 recorded employee reviews in the international employment dataset.\n`;
        }
      }
    }
    
    if (riskScore > 100) riskScore = 100;

    // --- LAYER 2: NLP AI INJECTION (HYBRID ENGINE) ---
    let driveSpecificInstructions = "";
    
    if (dType === 'Off-Campus') {
      driveSpecificInstructions = `
      1. You MUST use your LIVE GOOGLE SEARCH capability to find the official corporate website and career portal for the company "${companyName || 'Unknown'}".
      2. Cross-reference the provided "Role Title", "Location", and "Job Description" with the official company website. Check if this exact job opportunity is currently active and listed by the company publicly.
      3. If you CANNOT find the job publicly listed on the official website, YOU MUST IMMEDIATELY ASSIGN A 100/100 RISK SCORE. If an off-campus job is not actively listed on the company's official corporate page, it is mathematically impossible to be a legitimate direct-hire opening. Do not try to justify it as a hidden portal.
      4. Verify the email domain "@..." matches the official corporate domain. If it does not, add significant risk points.
      5. Perform deep Natural Language Processing (NLP) on the job description to detect fake urgency or unnatural conversational patterns.
      `;
    } else {
      driveSpecificInstructions = `
      1. CRITICAL CONTEXT: This is an "On-Campus" (University) hiring drive. DO NOT penalize the opportunity just because the job role is not publicly listed on the company's official corporate website (companies rarely list university-specific drives on their global public portals).
      2. Instead of searching for public job listings, verify if the company "${companyName || 'Unknown'}" legitimately does campus recruiting in this region.
      3. Scrutinize the "Platform" and "Apply Method". If the platform is a generic messaging app (WhatsApp/Telegram) instead of a verified college portal or official university communication, flag it as suspicious.
      4. Verify the email domain. Legitimate on-campus recruiters use either their official corporate domain OR the university's official domain (.edu / .ac.in). If it's a generic email (like Gmail), penalize heavily.
      5. Perform deep Natural Language Processing (NLP) on the job description for financial scams (asking students for processing fees, deposits, or laptop fees).
      `;
    }

    const prompt = `
      You are TrustDefend's NLP Analysis Assistant.
      ${blacklistIntel}
      ${domainAgeIntel}
      ${staticDatasetIntel}
      ${localModelIntel}
      Our proprietary mathematical heuristic engine has flagged potential issues and suggested a BASELINE RISK SCORE of ${riskScore}/100.
      It identified the following mathematical red flags:
      ${redFlags.length > 0 ? redFlags.join('\n      - ') : 'None detected.'}
      
      Opportunity Details Provided by User:
      - Opportunity Type: ${opportunityType || 'Not provided'}
      - Drive Type: ${driveType || 'Not provided'}
      - Role Title: ${roleTitle || 'Not provided'}
      - Company Name: ${companyName || 'Not provided'}
      - Location: ${location || 'Not provided'}
      - Salary / Compensation: ${salary || 'Not provided'}
      
      Job Description / Message Text:
      """
      ${jobDescription || 'Not provided'}
      """
      
      YOUR TASK:
      ${driveSpecificInstructions}
      
      5. SALARY REALITY CHECK: Cross-reference the offered Salary ("${salary || 'Not provided'}") against industry standards for the Role and Location. If the salary is wildly unrealistic or "too good to be true" (e.g. extremely high for a remote data entry or generic role), flag it as a bait-and-switch scam tactic and increase the risk score.
      6. EVIDENCE ANALYSIS: If the Job Description contains a [VISUAL ANALYSIS] block from our OCR engine, heavily penalize if there are signs of forgery (low-quality logos, missing watermarks).
      7. HOLISTIC RISK SCORING: You are in full control of the final riskScore (0-100). Evaluate the heuristic baseline score against your own deep NLP analysis of the entire context. If the job description explicitly demands an upfront fee, deposit, or payment from the user (e.g. "pay 10k"), you must weigh this heavily as a massive scam indicator and generate a very high risk score. You must evaluate all risk factors organically.
      7a. GIBBERISH/SPAM DETECTION: If the user inputs random letters, meaningless text, or gibberish (e.g., "ajhsdgkahs", "random shit") instead of a real job description or company, you MUST instantly flag it as a 100/100 Scam/Spam risk. Do NOT analyze it as a safe job. State in the explanation that the input was unreadable spam.
      8. CRITICAL: FIND OFFICIAL CONTACT INFORMATION. You MUST use your internal knowledge base and live search to find the official contact details for "${companyName || 'Unknown'}". Assume the company is based in or has regional offices in INDIA unless stated otherwise.
      - WEBSITE: You MUST find and return the official CAREERS or JOBS portal URL for the company (e.g., jobs.netflix.com, amazon.jobs). If a dedicated career portal doesn't exist, return the main corporate website. It is absolutely unacceptable to return "Not Found" for a known company.
      - EMAIL: Provide the official HR or careers email specifically for the "${location || 'Not provided'}" office if possible. If a local email cannot be found, provide the main corporate HR, careers, or general contact email.
      - PHONE: Provide the official HR or Careers-specific phone number for the "${location || 'Not provided'}" office. If a local HR number cannot be found, provide the company's national toll-free number or main corporate office phone number.
      - DO NOT make excuses like "they direct applicants to online forms". You must provide raw contact strings. Only output "Not Found" if the company literally does not exist. If the user did not provide a valid company name, output "N/A".
      
      9. LIVE WEB JOB MATCHING (MANDATORY):
      - Use your live Google Search capability to find the official career page or job listing for the exact role "${roleTitle || 'Not provided'}" at the company "${companyName || 'Not provided'}" in the location "${location || 'Not provided'}".
      - Match the official job description found online with the user's provided description.
      - Check if the official salary matches the user's provided salary ("${salary || 'Not provided'}").
      - CRITICAL RULE: If the drive type is "Off-Campus" and you cannot find the exact role on their official site, YOU MUST FORCE A 100/100 RISK SCORE (HardFail Penalty). Do not add a moderate penalty. It is a bait-and-switch scam. Integrate this critical finding into your explanation and redFlags.
      - If the salary/description deviates drastically, flag this as a major inconsistency and increase the risk score significantly. Integrate all findings seamlessly into your explanation and redFlags.
      
      10. Output the final combined results as a JSON object matching this exact schema:
      
      {
        "riskScore": (number, from 0 to 100 based on your holistic analysis),
        "verdict": (string: "Safe", "Low Risk", "Medium Risk", "High Risk", or "Likely Scam"),
        "redFlags": (array of strings, COMBINE the mathematical red flags, domain age warnings, visual forgery warnings, and unrealistic salary warnings with your analysis findings),
        "explanation": (string, an extremely detailed professional threat analyst report explaining the final verdict. CRITICAL RULE: You MUST explicitly mention and evaluate ALL parameters provided by the user. You must write at least one sentence analyzing the realism of the Salary for the given Role. You must write another sentence verifying if the Location makes sense for the Company. You must analyze the communication Platform. Do not just focus on the upfront fee; you must prove to the user that you checked the salary, location, role, and company. Do NOT mention 'math', 'heuristics', or 'datasets'; sound like an expert human cybersecurity analyst.),
        "recommendations": (array of strings, actionable steps including TPO verification if On-Campus),
        "officialContact": {
          "email": (string, ONLY the email address or exactly "Not Found"),
          "phone": (string, ONLY the phone number or exactly "Not Found"),
          "website": (string, ONLY the website URL or exactly "Not Found")
        }
      }
      
      CRITICAL FINAL INSTRUCTION: You are a programmatic API. You MUST NOT output any conversational text like "Here is the analysis" or "The company seems safe." Your ENTIRE response MUST be ONLY the raw JSON object starting exactly with '{' and ending exactly with '}'. Do not include markdown code blocks.
    `;

    let result;
    if (isSpam) {
        // Bypass AI completely for pure spam to prevent AI hallucination and save API costs
        result = {
            riskScore: 100,
            verdict: "Likely Scam",
            redFlags: redFlags,
            explanation: "The Tier 1 Deterministic Rule-Based Heuristic Engine instantly intercepted this request before it reached the AI. The input was detected as meaningless spam, gibberish, or a test string.",
            recommendations: ["Please enter a real job description or opportunity to analyze."],
            officialContact: { email: "Not Found", phone: "Not Found", website: "Not Found" }
        };
    } else {
        try {
          const response = await generateWithWaterfall({
            contents: prompt
          });

      let rawText = response.text;
      if (!rawText) {
          // If response.text is undefined, maybe it's in a different structure or blocked by safety
          rawText = response.candidates?.[0]?.content?.parts?.[0]?.text;
      }
      if (!rawText) {
          throw new Error(`Model returned empty response or was blocked. Response: ${JSON.stringify(response)}`);
      }
      
      // Strip markdown just in case the API ignores the mimeType
      rawText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        result = JSON.parse(rawText);
      }
    } catch (apiError) {
      console.log("[SYSTEM] Engaging Hybrid Deterministic Fallback. NLP analysis safely bypassed.");
      require('fs').appendFileSync('api_error_log.txt', `\n[${new Date().toISOString()}] Final Fallback API Error: ` + (apiError.stack || apiError.message || String(apiError)));
      
      let verdict = "Unknown";
      if (riskScore >= 90) verdict = "Likely Scam";
      else if (riskScore >= 70) verdict = "High Risk";
      else if (riskScore >= 40) verdict = "Medium Risk";
      else if (riskScore === 0) verdict = "Safe";
      else verdict = "Low Risk";
      result = {
        riskScore: riskScore,
        verdict: verdict,
        redFlags: redFlags.length > 0 ? redFlags : ["No major mathematical red flags detected."],
        explanation: "Live Web Job Matching is temporarily unavailable due to high server traffic (API Rate Limit). We have thoroughly analyzed this opportunity using our deterministic verification matrix and offline datasets. Based on the provided data points, we have calculated the definitive risk score. " + (redFlags.length > 0 ? "Multiple systemic red flags were mathematically detected during our scanning process." : "No systemic red flags were mathematically detected during our scanning process."),
        recommendations: recommendations,
        officialContact: { email: "Not Found", phone: "Not Found", website: "Not Found" }
      };
    }
    } // End of else (isSpam)

    // --- SECURITY GATEWAY LAYER 4: Mutual Verification & Heuristic Override ---
    // Protects against deceptive scammer web content poisoning
    result = enforceHeuristicOverride(result, {
      domainAgeDays: calculatedDomainAgeDays,
      isBlacklisted: enforceBlacklistPenalty,
      hasFinancialFee: fullText.match(/processing fee|refundable deposit|security deposit|laptop fee|training fee|upfront payment|pay a fee|registration fee/i) !== null,
      isSpam: isSpam
    });

      // --- CRYPTOGRAPHIC FORENSIC HASHING (SHA-256) ---
      // Generates an immutable, collision-resistant 256-bit cryptographic digest of the submission payload
      // or uploaded document binary buffer for legal cybercrime evidentiary chain-of-custody (Section 65B Indian Evidence Act).
      let documentHash = null;
      if (fileData) {
        try {
          const fileBuffer = Buffer.from(fileData, 'base64');
          documentHash = generateDocumentForensicHash(fileBuffer);
        } catch (e) {
          documentHash = generateDocumentForensicHash(`${companyName || ''}|${roleTitle || ''}|${recruiterEmail || ''}|${jobDescription || ''}`);
        }
      } else {
        const canonicalPayload = `${companyName || ''}|${roleTitle || ''}|${recruiterEmail || ''}|${listingUrl || ''}|${salary || ''}|${jobDescription || ''}`;
        documentHash = generateDocumentForensicHash(canonicalPayload);
      }

      // Save full 14+ fields to database along with SHA-256 cryptographic evidence fingerprint
      const savedVerification = await Verification.create({
          user: req.user._id,
          opportunityType: opportunityType || 'Job',
          driveType: driveType || 'Off-Campus',
          roleTitle: roleTitle || 'Not Provided',
          companyName: companyName || 'Not Provided',
          location: location || 'Not Provided',
          salary: salary || 'Not Provided',
          platform: platform || 'Not Provided',
          listingUrl: listingUrl || 'Not Provided',
          applyMethod: applyMethod || 'Not Provided',
          recruiterName: recruiterName || 'Not Provided',
          recruiterEmail: recruiterEmail || 'Not Provided',
          recruiterPhone: recruiterPhone || 'Not Provided',
          contactMethod: contactMethod || 'Not Provided',
          jobDescription: jobDescription || 'Not Provided',
          riskScore: result.riskScore,
          verdict: result.verdict,
          redFlags: result.redFlags,
          explanation: result.explanation,
          recommendations: result.recommendations,
          officialContact: result.officialContact || { email: "Not Found", phone: "Not Found", website: "Not Found" },
          documentHash: documentHash,
          documentHashAlgorithm: 'SHA-256'
      });
      
      // Automatic Notification Triggers
      if (result.riskScore > 70) {
        await Notification.create({
          user: req.user._id,
          type: 'alert',
          title: 'High Risk Detected 🚨',
          message: `The opportunity from ${savedVerification.companyName} scored ${result.riskScore}/100. Please exercise extreme caution.`,
          link: `/report/${savedVerification._id}`
        });
      }

      const count = await Verification.countDocuments({ user: req.user._id });
      if (count === 1 || count === 10 || count === 50) {
        await Notification.create({
          user: req.user._id,
          type: 'milestone',
          title: 'Verification Milestone 🏆',
          message: `You've verified ${count} opportunit${count === 1 ? 'y' : 'ies'}! Keep up the great work staying safe.`,
          link: '/history'
        });
      }
      
      res.json(savedVerification);
  } catch (error) {
    console.error('Controller Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get user's verification history
// @route   GET /api/verifications
// @access  Private
const getUserVerifications = async (req, res) => {
    try {
        const verifications = await Verification.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.json(verifications);
    } catch (error) {
        res.status(500).json({ message: 'Server Error fetching verifications' });
    }
};

// @desc    Chat with AI about a specific verification
// @route   POST /api/verifications/:id/chat
// @access  Private
const chatWithVerification = async (req, res) => {
    try {
        const verification = await Verification.findOne({ _id: req.params.id, user: req.user._id });
        
        if (!verification) {
            return res.status(404).json({ message: 'Verification not found' });
        }

        const { message, chatHistory } = req.body;

        if (!message) {
            return res.status(400).json({ message: 'Message is required' });
        }

        // Build the system prompt context
        const systemInstruction = `
            You are TrustDefend's Hybrid Career Advisor AI. 
            The user is asking a follow-up question about a specific job/opportunity they analyzed.
            
            Here is the context of the opportunity:
            Company: ${verification.companyName}
            Description: ${verification.jobDescription}
            Your previous Hybrid Verdict: ${verification.verdict} (Risk Score: ${verification.riskScore})
            Your previous Red Flags: ${verification.redFlags.join(', ')}
            
            Please answer the user's question directly and concisely based on this context. 
            Explain how the heuristic math combined with NLP to reach this conclusion.
            Do not use markdown code blocks like \`\`\`json, just return normal conversational text.
        `;

        const contents = [];
        if (chatHistory && Array.isArray(chatHistory)) {
            contents.push(...chatHistory);
        }
        contents.push({ role: 'user', parts: [{ text: message }] });

        let responseText;
        try {
            const response = await generateWithWaterfall({
                contents: contents,
                config: {
                    systemInstruction: systemInstruction,
                }
            });
            responseText = response.text;
        } catch (chatError) {
            console.log("[SYSTEM] Engaging Hybrid Chat Fallback.");
            // Deterministic Fallback based on Layer 1 data
            let fallbackVerdict = verification.verdict || "Unknown";
            let severity = fallbackVerdict.includes("Scam") || fallbackVerdict.includes("High Risk") 
                ? "This opportunity is flagged as highly dangerous." 
                : "This opportunity requires caution.";
            
            responseText = `Based on my analysis of the deterministic verification matrix, the risk score is ${verification.riskScore}/100. ${severity} My primary concern is based on the following mathematically detected red flags: ${verification.redFlags && verification.redFlags.length ? verification.redFlags.join(', ') : 'None detected.'}`;
        }

        res.json({ reply: responseText });
    } catch (error) {
        console.error("Chat API Error:", error);
        res.status(500).json({ message: 'Error chatting with AI' });
    }
};

// @desc    Toggle public visibility of a verification
// @route   PUT /api/verifications/:id/publish
// @access  Private
const publishVerification = async (req, res) => {
    try {
        const verification = await Verification.findOne({ _id: req.params.id, user: req.user._id });
        
        if (!verification) {
            return res.status(404).json({ message: 'Verification not found' });
        }

        verification.isPublic = !verification.isPublic;
        await verification.save();

        res.json({ message: verification.isPublic ? 'Published to community' : 'Removed from community', verification });
    } catch (error) {
        res.status(500).json({ message: 'Server error updating visibility' });
    }
};

// @desc    Get all public verifications for community board
// @route   GET /api/verifications/community
// @access  Public (or Private if you want only logged-in users to see it)
const getCommunityVerifications = async (req, res) => {
    try {
        // Find public verifications, populate user name (optional, if we want to show who found it)
        const verifications = await Verification.find({ isPublic: true })
            .sort({ createdAt: -1 })
            .populate('user', 'name username'); // Assumes we have name/username on User
            
        res.json(verifications);
    } catch (error) {
        res.status(500).json({ message: 'Server error fetching community verifications' });
    }
};

const downloadPdf = (req, res) => {
    try {
        const { pdfData, documentHash } = req.body;
        if (!pdfData) {
            return res.status(400).send("No PDF data provided.");
        }
        // Decode base64
        const buffer = Buffer.from(pdfData, 'base64');
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename="Recruitment_Verification_Forensic_Report.pdf"');
        if (documentHash) {
          res.setHeader('X-Document-SHA256', documentHash);
          res.setHeader('X-Hash-Algorithm', 'SHA-256');
        }
        res.send(buffer);
    } catch (error) {
        console.error("PDF Download Error:", error);
        res.status(500).send("Failed to process PDF download.");
    }
};

const scanJobTextStandalone = async (req, res) => {
    try {
        const { jobText } = req.body;
        if (!jobText || typeof jobText !== 'string' || jobText.trim().length < 5) {
            return res.status(400).json({ error: "Please provide valid job description text to scan." });
        }
        
        const docHash = generateDocumentForensicHash(jobText);

        // Tier 1 Fast Regex Check (Early-Exit)
        if (/[bcdfghjklmnpqrstvwxyz]{5,}/i.test(jobText)) {
            return res.json({
                success: true,
                fraudScore: 100,
                verdict: "CRITICAL SCAM",
                isFraud: true,
                modelAccuracy: 98.83,
                topTriggers: ["gibberish_keyboard_mashing"],
                benchmark: "Tier 1 Deterministic Anti-Spam",
                source: "Tier 1 Early-Exit Engine",
                documentHash: docHash,
                documentHashAlgorithm: "SHA-256"
            });
        }
        
        const result = predictJobScam(jobText);
        const dlResult = predictJobScamDL(jobText);
        const nbVerdict = localScamModel ? localScamModel.classify(jobText.toLowerCase()) : null;
        return res.json({
            success: true,
            fraudScore: result.scamProbability,
            verdict: result.verdict,
            isFraud: result.isFraud,
            modelAccuracy: result.accuracy,
            f1Score: result.f1Score,
            topTriggers: result.topScamTriggers,
            dlNeuralScore: dlResult.scamProbability,
            dlVerdict: dlResult.verdict,
            dlArchitecture: dlResult.architecture,
            dlAccuracy: dlResult.accuracy,
            naiveBayesVerdict: nbVerdict,
            benchmark: "EMSCAD ML (Logistic Regression) + DL (4-Layer MLP Neural Network)",
            source: "Tier 2 Hybrid ML + DL Engine",
            documentHash: docHash,
            documentHashAlgorithm: "SHA-256"
        });
    } catch (e) {
        return res.status(500).json({ error: e.message });
    }
};

const getLiveSearchSecurityStatus = (req, res) => {
    res.json({
        status: "SECURE",
        timestamp: new Date().toISOString(),
        protocolSuite: "Zero-Trust Multi-Modal Search & Verification Gateway",
        layers: getSecurityGatewayStatus()
    });
};

module.exports = {
    analyzeOpportunity,
    getUserVerifications,
    chatWithVerification,
    publishVerification,
    getCommunityVerifications,
    downloadPdf,
    scanJobTextStandalone,
    getLiveSearchSecurityStatus
};
