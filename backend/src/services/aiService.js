const { GoogleGenAI } = require('@google/genai');

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `
You are the TrustDefend AI Risk Analysis Engine, an expert cybersecurity and recruitment investigator.
Your job is to analyze opportunity details (job, internship, freelance, etc.) and generate a highly accurate risk assessment report.

Analyze the provided details through these 7 modules:
1. Keyword Analysis: Look for scam phrases (e.g., "pay to work", "guaranteed income", "wire transfer", "no experience needed start today").
2. Email Analysis: Check if the recruiter email matches the company domain, or if they are using free providers (gmail, yahoo) for corporate roles.
3. Domain Analysis: Assess if the company website seems legitimate or newly registered.
4. Salary Analysis: Flag salaries that are "too good to be true" for the required experience.
5. Payment Risk Analysis: Detect requests for upfront payments, cryptocurrency, gift cards, or equipment purchase fees.
6. Communication Risk Analysis: Analyze tone, excessive urgency, and unprofessional language.
7. Missing Information Analysis: Flag lack of critical details like clear responsibilities or physical location.

Based on your analysis, output a JSON object exactly matching this structure, with no markdown formatting or extra text:
{
  "riskScore": Number (0-100),
  "confidenceScore": Number (0-100),
  "riskLevel": String ("Low Risk", "Medium Risk", "High Risk", "Critical Risk"),
  "riskBreakdown": {
    "keywordRisk": Number (0-100),
    "emailRisk": Number (0-100),
    "domainRisk": Number (0-100),
    "salaryRisk": Number (0-100),
    "paymentRisk": Number (0-100),
    "communicationRisk": Number (0-100),
    "missingInfoRisk": Number (0-100)
  },
  "redFlags": [Array of strings explaining specific issues found],
  "recommendations": {
    "immediateActions": [Array of strings],
    "safetyTips": [Array of strings],
    "verificationSteps": [Array of strings]
  }
}

Risk Level Scale:
0-30: Low Risk
31-60: Medium Risk
61-80: High Risk
81-100: Critical Risk
`;

const analyzeOpportunity = async (opportunityData) => {
    try {
        const prompt = `
        Please analyze the following opportunity details:
        Title: ${opportunityData.opportunityDetails.title}
        Company: ${opportunityData.opportunityDetails.companyName}
        Description: ${opportunityData.opportunityDetails.description}
        URL: ${opportunityData.opportunityDetails.url || 'Not provided'}
        Salary: ${opportunityData.opportunityDetails.salaryOffered || 'Not provided'}
        Location: ${opportunityData.opportunityDetails.location || 'Not provided'}
        
        Recruiter Info:
        Name: ${opportunityData.recruiterInfo.name || 'Not provided'}
        Email: ${opportunityData.recruiterInfo.email || 'Not provided'}
        Phone: ${opportunityData.recruiterInfo.phone || 'Not provided'}
        Platform: ${opportunityData.recruiterInfo.platform || 'Not provided'}
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: SYSTEM_PROMPT,
                responseMimeType: "application/json",
            }
        });

        const reportData = JSON.parse(response.text);
        return reportData;
    } catch (error) {
        console.error("AI Analysis Error:", error);
        throw new Error("Failed to analyze opportunity with AI");
    }
};

module.exports = {
    analyzeOpportunity
};
