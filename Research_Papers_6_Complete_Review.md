# Complete Review of Research Papers: Recruitment Fraud Detection & Verification (Core 6 + 2 Supplementary)

**Project Name:** Intelligent Recruitment Fraud Detection and Verification Platform (TrustDefend)  
**Document Purpose:** Systematic analysis of all 8 reviewed research papers (6 core + 2 supplementary), strictly structured across the 7 designated headings, detailing technical algorithms, datasets, models, research gaps, and platform integration feasibility.

---

# Table of Contents
1. [Paper 1: Detecting Fake Companies on LinkedIn: A Machine Learning Approach (2023)](#paper-1-detecting-fake-companies-on-linkedin-a-machine-learning-approach)
2. [Paper 2: Secure & Reliable Fake Profile Detection on Recruitment Platforms using Machine Learning and Blockchain (2025)](#paper-2-secure--reliable-fake-profile-detection-on-recruitment-platforms-using-machine-learning-and-blockchain)
3. [Paper 3: Automated Document Verification System (CADVS) for Official Documentation (2025)](#paper-3-automated-document-verification-system-cadvs-for-official-documentation)
4. [Paper 4: Recallio AI: An Intelligent Multimodal Forensic Platform for Recruitment Fraud Detection and Prevention (2026)](#paper-4-recallio-ai-an-intelligent-multimodal-forensic-platform-for-recruitment-fraud-detection-and-prevention)
5. [Paper 5: Online Recruitment Fraud Detection Using Deep Learning Approaches (2026)](#paper-5-online-recruitment-fraud-detection-using-deep-learning-approaches)
6. [Paper 6: Intelligent Recruitment Scam Detection Framework Using Deep Semantic Learning and Ensemble NLP (2026)](#paper-6-intelligent-recruitment-scam-detection-framework-using-deep-semantic-learning-and-ensemble-nlp)
7. [Paper 7: Fraud-BERT: Transformer Based Context Aware Online Recruitment Fraud Detection (2025)](#paper-7-fraud-bert-transformer-based-context-aware-online-recruitment-fraud-detection)
8. [Paper 8: A Deep Learning-Based Approach to Online Recruitment Fraud Detection (2025)](#paper-8-a-deep-learning-based-approach-to-online-recruitment-fraud-detection)

---

# Paper 1: Detecting Fake Companies on LinkedIn: A Machine Learning Approach

### 1. Paper Details
* **Paper Title:** *Detecting Fake Companies on LinkedIn: A Machine Learning Approach*
* **Author(s):** Kaushal Thaker (Primary Author); Aydin, Hrudaya, Kiran, An Tran (Contributors)
* **Author Email:** `kaushalthaker145@gmail.com`
* **Affiliation:** Academic Research Project (UMBC)
* **Year of Publication:** **2023** *(References literature up to May 2023)*
* **Domain / Focus:** Social Network Security, Company Legitimacy Verification, Resume Data Privacy Masking

---

### 2. Summary
* **Problem Addressed:** Scammers create fraudulent company profiles on professional platforms like LinkedIn to advertise bogus jobs. They exploit candidate trust to commit **identity theft, resume data harvesting, and financial fraud** (e.g., demanding fees for training courses or product review tasks).
* **Proposed Solution:** The paper introduces a dual-phase system:
  1. **Company Legitimacy & Risk Classifier:** Determines whether a company is real or fake, and calculates a **Risk Level score from 0 (No Risk) to 5 (Extreme Risk)**.
  2. **Privacy-Preserving Resume Scraper / Masker:** An automated Python tool that takes the applicant’s resume (in `.docx` format) and dynamically masks/redacts sensitive personal details (home address, phone number, email, university name, project details) based on the calculated risk level before sending it to the recruiter.

---

### 3. Techniques / Algorithms
1. **Feature Engineering & Selection via Survey:**
   * Conducted a survey across 45 LinkedIn users to identify key indicators distinguishing legitimate from fake companies.
   * Derived **11 core features** + company ID and analyzed correlation using heatmaps.
2. **Formula-Based Risk Level Quantification:**
   * Used a regularization reward formula to compute a continuous risk score $R$ for fake companies:
     $$R = \sum_{n=1}^{11} \alpha^n f_i \quad (\text{with } \alpha = 1.19)$$
   * Categorized $R$ into discrete Risk Levels $0$ through $5$ based on cutoff ranges.
3. **Handling Class Imbalance with SMOTE:**
   * The dataset was heavily imbalanced toward low-risk companies. The authors used **SMOTE (Synthetic Minority Over-sampling Technique)** based on $k$-nearest neighbors to synthesize minority class samples, expanding the dataset from **800 to 2,796 samples**.
4. **Cross-Validation:**
   * Used **5-Fold Cross-Validation** to measure model generalizability and avoid overfitting.
5. **Resume Information Extraction & Masking Pipeline:**
   * Document parsing using `docx2txt` and `python-docx`.
   * **spaCy NLP (`en_core_web_sm`)** to extract candidate names and email addresses.
   * **Regular Expressions (Regex)** to extract phone numbers and street addresses.
   * **Keyword Boundary Matching** to extract sections (*Education, Skills, Projects, Experiences, Certificates*).
   * **Selective Masking**: Replaces sensitive characters with asterisks (`*`) in proportion to the company risk level.

---

### 4. Models Used & Performance
* **Decision Tree Classifier:** **95.65% Accuracy** (Best performing model; cross-validation fold scores ~89.4%–91.4%).
* **Support Vector Machine (SVM):** ~84.0%–87.2% cross-validation accuracy; accuracy on minority classes improved from 0% to 75–85% after SMOTE.
* **K-Nearest Neighbors (KNN):** Best at $K = 3$ with ~86.7%–90.4% cross-validation accuracy.
* **spaCy (`en_core_web_sm`):** Named Entity Recognition (NER) used strictly for extracting applicant Name & Email from resumes.

---

### 5. Dataset Used
* **Source of Companies:** A reference list of verified real and fake companies provided by **IBM and TCS**.
* **Data Construction:**
  * Only **100 companies were manually verified** (50 real, 50 fake).
  * The authors **synthesized/interpolated** the remaining records based on company class distributions to reach **801 rows**.
  * After applying **SMOTE**, the final multi-class dataset grew to **2,796 rows**.
* **11 Extracted Features (all binary 0 or 1):**
  1. `LinkedIn Followers > 1000`
  2. `Profile Picture Present`
  3. `Responsive Website Exists`
  4. `Staff Count > 1000`
  5. `Staff Premium Accounts Present`
  6. `Summary / About Section Filled`
  7. `Verified Address`
  8. `Published Articles`
  9. `Requests Sensitive Info` (Direct Red Flag)
  10. `Legitimate Email` (Corporate domain vs `@gmail.com`/VoIP)
  11. `LinkedIn Recommendations Present`
* **Top 5 Most Correlated Factors Identified:**
  1. Legitimate Corporate Email
  2. Profile Picture
  3. Responsive Website
  4. Verified Physical Address
  5. Requests Sensitive Information

---

### 6. Research Gap & Limitations
1. **Synthetic & Small Dataset:** Only 100 companies were manually verified; the rest of the 801 rows were artificially synthesized, and then expanded with SMOTE. It lacks real-world scale and variety.
2. **Oversimplified Binary Features:** Continuous signals (exact follower counts, domain creation date, WHOIS registrant age) were converted into naive binary flags (`0` or `1`).
3. **No Automated Live Scraping / Real-time Verification:** Features were determined manually or from pre-existing sheets; the system cannot take a live URL and extract features automatically.
4. **Rigid Resume Parser:** The resume masking script only works on a single `.docx` template format, fails on PDFs, multi-column designs, and non-US address/phone formats.
5. **Arbitrary Risk Formula:** The formula $R = \sum \alpha^n f_i$ ($\alpha = 1.19$) is an ad-hoc heuristic without theoretical or probabilistic validation.
6. **Utility Loss (False Positive Impact):** If a legitimate early-stage startup is mistakenly flagged as high risk, masking candidate contact details means the recruiter cannot contact the candidate, leading to lost job opportunities.

---

### 7. Feasibility & Integration into Our Backend / Website
* **Can we use their dataset directly?**  
  **❌ No.** It is a small (801 rows), partially synthetic student dataset that is not an industry benchmark. If you train a model on this for your live website, it will overfit and fail on real, dynamic job postings.
* **Can we use their models directly?**  
  **❌ No.** Their models (Decision Tree / KNN) require those exact 11 manual binary inputs. In our web application, users paste unstructured job descriptions, upload offer letters, or enter recruiter URLs. Their models cannot process text or documents.
* **Can we include their concepts into our backend or website?**  
  **✅ YES! We can adapt and upgrade their core concepts:**
  1. **11-Point Verification Engine (Backend):** Implement an automated validation service that checks recruiter email domains (`@gmail.com` vs corporate domain), checks website responsiveness, and filters for sensitive fee requests.
  2. **0–5 Risk Rating Level (Website UI):** Adopt their 6-tier visual risk scale (Level 0: Verified Green Badge to Level 5: Extreme Risk Red Alert) instead of a simple binary tag.
  3. **Privacy Resume Shield / Masking Feature (Website Feature):** Provide a tool where candidates applying to unverified off-campus drives can export a PII-masked resume (redacting home address and personal phone number) until company legitimacy is verified.

---
---

# Paper 2: Secure & Reliable Fake Profile Detection on Recruitment Platforms using Machine Learning and Blockchain

### 1. Paper Details
* **Paper Title:** *Secure & Reliable Fake Profile Detection on Recruitment Platforms using Machine Learning and Blockchain*
* **Authors:** Soumya Pokharna, Palash Sharma, Tanushree Taneja, Saurav Verma, Harsh Ojha
* **Affiliation:** NMIMS (Mumbai) & Lunetta Software / VIT (Mumbai), India
* **Journal / Publisher:** **Elsevier – Procedia Computer Science**, Vol. 259 (2025), Pages 1228–1238
* **Conference:** Sixth International Conference on Futuristic Trends in Networks and Computing Technologies (FTNCT06), Uttarakhand, India
* **Year of Publication:** **2025**
* **DOI:** `10.1016/j.procs.2025.04.078`

---

### 2. Summary
* **Problem Addressed:** The massive influx of fake accounts, fabricated credentials, and duplicate profiles on professional platforms like LinkedIn damages hiring trust and leads to wrongful recruitment decisions and impersonation scams.
* **Proposed Solution:** The authors introduce a **dual-layer authentication framework**:
  1. **Behavioral AI/ML Layer:** Analyzes LinkedIn user behavioral signals (connections, recommendation counts, profile age, completeness) to calculate a fraud probability score.
  2. **Blockchain Credential Layer:** Uses an **Ethereum Smart Contract (`ProfileVerifier`)** to store SHA-256 cryptographic hashes of verified educational and professional credentials immutably.
* **Decision Synthesis:**
  * **Both Valid:** Profile confirmed **Real & Trustworthy**.
  * **ML flags Fake/Abnormal, but Blockchain says Valid:** Flagged as **"SUSPICIOUS"** (Valid credentials, but abnormal account behavior/takeover).
  * **Both flag Fake:** Flagged as **Definitive FAKE**.
* **Delivery Mechanism:** Designed as a **browser extension** for recruiters to view verification badges directly while browsing LinkedIn profiles.

---

### 3. Techniques / Algorithms
1. **Hybrid Soft-Voting Classifier (Ensemble ML):**
   * Uses **Random Forest (RF)** and **Support Vector Machine (SVM)** together.
   * RF splits on Gini Impurity / Information Gain ($Gini(p) = 1 - \sum p_i^2$).
   * SVM computes an optimal soft-margin separating hyperplane ($w \cdot x + b = 0$).
   * Combines their predicted probability outputs via **Soft Voting**:
     $$\hat{y} = \arg\max_c \left( \frac{P_{\text{RF}}(c \mid x) + P_{\text{SVM}}(c \mid x)}{2} \right)$$
2. **Cryptographic Hashing (SHA-256):**
   * Sensitive credential identifiers are hashed ($H(CID)$) using **SHA-256** before being queried or written to the chain to ensure data privacy and integrity.
3. **Smart Contract Verification on Ethereum:**
   * Built in **Solidity** (`ProfileVerifier`), compiled and tested with **Truffle**, and deployed to an Ethereum testnet using **Infura**.
4. **Three-Tier Risk Score Thresholding:**
   * $\ge 0.30 \implies$ **FAKE** (few recommendations, new account, zero mutual connections).
   * $\approx 0.20 \implies$ **SUSPICIOUS** (anomalous behavior patterns).
   * $\approx 0.10 \implies$ **VALID** (normal engagement).

---

### 4. Models Used & Performance
* **Random Forest (RF):** Ensemble tree model for noisy, non-linear tabular interactions.
* **Support Vector Machine (SVM):** Maximum-margin linear/RBF separator for high-dimensional feature spaces.
* **Hybrid Ensemble (RF + SVM Voting):**
  * **Accuracy:** **98.40%**
  * **Precision:** **87.43%**
  * **Recall:** **100.0%**
  * **F1-Score:** **0.933**
  * **ROC-AUC Score:** **1.00**

---

### 5. Dataset Used
* **Nature of Data:** **100% Artificially Generated (Synthetic Dataset)**.
* **Dataset Size:** **10,000 rows** (simulated profiles representing genuine and fraudulent profiles).
* **Why Synthetic?** LinkedIn strictly prohibits scraping user profiles at scale under its Terms of Service, and privacy regulations (GDPR/DPDP) prevent publishing real user profile datasets.
* **Parameters & Features Used (11 Attributes):**
  1. `Headline / Job Title`
  2. `Recommendations Received` (Mean: 6.17, Max: 100)
  3. `Connections Count` (Mean: 302.38, Max: 2500)
  4. `Mutual Connections`
  5. `Profile Updates / Modification Frequency`
  6. `Profile Creation Date` (Account Age)
  7. `Activity and Engagement Level`
  8. `Language & Grammar Use Quality`
  9. `Industry / Field`
  10. `Profile Completeness Score` (0.0 to 1.0; Mean: 0.53)
  11. `Profile Verification Status`
* **Features Dropped (To avoid overfitting):** *Full Name, Profile Picture, Summary/About text, and Employment History*.

---

### 6. Research Gap & Limitations
1. **Unrealistic Synthetic Dataset (Overfitting Risk):** The model achieved a **1.0 ROC-AUC and 100% Recall**, which is practically impossible in real-world cybersecurity. This occurred because the model was evaluated on cleanly separated, synthetic dummy data. Real fraudsters mimic legitimate behavior far more subtly.
2. **Ignored Core Unstructured Content:** The authors deliberately dropped the **Summary text, Employment History text, and Profile Photos**. However, modern recruitment fraud happens precisely in these fields (AI-generated photos, copied company descriptions, inconsistent dates).
3. **Blockchain Scalability & Cost Barriers:** Running verification for every profile check on the public Ethereum blockchain incurs prohibitive gas fees ($2–$20+ per write) and network latency (12–15 seconds block time).
4. **The "Cold Start" Issuer Problem:** Blockchain verification requires universities and companies to pre-register and issue credentials onto the smart contract. Scam companies will never register, rendering the blockchain lookup useless for detecting unknown fraudulent entities.
5. **One-Sided Focus (Recruiter vs. Candidate):** Focuses only on protecting employers from fake job applicants, ignoring the reverse (protecting job seekers from fake employers and fake offer letters).

---

### 7. Feasibility & Integration into Our Backend / Website
* **Can we use their dataset directly?**  
  **❌ No.** It is a 10,000-row synthetic dummy dataset. Training on this will lead to overfitting and poor accuracy on real-world job postings.
* **Can we use their pre-trained models directly?**  
  **❌ No.** Their models only accept their 11 synthetic tabular numbers, unable to process text, URLs, or documents.
* **Can we include their concepts into our backend or website?**  
  **✅ YES! Adapt their dual-layer architecture, tabular ensemble, and cryptographic principles:**
  1. **Hybrid Ensemble in Backend:** Train a lightweight Random Forest + SVM classifier on extracted numeric signals (*Domain Age in days, Email Entropy, Account Age, Sensitive Keyword Count*).
  2. **Lightweight Cryptographic Hash Verification (Alternative to heavy Blockchain):** Replace expensive Ethereum gas fees with backend **SHA-256 Digital Fingerprinting**. Compute `SHA256(Company_Name + Job_ID + Issue_Date)` to detect offer letter tampering instantly.
  3. **Adopt Tri-State Verdicts (Website UI):** Display `VERIFIED` (Green), `SUSPICIOUS` (Yellow/Orange), and `FRAUDULENT` (Red) status badges on the verification dashboard.

---
---

# Paper 3: Automated Document Verification System (CADVS) for Official Documentation

### 1. Paper Details
* **Paper Title:** *Automated Document Verification System (CADVS) for Official Documentation*
* **Authors:** Mohana Priya V, Mohana Priya N, Nandhini P, Dinesh V, Dr. N. Venkatesvara Rao
* **Affiliation:** Department of Computer Science and Engineering, J.N.N Institute of Engineering, Chennai, India
* **Journal / Publisher:** **IJRASET** (*International Journal for Research in Applied Science & Engineering Technology*), Vol. 13, Issue IV
* **Year of Publication:** **April 2025**
* **DOI / Citation:** `https://doi.org/10.22214/ijraset.2025.68628` \| ISSN: 2321-9653

---

### 2. Summary
* **Problem Addressed:** Physical and digital identity documents (Aadhaar cards, PAN cards, Voter IDs) are increasingly vulnerable to **forgery, digital tampering, photocopy manipulation, and identity fraud** during digital onboarding and online KYC processes. Manual scrutiny is slow (averaging 12% error rate), labor-intensive, and fails to catch sophisticated visual alterations.
* **Proposed Solution:** The authors present **CADVS** (*Comprehensive Automated Document Verification System*), a real-time computer vision pipeline that combines:
  1. **YOLO (You Only Look Once)** for real-time object detection (detecting card boundaries, photos, holograms, signature areas, and text blocks).
  2. **Optical Character Recognition (OCR)** for extracting text fields (Names, ID numbers, DOB, Addresses).
  3. **Automated Cross-Verification & Forgery Detection**: Cross-checks extracted numbers against predefined format templates and databases, detecting tampered text, font mismatches, and counterfeit prints in just **0.17 seconds**.

---

### 3. Techniques / Algorithms
1. **Object Detection via YOLO (You Only Look Once):**
   * Employs deep convolutional bounding box prediction to identify and crop critical Regions of Interest (ROIs): document boundaries, candidate photograph, official national emblem, signature/QR area, and textual zones.
2. **Text Extraction using OCR:**
   * Utilizes an OCR pipeline (Tesseract / LSTM-based recurrent neural network) to recognize and transcribe alphanumeric characters from cropped text ROIs.
3. **Computer Vision Image Preprocessing (OpenCV):**
   * Noise reduction, skew correction, image normalization, contrast enhancement, and edge detection to ensure clear character segmentation before feeding into OCR.
4. **Template Matching & Format Rule Engines:**
   * Validates structure against strict Indian government syntax rules (e.g., 12-digit Aadhaar Verhoeff checksum structure, 10-character alphanumeric PAN format: `[A-Z]{5}[0-9]{4}[A-Z]`).
5. **Tampering & Forgery Detection:**
   * Evaluates image artifacts, font inconsistency, pixel anomalies around text blocks, and physical alignment to identify digitally manipulated or reprinted documents.

---

### 4. Models Used & Performance
* **YOLO (Object Detection):**
  * Aadhaar Card Precision: **98.5%**
  * PAN Card Precision: **96.8%**
  * Voter ID Precision: **97.1%**
* **OCR Module (Tesseract / LSTM):** **96.5% Text Extraction Accuracy**
* **Fraud Detection Engine:** **95.0% Forgery Detection Rate**
* **System Processing Speed:** **~0.17 seconds per document** (Real-time)
* **Operational Impact:** Reduces customer onboarding time by **40%**.

---

### 5. Dataset Used
* **Dataset Size:** **1,500 identity document images**.
* **Composition:**
  * Indian government-issued identity cards: **Aadhaar cards, PAN cards, and Voter ID cards**.
  * Contains a mix of genuine document images and artificially created/manipulated forged samples (digital tampering, altered font prints, and pasted photos).
* **Data Characteristics & Challenges:**
  * High variance in image quality, lighting conditions, and font sizes.
  * Minor OCR recognition errors were noted specifically in long **address fields** due to complex text wraps and document wear-and-tear.
  * *Dataset Availability:* Private dataset (cannot be made public due to privacy and UIDAI compliance regulations).

---

### 6. Research Gap & Limitations
1. **Strictly Limited to Government ID Cards (No Corporate/Recruitment Documents):**
   * The system only detects Aadhaar, PAN, and Voter ID cards. It does not handle **Offer Letters, Experience Letters, Corporate Registrations, or Resumes**.
2. **Vulnerable on Low-Quality Address Fields:**
   * Suffered noticeable extraction errors on address lines due to variable font formatting, background watermarks, and resolution degradation.
3. **Lack of Semantic Document Understanding (No NLP / LLM):**
   * Relies on strict template geometry and regex format checking. It cannot understand the semantic context of a document (checking if salary breakdowns make sense, or verifying whether contractual clauses are legitimate).
4. **No Native Multilingual Support:**
   * Only functions reliably on English text. Regional Indian language scripts printed on Aadhaar and Voter cards are not parsed.
5. **Privacy & Regulatory Compliance Risks:**
   * Does not implement automated **Aadhaar Masking** (masking the first 8 digits), which is legally mandated under Indian UIDAI data protection laws.

---

### 7. Feasibility & Integration into Our Backend / Website
* **Can we use their dataset?**  
  **❌ No.** Storing unmasked personal Aadhaar and PAN cards of citizens poses legal liabilities under the DPDP Act and UIDAI guidelines. Furthermore, our project is focused on recruitment fraud, not banking KYC.
* **Can we use their exact trained models?**  
  **❌ No.** Their YOLO model is trained strictly to recognize PAN and Aadhaar cards. It will fail on offer letter PDFs or company letterheads.
* **Can we include this architecture into our backend or website?**  
  **✅ YES! Their YOLO + OCR + Forgery Detection pipeline is the exact technical blueprint for our Offer Letter Verification Module:**
  1. **Offer Letter Forensic Verification Engine (Backend):** Use Computer Vision (OpenCV/YOLO) to detect if the company logo on an offer letter has blurriness, compression artifacts, or has been copy-pasted.
  2. **OCR Text & Metadata Extraction (Backend):** Use Tesseract OCR / PDFMiner to extract the HR email, recruiter phone number, salary breakdown, and job title from uploaded offer letter PDFs, and cross-check the HR email domain against the company's official domain.
  3. **"Offer Letter Authenticator" Dropzone (Website UI):** Provide a drag-and-drop file uploader on the frontend where candidates upload their offer letters and receive visual tampering analysis in seconds.

---
---

# Paper 4: Recallio AI: An Intelligent Multimodal Forensic Platform for Recruitment Fraud Detection and Prevention

### 1. Paper Details
* **Paper Title:** *Recallio AI: An Intelligent Multimodal Forensic Platform for Recruitment Fraud Detection and Prevention*
* **Authors:** Shanthi S.¹, Palani Surya S.², Petchiammal S.³, Prasheetha R.⁴, Santhiya M.⁵
* **Affiliation:** Department of Computer Science and Engineering, V V College of Engineering, Tisaiyanvilai, Tamil Nadu, India
* **Journal / Publisher:** **Journal of Information Technology and Digital World (JITDW)**, Vol. 8, Issue 3, Pages 155–166
* **Year of Publication:** **2026** *(Received: March 2026, Published: June 2026, Issue: September 2026)*
* **DOI / ISSN:** `https://doi.org/10.36548/jitdw.2026.3.002` \| ISSN: 2582-418X

---

### 2. Summary
* **Problem Addressed:** Cybercriminals increasingly exploit messaging apps (WhatsApp, Telegram, LinkedIn) and physical street posters to target fresh graduates with fake job offers, advance-fee scams, and identity theft. Most existing solutions only check email text or static blacklists, failing to handle **multimodal evidence** (chat screenshots, printed street posters, and job descriptions).
* **Proposed Solution:** The paper introduces **Recallio AI**, a full-stack, multimodal forensic platform that combines:
  1. **Google Gemini Multimodal AI** for deep cognitive reasoning, detecting psychological manipulation (urgency, emotional pressure, false authority).
  2. **Tesseract OCR** to extract text from physical street posters and recruiter chat screenshots.
  3. **Full-Stack Web Architecture** (React 18/TypeScript + Python Flask + MongoDB + Redis) featuring specialized modules:
     * *Scam Scanner* (Contextual Resume vs. JD mismatch)
     * *Chat Forensics* (Screenshot analysis of Telegram/WhatsApp)
     * *StreetScan™ Live* (Physical offline job poster scanning)
     * *Company Verifier* (Corporate identity check)
     * *Victim Help Desk* (Automated digital forensic case file & action plan generation).

---

### 3. Techniques / Algorithms
1. **Multimodal LLM Reasoning (Google Gemini AI):**
   * Uses Gemini to simultaneously process images (screenshots, posters) and text (job descriptions, resumes) to perform contextual gap analysis and detect social engineering patterns.
2. **Optical Character Recognition (OCR):**
   * Integrates the **Tesseract OCR engine** for localized text extraction from physical posters (handling bilingual text, including regional Tamil scripts) and mobile chat screenshots.
3. **Conversational Forensic Investigation:**
   * Linguistic analysis detecting manipulative psychological triggers:
     * *Urgency Appeals* ("Pay/Join within 24 hours")
     * *Authority Claims* (Posing as HR directors of top MNCs)
     * *Advance-Fee Exploitation* (Demanding "refundable" security deposits)
     * *Data Harvesting* (Asking for bank details/PAN upfront).
4. **Full-Stack Secure Web Architecture:**
   * **Frontend:** React 18 & TypeScript for an interactive dashboard.
   * **Backend:** Python Flask REST APIs with JWT authentication & Bcrypt password encryption.
   * **Caching & Storage:** Redis for caching AI responses to minimize redundant API latency, and MongoDB for flexible JSON forensic evidence logging.

---

### 4. Models Used & Performance
| Module | Core Model / Tech | Test Samples | Accuracy | Precision | Recall | F1-Score |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Scam Scanner** | Gemini AI (Resume vs. JD) | 50 | 92.0% | 91.3% | 93.1% | 92.2% |
| **Chat Forensics** | Gemini AI + OCR (Telegram/WhatsApp) | 40 | 90.0% | 89.2% | 91.4% | 90.3% |
| **StreetScan™ (OCR)** | Tesseract OCR + Gemini AI | 35 | 88.6% | 87.5% | 89.7% | 88.6% |
| **Company Verifier** | Gemini AI + Web Verification | 30 | 93.3% | 92.8% | 94.0% | 93.4% |
| **Overall System** | **Multimodal Recallio AI Framework** | **155** | **91.0%** | **90.2%** | **92.1%** | **91.1%** |

---

### 5. Dataset Used
* **Nature of Data:** A custom multimodal benchmark created by the authors.
* **Dataset Size:** **155 total test samples** (75 Legitimate, 80 Fraudulent).
* **Composition Breakdown (Table 2 in Paper):**
  1. **Job Descriptions:** 50 samples (25 genuine, 25 fraudulent).
  2. **Recruiter Chat Screenshots:** 40 samples (20 genuine, 20 fraudulent from WhatsApp & Telegram).
  3. **Physical Posters (Street Ads):** 35 samples (15 genuine, 20 fraudulent; photographed in public places).
  4. **Company Profiles:** 30 samples (15 genuine, 15 fraudulent).
* **Data Sources:** Gathered from real reported scam incidents, public company postings, and synthetic conversation transcripts mimicking observed cybercrime patterns.

---

### 6. Research Gap & Limitations
1. **Very Small Evaluation Sample Size (155 Samples):**
   * Testing on only 155 samples is statistically small. It serves well as a proof-of-concept, but does not prove robustness against thousands of diverse, evolving real-world scam variants.
2. **Complete Dependency on Google Gemini Cloud API:**
   * Heavy reliance on an external proprietary API introduces **recurring API billing costs, rate limits, and network latency**. If the internet fails or the API quota expires, the forensic engine halts.
3. **No Direct Browser Extension or Live Crawling:**
   * Requires users to manually upload screenshots or copy-paste text. It does not automatically intercept job postings directly while candidates browse LinkedIn or Naukri.
4. **OCR Vulnerability to Physical Degradation:**
   * In the *StreetScan™* module, physical posters subjected to low lighting, creases, or handwritten fonts suffered an accuracy drop (88.6%), indicating OCR fragility in unconstrained environments.

---

### 7. Feasibility & Integration into Our Backend / Website
* **Can we use their dataset?**  
  **For Model Training: ❌ No.** (155 samples is far too small to train an ML model).  
  **For Demonstration Benchmarks: 💡 YES!** You can use their 4 categories as curated test scenarios during live evaluations.
* **Can we use their models?**  
  **✅ YES, 100%!** Both Google Gemini Multimodal AI and Tesseract OCR are publicly available developer APIs and open-source libraries.
* **Can we include this into our backend or website?**  
  **✅ YES! This paper is the closest match to our architecture:**
  1. **Chat Forensics Analyzer (Backend & Website):** Allow candidates to upload screenshots of WhatsApp or Telegram conversations. Extract the chat text and prompt Gemini to detect psychological pressure, upfront fees, and suspicious links.
  2. **Victim Help Desk & Auto Cybercrime FIR Generator (Website UI):** Provide an incident report generator button that compiles chat evidence and scammer details into a downloadable PDF ready to submit to `cybercrime.gov.in`.
  3. **Response Caching (Backend):** Cache AI responses to avoid redundant API token costs when multiple students scan the same viral job post.

---
---

# Paper 5: Online Recruitment Fraud Detection Using Deep Learning Approaches

### 1. Paper Details
* **Paper Title:** *Online Recruitment Fraud Detection Using Deep Learning Approaches*
* **Authors:** Gunnala Varshitha, Kadam Sowmya, Kallem Sheshma, Kemidi Sowmya, Dr. R. A. Manikandan
* **Affiliation:** Department of CSE – Artificial Intelligence & Machine Learning, Malla Reddy University, Hyderabad, India
* **Journal / Publisher:** **International Journal for Multidisciplinary Research (IJFMR)**, Vol. 8, Issue 2
* **Year of Publication:** **March–April 2026**
* **ID / ISSN:** E-ISSN: 2582-2160 \| Paper ID: `IJFMR260271264`

---

### 2. Summary
* **Problem Addressed:** Cybercriminals post convincing fraudulent job advertisements on digital career boards to steal sensitive personal information (IDs, bank details) and extort illegal upfront processing fees. Traditional ML algorithms (Naïve Bayes, Decision Trees) rely on manual keyword counting and fail to capture deep contextual semantics in job descriptions.
* **Proposed Solution:** The paper introduces a deep learning framework combining contextual transformer embeddings (**BERT and RoBERTa**) with a **2D Convolutional Neural Network (CNN2D)** classifier. It resolves extreme class imbalance using **SMOTE** oversampling and deploys the model via a **Flask web application** with an administrative dashboard for real-time job posting fraud analysis.

---

### 3. Techniques / Algorithms
1. **Contextual Tokenization & Embeddings:** Generates bidirectional dense representations using pre-trained BERT and RoBERTa tokenizers, capturing long-range semantic dependencies in job descriptions.
2. **2D Convolutional Feature Extraction (CNN2D):** Applies 2D convolutional filter kernels over the high-dimensional embedding matrices to identify local n-gram semantic patterns and subtle fraud phrases.
3. **Class Balancing via SMOTE:** Synthetically augments the minority fraudulent job class to prevent prediction bias toward legitimate jobs.
4. **Data Preprocessing Pipeline:** HTML tag stripping, special symbol removal, stop-word elimination, lemmatization, and 80:20 train/test splitting.
5. **Web Deployment:** Implemented in Python using Flask REST APIs, TensorFlow/Keras, and SQLite for admin verification.

---

### 4. Models Used & Performance
* **BERT (Base, Imbalanced Data):** 96.80% Accuracy
* **RoBERTa (Base, Imbalanced Data):** 97.50% Accuracy
* **BERT + SMOTE (Balanced Data):** 97.90% Accuracy
* **Hybrid BERT + CNN2D (SMOTE Balanced):** **98.68% Accuracy** *(Best performing model; lowest false-negative rate)*

---

### 5. Dataset Used
* **Source:** Job postings collected from public online recruitment repositories (based on the standard **EMSCAD / Kaggle Employment Scam Aegean Dataset** benchmark).
* **Attributes Included:** Job Title, Job Description, Requirements, Company Profile, Employment Type, Location, and Salary Range.
* **Distribution:** Heavily imbalanced (over 50,000 real job records vs. a small minority of fraudulent postings). Balanced during preprocessing via SMOTE.

---

### 6. Research Gap & Limitations
1. **No Multimodal Analysis:** Strictly text-based. It cannot process offer letter PDFs, recruiter identity cards, or physical posters.
2. **Synthetic Embedding Artifacts:** Applying SMOTE on dense transformer vectors can occasionally produce synthetic embedding points that do not correspond to realistic natural language syntax.
3. **Admin-Centric Bottleneck:** The system is built as an internal administrative portal; it lacks candidate-facing tools like browser extensions, offer letter verification, or WhatsApp chat checking.
4. **No External Entity Verification:** Does not cross-reference company registration numbers, WHOIS domain age, or official corporate career sites.

---

### 7. Feasibility & Integration into Our Backend / Website
* **Can we use the dataset?**  
  **✅ YES, ABSOLUTELY!** This paper uses the open **Kaggle Fake Job Postings (EMSCAD)** dataset. It is public, licensed, and the industry-standard benchmark for recruitment fraud.
* **Can we use the model?**  
  **✅ YES!** You can use HuggingFace transformer models (`bert-base-uncased` or `roberta-base`) with a classification head in Python (`transformers` / PyTorch).
* **How to include in our Backend / Website?**  
  * **Job Description Text Scanner (Backend):** Add a `/api/scan-job-description` route that feeds user-submitted job descriptions into a fine-tuned BERT/RoBERTa model to return an instant fraud probability percentage.
  * **Admin Overview Dashboard (Website UI):** Implement their administrative concept to let platform admins view scam patterns, distribution charts, and flagged job listings.

---
---

# Paper 6: Intelligent Recruitment Scam Detection Framework Using Deep Semantic Learning and Ensemble NLP

### 1. Paper Details
* **Paper Title:** *Intelligent Recruitment Scam Detection Framework Using Deep Semantic Learning and Ensemble NLP*
* **Authors:** Meena V, Satish N, Abishek K, Karthik R, Yogeth C R, Srinivasan RK
* **Affiliation:** Department of Computer Science and Engineering (AI & ML), Mahendra Institute of Technology, Tamil Nadu, India
* **Publisher / Conference:** **IEEE Xplore** – 2026 International Conference on Electronic Systems and Intelligent Computing (ICESIC), Pages 757–762
* **Year of Publication:** **2026**
* **DOI / ISBN:** `10.1109/ICESIC67389.2026.11496538` \| ISBN: 979-8-3195-2017-3/26

---

### 2. Summary
* **Problem Addressed:** Modern recruitment scammers use deceptive linguistic obfuscation, typos, paraphrasing, and urgent emotional appeals to bypass conventional keyword filters and blacklists. Furthermore, modern deep learning models are opaque "black boxes" that lack explainability—a major hurdle in recruitment security where users demand to know *why* a posting was flagged.
* **Proposed Solution:** The paper introduces **ENSCAM-XAI-Net**, a state-of-the-art neuro-symbolic, explainable NLP framework that integrates:
  1. **Transformer Encoders:** DeBERTa-V3, LUKE (entity knowledge embeddings), and LaBSE (multilingual).
  2. **Semantic Graph Attention Network (S-GAT):** Models inter-sentence discourse coherence to detect abrupt shifts from normal job requirements to demands for upfront fees.
  3. **Multi-Task Learning (MTL):** Simultaneously detects scam probability, intent, and emotional tone/urgency.
  4. **Neuro-Symbolic Reasoning & Explainability (XAI):** Merges deep neural representations with logic-based rules and uses **SHAP** and attention heatmaps to highlight exact suspicious phrases.

---

### 3. Techniques / Algorithms
1. **Multi-Channel Transformer Encodings:**
   * **DeBERTa-V3:** Captures nuanced, ambiguous scam phrasing.
   * **LUKE:** Combines token representations with entity knowledge graphs.
   * **LaBSE:** Maps multilingual job posts into a shared embedding space.
2. **Domain-Specific Knowledge Graph (RARE):**
   * Uses OpenIE and dependency parsing to construct relational triples (`recruiter-offers-job`, `company-located-in-city`), embedded using **TransE** and cross-referenced with LinkedIn/Glassdoor trust scores.
3. **Semantic Graph Attention Network (S-GAT):**
   * Computes sentence-level graph attention ($\alpha_{ij}$) to track discourse flow across paragraphs.
4. **Multi-Task Loss Optimization:**
   $$L_{\text{total}} = \lambda_1 L_{\text{scam}} + \lambda_2 L_{\text{intent}} + \lambda_3 L_{\text{emotion}}$$
5. **Neuro-Symbolic Rule Fusion & Stacked Ensemble:**
   * Fuses symbolic rules $R$ (flag free email domains, upfront fee demands) with deep neural outputs from **CatBoost, BiLSTM, and RoBERTa**.
6. **Explainable AI (XAI):**
   * Uses **SHAP (SHapley Additive exPlanations)** and attention heatmaps for visual explanations.

---

### 4. Models Used & Performance
* **DeBERTa-V3 & LUKE:** Accuracy up to **97.46%**
* **S-GAT (Discourse Modeling):** Pushes Recall past **93%** across repeated trials.
* **Neuro-Symbolic Layer:** Precision achieves over **96%** after combining symbolic rules with neural output.
* **Stacked Ensemble (ENSCAM-XAI-Net):** **Accuracy: 97.46%**, **F1-Score: 94.79%** across multiple experimental conditions.
* **Adversarial Robustness:** Maintained **>90% Accuracy and >88% F1-score** under typo injection, paraphrasing, and disguised domain names.

---

### 5. Dataset Used
* **Dataset Type:** **Hybrid Comprehensive Dataset**.
* **Data Sources:**
  1. Public **Kaggle Fake Job Postings** dataset.
  2. **Scam Emails Dataset**.
  3. Real-world scraped job board data, professional forums, and community scam reporting threads.
* **Preprocessing:** De-noising, lemmatization, and **strict PII anonymization** (stripping names, phone numbers, and personal IDs).

---

### 6. Research Gap & Limitations
1. **High Computational Complexity:** Running DeBERTa-V3 + LUKE + TransE Knowledge Graphs + S-GAT + CatBoost simultaneously requires dedicated GPU hardware and causes high inference latency.
2. **Complex Annotation Requirements:** Multi-task learning requires multi-label training data (simultaneously labeled for scam, intent, and emotional urgency), which is difficult and expensive to curate at scale.
3. **Third-Party API Dependency:** The knowledge graph entity trust scores rely on live external queries to LinkedIn and Glassdoor APIs, which can be restricted by rate limits and paywalls.

---

### 7. Feasibility & Integration into Our Backend / Website
* **Can we use the dataset?**  
  **✅ YES!** You can use the public Kaggle Fake Job Postings and Scam Email datasets directly.
* **Can we use the entire model directly?**  
  **💡 Hybrid Adaptation:** Running the full, heavy stack (LUKE + S-GAT + CatBoost + DeBERTa) on a web server creates compute bottlenecks. We recommend adopting their **Neuro-Symbolic Hybrid Architecture** (fast rules + NLP model) and **XAI Explainability**.
* **How to include in our Backend / Website?**
  1. **Explainable AI (XAI) UI Highlighter (Website UI):** When our backend flags a job post, highlight the exact suspicious words (e.g., *"refundable security deposit"*, *"urgent telegram joining"*) in red on the frontend, exactly as proposed with SHAP.
  2. **Neuro-Symbolic Rule Engine (Backend):** In the backend, run quick rule checks first (domain validity, fee keywords) before calling the deep AI model, cutting inference latency and boosting precision to 96%+.

---
---

# Paper 7: Fraud-BERT: Transformer Based Context Aware Online Recruitment Fraud Detection

### 1. Paper Details
* **Paper Title:** *Fraud-BERT: transformer based context aware online recruitment fraud detection*
* **Authors:** Khushboo Taneja, Dr. Jyoti Vashishtha, Dr. Saroj Ratnoo
* **Author Emails:** `khushbootaneja@gmail.com`, `jyoti.vst@gmail.com`, `ratnoo.saroj@gmail.com`
* **Affiliation:** Department of Computer Science and Engineering, Guru Jambheshwar University of Science and Technology, Hisar 125001, Haryana, India
* **Journal / Publisher:** **Discover Computing** (Published by **Springer Nature**), Vol. 28, Article 9
* **Year of Publication:** **February 2025** *(Received: 2 June 2024, Accepted: 29 January 2025, Published Online: 06 February 2025)*
* **DOI / Citation:** `https://doi.org/10.1007/s10791-025-09502-8`
* **Open Source Code Repository:** `https://github.com/GJU-CSE/Online-Recruitment-Fraud-Detection`

---

### 2. Summary
* **Problem Addressed:** Online Recruitment Fraud (ORF) has surged dramatically post-COVID (over 56% of young job seekers aged 20–29 in India report encountering job scams via WhatsApp, SMS, and portals). Scammers craft convincing advertisements with subtle exaggerations and missing details. Conventional machine learning methods relying on Bag-of-Words (BoW) and TF-IDF fail because they are context-free and degrade heavily under severe class imbalance.
* **Proposed Solution:** The authors introduce **Fraud-BERT**, a transfer-learning framework fine-tuning `bert-base-uncased` on the benchmark EMSCAD dataset. Unlike traditional ML algorithms, BERT's bidirectional multi-head self-attention naturally learns subtle semantic deceptions directly from raw text **without requiring synthetic data resampling (SMOTE)**, achieving state-of-the-art fraud detection with **99% accuracy and a 0.93 F1-score**.

---

### 3. Techniques / Algorithms
1. **Subword WordPiece Tokenization:**
   * Tokenizes text into subwords using a 30,000-token vocabulary. Rare and domain-specific scam terms are split into smaller prefixes (e.g., `##piece`), eliminating out-of-vocabulary (OOV) errors.
2. **Bidirectional Multi-Head Self-Attention:**
   * Uses 12 transformer encoder layers to capture contextual dependencies bidirectionally across sentences.
3. **Data Preprocessing & Text Concatenation:**
   * Dropped non-correlating binary features (`telecommuting`, `has_company_logo`, `has_questions`, `job_id`, `salary_range`).
   * Concatenated the remaining 12 independent attributes (Title, Company Profile, Description, Requirements, Benefits, etc.) into a single unified text sequence.
   * Cleaned special characters, numbers, stop words, and punctuation.
4. **Transfer Learning via Fine-Tuning (`ktrain` Library):**
   * Pre-trained `bert-base-uncased` (110M parameters) loaded and fine-tuned with a maximum sequence length of **510 tokens** for 2 epochs using the Adam optimizer with a small learning rate ($1 \times 10^{-5}$) and a batch size of 6.
   * Fine-tuning was completed in **only 20 minutes** on a single NVIDIA A100 GPU in Google Colab.

---

### 4. Models Used & Performance
| Model | Precision (P) | Recall (R) | F1-Score | Accuracy | ROC-AUC |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Fraud-BERT (Proposed)** | **0.94** | **0.92** | **0.93** | **99.0%** | **0.99** |
| **SVM (Linear Kernel)** | 0.98 | 0.84 | 0.89 | 98.0% | 0.98 |
| **Bi-LSTM (Deep Learning)** | 0.91 | 0.86 | 0.89 | 98.0% | 0.88 |
| **Random Forest (RF)** | 0.99 | 0.82 | 0.88 | 98.0% | 0.98 |
| **Logistic Regression (LR)** | 0.98 | 0.70 | 0.78 | 97.0% | 0.98 |
| **Multinomial Naïve Bayes** | 0.48 | 0.50 | 0.49 | 95.0% | 0.85 |

* *Key Finding:* Fraud-BERT achieved the lowest misclassification rate (only 18 false positives and 28 false negatives out of thousands of test samples), demonstrating that transformer self-attention handles class imbalance without extra resampling.

---

### 5. Dataset Used
* **Dataset Name:** **Employment Scam Aegean Dataset (EMSCAD)** (Available on Kaggle as `real-or-fake-fake-jobposting-prediction`).
* **Dataset Size:** **17,880 real-life job advertisements**.
* **Class Distribution (Highly Imbalanced):**
  * **Legitimate Job Postings:** 17,014 (95.16%)
  * **Fraudulent Job Postings:** 866 (4.84%)
* **Attributes (18 total):** `job_id`, `title`, `location`, `salary_range`, `department`, `company_profile`, `description`, `requirements`, `benefits`, `telecommuting`, `has_company_logo`, `has_questions`, `employment_type`, `required_experience`, `required_education`, `industry`, `function`, `fraudulent`.
* **Preprocessing:** 12 attributes concatenated into a single text body; 80:20 train/test split.

---

### 6. Research Gap & Limitations
1. **512-Token Truncation Limit:** BERT truncates job descriptions exceeding 510 tokens. Scammers frequently place misleading terms or fee instructions at the very end of long postings, which can be cut off.
2. **Computational & Memory Overhead:** The 110M parameter model requires significant RAM and GPU infrastructure for low-latency production serving.
3. **Dropped Valuable Metadata:** Discarding `salary_range` and `has_company_logo` prevents the model from checking salary anomalies or image inconsistencies.
4. **Monolingual Focus:** Evaluated exclusively on English-language postings; does not support regional or multilingual job descriptions.

---

### 7. Feasibility & Integration into Our Backend / Website
* **Can we use their dataset?**  
  **✅ YES, 100%!** EMSCAD is an open-source, fully licensed public Kaggle benchmark.
* **Can we use their model?**  
  **✅ YES, ABSOLUTELY!** The authors published their complete training and evaluation code on GitHub (`GJU-CSE/Online-Recruitment-Fraud-Detection`). The model weights can be directly used or adapted via HuggingFace `transformers` or `DistilBERT` (which runs 60% faster with 97% of BERT's performance).
* **How to include in our Backend / Website?**  
  1. **Core Job Description Verifier (Backend):** Add a `/api/scan-job-text` endpoint in TrustDefend. Tokenize user-pasted job descriptions and pass them through Fraud-BERT to generate a real-time **Fraud Probability Score (0–100%)**.
  2. **Fraud Gauge Display (Website UI):** Display an interactive speedometer gauge showing the predicted probability alongside extracted fraud indicators.

---
---

# Paper 8: A Deep Learning-Based Approach to Online Recruitment Fraud Detection

### 1. Paper Details
* **Paper Title:** *A Deep Learning-Based Approach to Online Recruitment Fraud Detection*
* **Authors:** D Sharath Kumar (MCA Student), Dr. C. Gulzar (Associate Professor)
* **Affiliation:** Department of MCA, Dr KV Subba Reddy Institute of Technology, Dupadu, Kurnool, Andhra Pradesh, India
* **Journal / Publisher:** **International Journal of Information Technology & Computer Engineering (IJITCE)**, Vol. 13, Issue 2, Pages 382–392
* **Year of Publication:** **2025**
* **DOI / ISSN:** `https://doi.org/10.62647/ijitce.2025.v13.i2.pp382-392` \| ISSN: 2347–3657

---

### 2. Summary
* **Problem Addressed:** The surge in online hiring post-COVID has led to an explosion of fraudulent job postings. Traditional fraud detection algorithms suffer from **outdated benchmark datasets** and **severe class imbalance**, which causes models to predict the majority (real) class aggressively while failing to flag rare fraudulent jobs (Type II errors / false negatives).
* **Proposed Solution:** The authors investigate **BERT and RoBERTa** models combined with **10 different Synthetic Minority Oversampling Technique (SMOTE) variations**. They create an expanded multi-source dataset and demonstrate that **BERT combined with SMOBD SMOTE** (*SMOTE with Borderline / Over-sampling Based on Density*) yields the best balance of accuracy and fraud recall (~90%).

---

### 3. Techniques / Algorithms
1. **Multi-Source Dataset Aggregation:**
   * Combines the core "Fake Job Postings" dataset with newly collected, publicly accessible job advertisements from the US and Pakistan to reflect modern hiring trends.
2. **Benchmarking 10 SMOTE Variations:**
   * Evaluates 10 distinct oversampling algorithms (including standard SMOTE, Borderline-SMOTE, SMOBD, etc.) to synthetically balance minority fraud examples in the feature space.
3. **Transformer-Based Deep Classification:**
   * Compares pre-trained **BERT** and **RoBERTa** representations against conventional ML baselines (K-Nearest Neighbors, Logistic Regression, Naïve Bayes, Random Forest).
4. **Error Analysis (Type I vs. Type II Errors):**
   * Prioritizes **Balanced Accuracy and Recall** over plain accuracy, emphasizing that missing a fake job (False Negative) is much more damaging to a job seeker than a false alarm.
5. **Role-Based Architecture:**
   * Outlines a system with two primary modules: *Service Provider / Administrator* (for model training, dataset testing, and authorization) and *Remote User* (for job searchers submitting postings to predict fraud).

---

### 4. Models Used & Performance
* **BERT + SMOBD SMOTE:** **~90% Balanced Accuracy and Recall** *(Best performing model; minimized false negatives)*
* **RoBERTa + SMOTE Variants:** Strong precision, but slightly lower minority recall than BERT + SMOBD.
* **Baseline Classifiers (KNN, RF, NB, LR):** Showed heavy majority-class bias on imbalanced data.

---

### 5. Dataset Used
* **Dataset Name:** **Multi-Source Recruitment Fraud Dataset**.
* **Composition:**
  1. **Core Benchmark:** Kaggle "Fake Job Postings" (EMSCAD).
  2. **Supplementary Recent Postings:** Contemporary job postings scraped from online recruitment platforms in the **United States** and **Pakistan** to capture modern remote work and work-from-home scams.
* **Imbalance Treatment:** 10 variations of SMOTE applied to re-balance the class distribution.

---

### 6. Research Gap & Limitations
1. **Lack of Granular Experimental Tables:** The paper presents general algorithm definitions (explaining KNN, LR, RF) and screenshots, but omits detailed metric tables comparing all 10 individual SMOTE variants.
2. **Synthetic Data Artifacts in Text:** Running SMOTE over high-dimensional text embeddings can create synthetic vectors that do not correspond to syntactically coherent English sentences.
3. **No Multimodal or Document Verification:** Restricts analysis to job text; does not verify recruiter identities, offer letter PDFs, or Telegram chats.
4. **Private Supplemental Data:** The scraped Pakistani and US supplementary records are not made available as a public, downloadable open-source benchmark.

---

### 7. Feasibility & Integration into Our Backend / Website
* **Can we use their dataset?**  
  * *Core Part:* **YES** (The EMSCAD base is open).  
  * *Scraped Additions:* **❌ No** (Their Pakistani/US scrapings are not released as a clean public dataset).
* **Can we use their model?**  
  **💡 Conceptually YES:** Implement **Borderline-SMOTE** or **SMOBD** from Python's `imbalanced-learn` library when training backend tabular classifiers.
* **How to include in our Backend / Website?**  
  1. **Recall-First Optimization (Backend):** Adopt their evaluation philosophy when training backend models: prioritize **Recall and F1-Score** over raw Accuracy to minimize false negatives so that zero job scams escape undetected.
  2. **Role-Based Portal Separation (Website Architecture):** Implement their dual-portal architecture: an **Admin Management Console** to inspect flagged posts and monitor system accuracy, and a **Candidate Scan Portal** for instant job verification.

---

# Summary Matrix: Quick Reference for Project Reviews

| # | Paper Title | Authors | Year | Venue | Key Model / Algorithm | Primary Feature for TrustDefend |
|:---:|:---|:---|:---:|:---|:---|:---|
| **1** | Detecting Fake Companies on LinkedIn | Kaushal Thaker et al. | **2023** | Research Preprint | Decision Tree + SMOTE + spaCy | **0–5 Risk Rating Badges & Privacy Resume Masker** |
| **2** | Secure & Reliable Fake Profile Detection | Soumya Pokharna et al. | **2025** | Elsevier Procedia CS | RF + SVM Soft Voting & Blockchain | **Dual-Validation & SHA-256 Tamper Fingerprinting** |
| **3** | Automated Document Verification (CADVS) | Mohana Priya V et al. | **2025** | IJRASET | YOLO Object Detection + Tesseract OCR | **Computer Vision Offer Letter Forensic Analyzer** |
| **4** | Recallio AI: Multimodal Forensic Platform | Shanthi S. et al. | **2026** | JITDW | Google Gemini Multimodal AI + OCR | **Chat Forensics (WhatsApp/Telegram) & Victim Help Desk** |
| **5** | Online Recruitment Fraud Detection (DL) | Gunnala Varshitha et al. | **2026** | IJFMR | BERT + RoBERTa + CNN2D + SMOTE | **High-Accuracy (98.68%) Transformer Job Scanner** |
| **6** | Intelligent Scam Detection Framework | Meena V et al. | **2026** | IEEE ICESIC | DeBERTa-V3 + S-GAT + Neuro-Symbolic | **Explainable AI (XAI) UI Highlighter & Hybrid Rule Engine** |
| **7** | Fraud-BERT: Context Aware ORF Detection | Khushboo Taneja et al. | **2025** | Springer Discover | BERT Fine-Tuning via `ktrain` | **Transfer Learning Job Text Classifier (99% Acc)** |
| **8** | Deep Learning Approach to ORF Detection | D Sharath Kumar et al. | **2025** | IJITCE | BERT + RoBERTa + SMOBD SMOTE | **Class Imbalance Optimization & High-Recall Objective** |

