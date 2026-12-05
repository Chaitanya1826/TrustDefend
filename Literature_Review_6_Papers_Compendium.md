# Comprehensive Literature Review: Recruitment Fraud Detection & Verification
**Project Title:** Intelligent Recruitment Fraud Detection and Verification Platform (TrustDefend)  
**Document Purpose:** Complete analysis of reviewed research papers covering Paper Details, Publication Year, Summary, Techniques/Algorithms, Models Used, Dataset Details, Research Gaps, and Backend/Website Integration Feasibility.

---

## Quick Navigation Matrix

| # | Paper Title | Authors | Year | Venue | Primary Technique | Can We Use Dataset? | Can We Use Model? |
|---|-------------|---------|------|-------|-------------------|---------------------|-------------------|
| **1** | Detecting Fake Companies on LinkedIn | Kaushal Thaker et al. | **2023** | Research Preprint | Decision Tree + SMOTE + Regex Scraper | ❌ No (Synthetic 801 rows) | ❌ No (Binary tabular) |
| **2** | Secure & Reliable Fake Profile Detection | Soumya Pokharna et al. | **2025** | Elsevier Procedia CS | RF + SVM Soft Voting + Ethereum Smart Contracts | ❌ No (10,000 synthetic rows) | 💡 Conceptually (RF+SVM) |
| **3** | Automated Document Verification System (CADVS) | Mohana Priya V et al. | **2025** | IJRASET | YOLO Object Detection + Tesseract OCR | ❌ No (Personal KYC Cards) | ❌ No (Card-specific YOLO) |
| **4** | Recallio AI: Multimodal Forensic Platform | Shanthi S. et al. | **2026** | JITDW | Google Gemini AI + Multimodal OCR + Flask/React | 💡 Benchmark Only (155 samples) | ✅ YES (Gemini API + OCR) |
| **5** | Online Recruitment Fraud Detection Using Deep Learning | Gunnala Varshitha et al. | **2026** | IJFMR | BERT + RoBERTa + CNN2D + SMOTE | ✅ YES (EMSCAD / Kaggle) | ✅ YES (BERT + CNN Head) |
| **6** | Intelligent Recruitment Scam Detection Framework | Meena V et al. | **2026** | IEEE ICESIC | DeBERTa-V3 + S-GAT + Neuro-Symbolic + SHAP | ✅ YES (Kaggle + Scraped) | 💡 Hybrid Rules + XAI |
| **7** *(Ext)* | Fraud-BERT: Context Aware Recruitment Fraud Detection | Khushboo Taneja et al. | **2025** | Springer Discover Computing | `bert-base-uncased` Transfer Learning via `ktrain` | ✅ YES (EMSCAD Kaggle) | ✅ YES (Open Source on GitHub) |
| **8** *(Ext)* | Deep Learning Approach to ORF Detection | D Sharath Kumar et al. | **2025** | IJITCE | BERT + RoBERTa + 10 SMOTE Variants (SMOBD) | 💡 Core Base Yes | 💡 SMOTE Optimization |

---

# Paper 1: Detecting Fake Companies on LinkedIn: A Machine Learning Approach

### 1. Paper Details
* **Title:** *Detecting Fake Companies on LinkedIn: A Machine Learning Approach*
* **Author(s):** Kaushal Thaker (Primary Author); Aydin, Hrudaya, Kiran, An Tran (Contributors)
* **Affiliation:** Academic Research Project (UMBC)
* **Year of Publication:** **2023**
* **Domain:** Social Network Security, Company Legitimacy Verification, Resume Data Privacy

### 2. Summary
The paper focuses on protecting job seekers from fraudulent corporate profiles on LinkedIn that harvest resumes for identity theft, phishing attacks, and advance-fee recruitment scams (e.g., demanding money for mandatory training or paid product reviews). The author introduces a two-phase framework:
1. Predicting whether a company is real or fake using supervised machine learning and computing a 0–5 risk label.
2. A Python resume masking script that redacts sensitive personal data (home address, phone number, email, institution names) in proportion to the company's assigned risk level before submitting applications.

### 3. Techniques & Algorithms
* **Survey-Driven Feature Engineering:** Conducted a survey of 45 active LinkedIn users to isolate 11 critical binary attributes determining company legitimacy.
* **Regularized Risk Formulation:** Applied a mathematical reward formula:
  $$R = \sum_{n=1}^{11} \alpha^n f_i \quad (\text{with } \alpha = 1.19)$$
  Categorized into discrete risk tiers from Level 0 (No Risk) to Level 5 (Extreme Risk).
* **Synthetic Minority Over-sampling (SMOTE):** Addressed severe class imbalance across the 6 risk levels, expanding the training dataset from 800 to 2,796 samples.
* **5-Fold Cross-Validation:** Validated generalization across multiple folds.
* **NLP & Regex Resume Masking:** Used `docx2txt`, `python-docx`, `spaCy` (`en_core_web_sm`) for name/email extraction, and Regular Expressions for address and phone number masking.

### 4. Models Used & Performance
* **Decision Tree Classifier:** **95.65% Accuracy** (Best performing model; 5-fold cross-validation scores: 89.4%–91.4%).
* **Support Vector Machine (SVM):** 84.0%–87.2% cross-validation accuracy; improved minority class accuracy from 0% to 75–85% after SMOTE.
* **K-Nearest Neighbors (KNN):** Optimal at $K = 3$, achieving 86.7%–90.4% cross-validation accuracy.
* **spaCy (`en_core_web_sm`):** Named Entity Recognition for resume parsing.

### 5. Dataset Used
* **Source:** Seed list of verified real and fake companies provided by **IBM and TCS**.
* **Size:** 100 manually verified companies (50 real, 50 fake), artificially synthesized to 801 rows, and enlarged to 2,796 rows using SMOTE.
* **11 Extracted Features (Binary 0/1):**
  1. `LinkedIn Followers > 1000`
  2. `Profile Picture Present`
  3. `Responsive Website Exists`
  4. `Staff Count > 1000`
  5. `Staff Premium Accounts Present`
  6. `Summary / About Section Available`
  7. `Verified Address Available`
  8. `Published Articles Available`
  9. `Requests Sensitive Information` *(Top Red Flag)*
  10. `Legitimate Domain Email` *(Corporate vs Gmail/Yahoo/VoIP)*
  11. `LinkedIn Recommendations Present`
* **Top 5 Factors:** Legitimate Corporate Email, Profile Picture, Responsive Website, Verified Address, Requests Sensitive Info.

### 6. Research Gap & Limitations
* **Synthetic/Small Dataset:** Only 100 real entries checked; 700+ synthesized; lacks real-world web diversity.
* **Crude Binary Simplification:** Continuous values (exact follower counts, domain creation date) were reduced to simple 0/1 flags.
* **Rigid Resume Parsing:** Only works on a specific `.docx` template format; fails on PDFs and multi-column resumes.
* **Utility Loss (False Positives):** If a legitimate startup is misclassified as high risk, masking candidate details causes recruiters to reject the applicant.

### 7. Can We Use the Dataset & Models in Our Website / Backend?
* **Dataset:** ❌ **No.** Synthetic student dataset; not suitable for production training.
* **Models:** ❌ **No.** Pre-trained weights cannot parse unstructured job postings or PDFs.
* **What We CAN Include in Our Backend & Website:**
  * **11-Point Verification Engine (Backend):** Implement rule checks for free recruiter emails (`@gmail.com`), website responsiveness, and fee demands.
  * **0–5 Risk Rating Badge (Website UI):** Display visual Trust Badges (Level 0: Verified Green to Level 5: Blacklisted Red).
  * **Privacy Resume Shield (Website Feature):** Let candidates export a PII-masked resume when applying to unverified employers.

---

# Paper 2: Secure & Reliable Fake Profile Detection on Recruitment Platforms using Machine Learning and Blockchain

### 1. Paper Details
* **Title:** *Secure & Reliable Fake Profile Detection on Recruitment Platforms using Machine Learning and Blockchain*
* **Authors:** Soumya Pokharna, Palash Sharma, Tanushree Taneja, Saurav Verma, Harsh Ojha
* **Institution:** NMIMS (Mumbai) & Lunetta Software / VIT (Mumbai), India
* **Journal / Publisher:** **Elsevier – Procedia Computer Science**, Vol. 259, Pages 1228–1238
* **Conference:** FTNCT06, Uttarakhand, India
* **Year of Publication:** **2025**
* **DOI:** `10.1016/j.procs.2025.04.078`

### 2. Summary
Addresses the infiltration of duplicate/fake candidate profiles and fraudulent recruiter credentials on LinkedIn. The paper introduces a dual-layer authentication framework:
1. An AI/ML behavioral model analyzing profile interaction metrics (connections, recommendations, completeness).
2. An Ethereum smart contract (`ProfileVerifier`) storing SHA-256 cryptographic hashes of verified educational and professional credentials to prevent tampering.
The system provides a browser extension interface for recruiters with tri-state verdicts: *Verified*, *Suspicious*, or *Fake*.

### 3. Techniques & Algorithms
* **Soft-Voting Ensemble Classifier:** Combines Random Forest and SVM via probability averaging:
  $$\hat{y} = \arg\max_c \left( \frac{P_{\text{RF}}(c \mid x) + P_{\text{SVM}}(c \mid x)}{2} \right)$$
* **Cryptographic Hashing:** Uses **SHA-256** to generate unique hash identifiers $H(CID)$ for credentials before transmission.
* **Ethereum Smart Contracts:** Written in **Solidity**, compiled with **Truffle**, and deployed to an Ethereum testnet via **Infura**.
* **Three-Tier Score Thresholds:** Score $\ge 0.30 \implies$ Fake; $\approx 0.20 \implies$ Suspicious; $\approx 0.10 \implies$ Valid.

### 4. Models Used & Performance
* **Random Forest (RF):** Gini Impurity node splitting for tabular non-linear interactions.
* **Support Vector Machine (SVM):** Soft-margin separating hyperplane.
* **Hybrid Ensemble (RF + SVM):** **Accuracy: 98.40%**, **Precision: 87.43%**, **Recall: 100.0%**, **F1-Score: 0.933**, **ROC-AUC: 1.00**.

### 5. Dataset Used
* **Dataset:** 100% Artificially Generated (Synthetic Dataset) with **10,000 simulated LinkedIn profiles**.
* **11 Features Used:** Headline/Job Title, Recommendations Received (Mean: 6.17), Connections Count (Mean: 302.38), Mutual Connections, Modification Frequency, Profile Creation Date, Activity/Engagement, Language/Grammar Quality, Industry/Field, Completeness Score (Mean: 0.53), Verification Status.
* **Dropped Features:** Full Name, Profile Picture, Summary, Employment History (dropped to prevent overfitting).

### 6. Research Gap & Limitations
* **Unrealistic 100% Recall on Synthetic Data:** Achieved 1.0 ROC-AUC because data was generated with clean synthetic boundaries; real-world fraudsters use sophisticated mimicry.
* **Discarded Critical Text/Images:** Dropped the About section and photos—the exact places where modern scams originate.
* **Prohibitive Ethereum Gas Fees & Latency:** Writing credentials to public Ethereum blocks incurs high transaction fees ($2–$20+) and 12–15 second latency.
* **Issuer Cold-Start Problem:** Scam organizations will never register their credentials on a blockchain.

### 7. Can We Use the Dataset & Models in Our Website / Backend?
* **Dataset:** ❌ **No.** Pure synthetic dummy data; will fail on real job postings.
* **Models:** ❌ **No (direct weights).** Only accepts their 11 synthetic numbers.
* **What We CAN Include in Our Backend & Website:**
  * **RF + SVM Tabular Classifier (Backend):** Train a lightweight ensemble on numeric attributes (Domain Age, WHOIS entropy, account creation date).
  * **SHA-256 Offer Letter Fingerprinting (Backend):** Store cryptographic hashes of verified job offers and certificates in SQLite/PostgreSQL to detect tampering without blockchain fees.
  * **Tri-State Verdict Badges (Website UI):** Display `VERIFIED`, `SUSPICIOUS`, or `FRAUDULENT` flags on job cards.

---

# Paper 3: Automated Document Verification System (CADVS) for Official Documentation

### 1. Paper Details
* **Title:** *Automated Document Verification System (CADVS) for Official Documentation*
* **Authors:** Mohana Priya V, Mohana Priya N, Nandhini P, Dinesh V, Dr. N. Venkatesvara Rao
* **Institution:** Department of CSE, J.N.N Institute of Engineering, Chennai, India
* **Journal:** **IJRASET** (*International Journal for Research in Applied Science & Engineering Technology*), Vol. 13, Issue IV
* **Year of Publication:** **April 2025**
* **DOI:** `https://doi.org/10.22214/ijraset.2025.68628`

### 2. Summary
Addresses the widespread problem of document forgery, digital tampering, and photocopied identity theft during digital onboarding and online KYC. Proposes **CADVS**, an automated computer vision pipeline combining **YOLO** (for object detection) and **OCR** (for text extraction) to authenticate identity cards (Aadhaar, PAN, Voter ID), detecting forged documents in **0.17 seconds** with a 95% forgery detection rate.

### 3. Techniques & Algorithms
* **YOLO (You Only Look Once):** Real-time bounding box detection to localize document contours, photograph, national emblems, and text fields.
* **Optical Character Recognition (OCR):** Tesseract OCR / LSTM networks for text extraction from detected bounding boxes.
* **OpenCV Preprocessing:** Skew correction, noise filtering, edge detection, and contrast adjustment.
* **Template Regex Verification:** Validates extracted numbers against strict government syntax (e.g., 10-digit PAN `[A-Z]{5}[0-9]{4}[A-Z]`, 12-digit Aadhaar Verhoeff checksum).
* **Visual Anomaly Detection:** Identifies digital font modifications, pixel misalignments, and printout tampering.

### 4. Models Used & Performance
* **YOLO Object Detection:** Aadhaar Precision: **98.5%**, PAN Card Precision: **96.8%**, Voter ID Precision: **97.1%**.
* **OCR Module:** **96.5% Text Extraction Accuracy**.
* **Fraud Detection Module:** **95.0% Forgery Detection Rate**.
* **Processing Speed:** **~0.17 seconds per document**. Reduces manual KYC onboarding time by 40%.

### 5. Dataset Used
* **Size:** **1,500 document images** (Aadhaar cards, PAN cards, Voter ID cards).
* **Characteristics:** Mix of genuine and digitally manipulated/forged copies. Private dataset due to UIDAI privacy restrictions.
* **Observed Weakness:** OCR struggled on long address fields with varied regional fonts and degraded image quality.

### 6. Research Gap & Limitations
* **Strictly Confined to Government ID Cards:** Cannot verify employment letters, offer letters, or corporate registration certificates.
* **No Semantic Understanding:** Relies on template geometry; cannot assess whether document clauses are legally binding or fraudulent.
* **No Native Multilingual Support:** Limited to English characters; cannot read regional Indian scripts on ID cards.
* **Aadhaar Masking Omission:** Does not implement the legally required masking of the first 8 Aadhaar digits.

### 7. Can We Use the Dataset & Models in Our Website / Backend?
* **Dataset:** ❌ **No.** Contains personal government identity documents; storing these causes legal liabilities under DPDP/UIDAI laws.
* **Models:** ❌ **No (direct weights).** Trained to find PAN card photos and Aadhaar emblems, not offer letters.
* **What We CAN Include in Our Backend & Website:**
  * **Offer Letter Forensic Verification Module (Backend):** Adapt their YOLO + OCR architecture! Use Computer Vision (OpenCV/YOLO) to detect company letterhead logos, digital stamps, and HR signatures on uploaded offer letter PDFs.
  * **Text & Clause Extraction via OCR (Backend):** Extract salary figures, joining dates, and HR emails; verify whether the HR email domain matches the official company domain.
  * **Document Authenticator Dropzone (Website UI):** Add a drag-and-drop box for candidates to upload offer letter PDFs and receive instant visual tampering analysis in seconds.

---

# Paper 4: Recallio AI: An Intelligent Multimodal Forensic Platform for Recruitment Fraud Detection and Prevention

### 1. Paper Details
* **Title:** *Recallio AI: An Intelligent Multimodal Forensic Platform for Recruitment Fraud Detection and Prevention*
* **Authors:** Shanthi S., Palani Surya S., Petchiammal S., Prasheetha R., Santhiya M.
* **Institution:** Department of CSE, V V College of Engineering, Tisaiyanvilai, Tamil Nadu, India
* **Journal:** **Journal of Information Technology and Digital World (JITDW)**, Vol. 8, Issue 3, Pages 155–166
* **Year of Publication:** **2026** *(Published June 2026, Issue: September 2026)*
* **DOI:** `https://doi.org/10.36548/jitdw.2026.3.002`

### 2. Summary
Addresses multimodal recruitment scams conducted across WhatsApp, Telegram, job ads, and physical street posters targeting unemployed youth. Introduces **Recallio AI**, a full-stack multimodal forensic platform that integrates **Google Gemini AI**, **Tesseract OCR**, and modern web technologies (React 18 + Flask + MongoDB + Redis) across specialized modules: Scam Scanner, Chat Forensics, StreetScan™ Live, Company Verifier, and an automated Victim Help Desk.

### 3. Techniques & Algorithms
* **Multimodal Reasoning (Google Gemini AI):** Processes images (chat screenshots, posters) and text simultaneously to identify social engineering triggers.
* **Conversational Forensic Analysis:** NLP evaluation of manipulative psychological tactics (Urgency, Authority claims, Advance fees, Confidentiality demands).
* **StreetScan™ OCR:** Multilingual text extraction (English and regional Tamil scripts) from physical posters photographed via smartphone.
* **Resume vs. JD Gap Analysis:** Compares candidate credentials against job requirements to detect unrealistic salary offers and qualification mismatches.
* **Full-Stack Web Stack:** React 18 frontend, Python Flask REST API with JWT/Bcrypt, MongoDB, and Redis caching.

### 4. Models Used & Performance
| Module | Model / Pipeline | Test Samples | Accuracy | Precision | Recall | F1-Score |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Scam Scanner** | Gemini AI (Resume vs JD) | 50 | 92.0% | 91.3% | 93.1% | 92.2% |
| **Chat Forensics** | Gemini AI + OCR (Telegram/WhatsApp) | 40 | 90.0% | 89.2% | 91.4% | 90.3% |
| **StreetScan™ (OCR)** | Tesseract OCR + Gemini AI | 35 | 88.6% | 87.5% | 89.7% | 88.6% |
| **Company Verifier** | Gemini AI + Corporate Web Data | 30 | 93.3% | 92.8% | 94.0% | 93.4% |
| **Overall System** | **Multimodal Recallio AI Framework** | **155** | **91.0%** | **90.2%** | **92.1%** | **91.1%** |

### 5. Dataset Used
* **Size:** **155 test samples** (75 Legitimate, 80 Fraudulent).
* **Composition:**
  * 50 Job Descriptions (25 real, 25 fake)
  * 40 Recruiter Chat Screenshots (20 real, 20 fake from WhatsApp/Telegram)
  * 35 Physical Street Posters (15 real, 20 fake)
  * 30 Company Profiles (15 real, 15 fake)
* **Characteristics:** Curated from real reported scam incidents, public company postings, and synthetic conversation transcripts.

### 6. Research Gap & Limitations
* **Small Sample Size:** Tested on only 155 samples; insufficient to prove statistical robustness across global scam campaigns.
* **Proprietary Cloud Dependency:** Relies on Google Gemini API calls, resulting in recurring API costs, rate limits, and latency.
* **No Automated Web Crawling:** Requires manual uploading of screenshots or text; does not monitor live job feeds.
* **OCR Vulnerability on Street Posters:** Posters with low lighting or wrinkles caused accuracy to dip to 88.6%.

### 7. Can We Use the Dataset & Models in Our Website / Backend?
* **Dataset:** 💡 **Benchmark Only.** Use their 155 samples as curated demonstration test cases during viva/reviews.
* **Models:** ✅ **YES, 100%!** Both **Google Gemini AI API** and **Tesseract OCR** are readily available developer tools.
* **What We CAN Include in Our Backend & Website:**
  * **Chat Screenshot Forensic Analyzer (Backend & Website):** Allow candidates to upload screenshots of WhatsApp/Telegram chats. Run OCR + Gemini API to flag psychological urgency, phishing URLs, and fee extortion.
  * **Victim Help Desk & FIR Generator (Website UI):** Provide an automated tool that compiles uploaded scam evidence into an official incident report ready for submission to `cybercrime.gov.in`.
  * **Redis Response Caching (Backend):** Cache AI responses to avoid duplicate Gemini API calls for identical job links.

---

# Paper 5: Online Recruitment Fraud Detection Using Deep Learning Approaches

### 1. Paper Details
* **Title:** *Online Recruitment Fraud Detection Using Deep Learning Approaches*
* **Authors:** Gunnala Varshitha, Kadam Sowmya, Kallem Sheshma, Kemidi Sowmya, Dr. R. A. Manikandan
* **Institution:** Department of CSE (AI & ML), Malla Reddy University, Hyderabad, India
* **Journal:** **International Journal for Multidisciplinary Research (IJFMR)**, Vol. 8, Issue 2
* **Year of Publication:** **March–April 2026**
* **ID:** E-ISSN: 2582-2160 \| Paper ID: `IJFMR260271264`

### 2. Summary
Investigates Online Recruitment Fraud (ORF) on web-based recruitment portals. Demonstrates that classical classifiers (Naïve Bayes, Decision Trees) cannot capture subtle context in job descriptions. Proposes a deep learning architecture using **BERT and RoBERTa contextual embeddings** paired with a **2D Convolutional Neural Network (CNN2D)** classifier and **SMOTE** class balancing, achieving **98.68% accuracy**. Deploys the model in a Flask-based web application.

### 3. Techniques & Algorithms
* **Transformer Contextual Embeddings:** Bidirectional representation using pre-trained BERT and RoBERTa tokenizers.
* **CNN2D Feature Extraction:** Applies 2D convolutional filter layers over high-dimensional transformer embedding matrices to capture local n-gram semantic patterns.
* **SMOTE Oversampling:** Synthesizes minority fraud samples to counter extreme class imbalance.
* **Preprocessing Pipeline:** Stripping HTML, punctuation, and stop words; 80:20 train/test split.
* **Deployment:** Python, TensorFlow, Keras, Flask REST API, SQLite.

### 4. Models Used & Performance
* **BERT (Base):** 96.80% Accuracy
* **RoBERTa (Base):** 97.50% Accuracy
* **BERT + SMOTE:** 97.90% Accuracy
* **BERT + CNN2D (Hybrid + SMOTE):** **98.68% Accuracy** *(Best model; lowest false negative rate)*

### 5. Dataset Used
* **Dataset:** Publicly available online job postings benchmark (**EMSCAD / Kaggle Fake Job Postings**).
* **Attributes:** Job Title, Description, Requirements, Company Profile, Employment Type, Location, Salary.
* **Imbalance:** Heavily skewed (>50,000 real job records vs tiny minority of fraudulent listings). Balanced via SMOTE.

### 6. Research Gap & Limitations
* **Text-Only Scope:** Cannot inspect offer letter PDFs, recruiter identity cards, or physical posters.
* **Synthetic Text Vector Artifacts:** SMOTE over dense embedding vectors can generate synthetic points not corresponding to realistic human sentences.
* **Admin-Only Architecture:** Implemented only as an internal administrative portal; lacks candidate-facing verification tools.
* **No Real-Time Domain Verification:** Does not perform live WHOIS or corporate registration cross-checks.

### 7. Can We Use the Dataset & Models in Our Website / Backend?
* **Dataset:** ✅ **YES, 100%!** Uses the standard public Kaggle EMSCAD benchmark.
* **Models:** ✅ **YES!** You can use HuggingFace `bert-base-uncased` with a CNN head in PyTorch/Keras.
* **What We CAN Include in Our Backend & Website:**
  * **Job Description Text Classifier (Backend):** Implement an endpoint `/api/scan-job-description` that tokenizes job posting text and passes it through a BERT classifier to return a real-time Fraud Probability Score.
  * **Admin Review Dashboard (Website UI):** Provide an admin panel to monitor flagged postings and review false-negative logs.

---

# Paper 6: Intelligent Recruitment Scam Detection Framework Using Deep Semantic Learning and Ensemble NLP

### 1. Paper Details
* **Title:** *Intelligent Recruitment Scam Detection Framework Using Deep Semantic Learning and Ensemble NLP*
* **Authors:** Meena V, Satish N, Abishek K, Karthik R, Yogeth C R, Srinivasan RK
* **Institution:** Department of CSE (AI & ML), Mahendra Institute of Technology, Tamil Nadu, India
* **Publisher / Conference:** **IEEE Xplore** – 2026 International Conference on Electronic Systems and Intelligent Computing (ICESIC), Pages 757–762
* **Year of Publication:** **2026**
* **DOI:** `10.1109/ICESIC67389.2026.11496538` \| ISBN: 979-8-3195-2017-3/26

### 2. Summary
Addresses the reality that modern recruitment scammers actively use linguistic obfuscation, typos, and urgency to evade keyword filters, while deep learning models remain untrusted "black boxes." Introduces **ENSCAM-XAI-Net**, an explainable neuro-symbolic framework combining **DeBERTa-V3**, **LUKE** (entity knowledge graph embeddings), **Semantic Graph Attention Networks (S-GAT)**, **Multi-Task Learning**, and **SHAP** explainability, achieving **97.46% accuracy** and strong adversarial robustness.

### 3. Techniques & Algorithms
* **Multi-Encoder Semantic Representations:** DeBERTa-V3 (ambiguity handling), LUKE (entity knowledge graphs), LaBSE (multilingual).
* **Domain Knowledge Graph (RARE):** Constructs relational triples (`recruiter-offers-job`, `company-located-in-city`) with OpenIE and TransE, enriched by external LinkedIn/Glassdoor trust scores.
* **Semantic Graph Attention Network (S-GAT):** Models sentence-to-sentence discourse transitions using graph attention ($\alpha_{ij}$) to spot abrupt shifts (e.g., job duties suddenly switching to money transfer demands).
* **Multi-Task Learning Loss:**
  $$L_{\text{total}} = \lambda_1 L_{\text{scam}} + \lambda_2 L_{\text{intent}} + \lambda_3 L_{\text{emotion}}$$
* **Neuro-Symbolic Reasoning & Stacked Ensemble:** Fuses symbolic rules $R$ with neural predictions from **CatBoost, BiLSTM, and RoBERTa**.
* **Explainable AI (XAI):** Visualizes feature importance using **SHAP** and attention heatmaps.

### 4. Models Used & Performance
* **DeBERTa-V3 & LUKE:** Accuracy up to 97.46%.
* **S-GAT (Discourse Modeling):** Pushes recall beyond 93%.
* **Neuro-Symbolic Layer:** Rules out blatant fraud signals, boosting precision to >96%.
* **Stacked Ensemble (ENSCAM-XAI-Net):** **Accuracy: 97.46%**, **F1-Score: 94.79%**.
* **Adversarial Perturbation Defense:** Maintains >90% accuracy against typo injection, paraphrasing, and disguised domain names.

### 5. Dataset Used
* **Dataset:** Hybrid Dataset combining:
  1. Kaggle Fake Job Postings (EMSCAD).
  2. Scam Emails Dataset.
  3. Real-world scraped job postings and community scam threads.
* **Preprocessing:** De-noising, lemmatization, and strict PII anonymization.

### 6. Research Gap & Limitations
* **High Computational Complexity:** Running DeBERTa-V3, LUKE, S-GAT, TransE, and CatBoost simultaneously requires dedicated GPU hardware and causes high inference latency.
* **Expensive Multi-Label Annotations:** Requires training data annotated simultaneously for scam labels, intent types, and emotional urgency.
* **External API Bottlenecks:** External knowledge graph trust scoring is susceptible to LinkedIn/Glassdoor rate limits and paywalls.

### 7. Can We Use the Dataset & Models in Our Website / Backend?
* **Dataset:** ✅ **YES!** Uses Kaggle Fake Job Postings and Scam Email datasets.
* **Models:** 💡 **Hybrid Adaptation:** Avoid running the entire heavy ensemble on web servers; adopt their **Neuro-Symbolic Rule Checking** and **XAI Explainability** principles.
* **What We CAN Include in Our Backend & Website:**
  * **Explainable AI (XAI) UI Highlighter (Website UI):** When a job posting is flagged, highlight the exact suspicious words (e.g., *"refundable processing fee"*, *"contact on Telegram immediately"*) in red on the frontend.
  * **Neuro-Symbolic Hybrid Checker (Backend):** Execute fast regex rule checks (free-tier emails, fee demands) first, then call the deep NLP model for borderline cases, achieving >96% precision with sub-second response times.

---

# Supplementary Paper 7: Fraud-BERT: Transformer Based Context Aware Online Recruitment Fraud Detection

### 1. Paper Details
* **Title:** *Fraud-BERT: Transformer Based Context Aware Online Recruitment Fraud Detection*
* **Authors:** Khushboo Taneja, Dr. Jyoti Vashishtha, Dr. Saroj Ratnoo
* **Institution:** Guru Jambheshwar University of Science and Technology, Hisar, India
* **Journal:** **Discover Computing** (Springer Nature), Vol. 28, Article 9
* **Year of Publication:** **February 2025**
* **DOI:** `10.1007/s10791-025-09502-8`
* **Code Repository:** `https://github.com/GJU-CSE/Online-Recruitment-Fraud-Detection`

### 2. Summary
Demonstrates that BERT fine-tuned via transfer learning eliminates the need for synthetic data resampling (SMOTE) on imbalanced fake job datasets. Evaluated on the 17,880-sample EMSCAD benchmark, Fraud-BERT achieved **99% accuracy and 0.93 F1-score**, proving that transformer self-attention naturally overcomes majority-class bias.

### 3. Models, Performance & Integration
* **Models:** `bert-base-uncased` fine-tuned with `ktrain`, compared against Bi-LSTM, SVM, Random Forest, Logistic Regression, and Naïve Bayes.
* **Performance:** **Accuracy: 99.0%**, **Precision: 0.94**, **Recall: 0.92**, **F1-Score: 0.93**, **AUC: 0.99**. Training took only 20 minutes on an A100 GPU.
* **Website/Backend Usage:** ✅ **100% Usable.** Their open-source code on GitHub can be directly embedded into your backend using HuggingFace `transformers` for job text scoring.

---

# Supplementary Paper 8: A Deep Learning-Based Approach to Online Recruitment Fraud Detection

### 1. Paper Details
* **Title:** *A Deep Learning-Based Approach to Online Recruitment Fraud Detection*
* **Authors:** D Sharath Kumar, Dr. C. Gulzar
* **Institution:** Dr KV Subba Reddy Institute of Technology, Kurnool, Andhra Pradesh, India
* **Journal:** **IJITCE**, Vol. 13, Issue 2
* **Year of Publication:** **2025**
* **DOI:** `10.62647/ijitce.2025.v13.i2.pp382-392`

### 2. Summary & Integration
* **Core Contribution:** Combines the EMSCAD dataset with recent Pakistani and US job postings. Benchmarks 10 SMOTE oversampling variations with BERT and RoBERTa, demonstrating that **BERT + SMOBD SMOTE** achieves the highest balanced accuracy and recall (~90%).
* **Website/Backend Usage:** Adopt their focus on **Recall Optimization (minimizing False Negatives)** so that legitimate job seekers never miss a deceptive recruitment attempt.

---

# Strategic Architecture: How Your Platform (TrustDefend) Synthesizes All Papers

```
                             USER INPUT (Website Frontend)
      ┌─────────────────────┬──────────────────────┬──────────────────────┐
      │ Job Description/URL │ Offer Letter (PDF)   │ Recruiter Chat Image │
      └──────────┬──────────┴──────────┬───────────┴──────────┬───────────┘
                 │                     │                      │
                 ▼                     ▼                      ▼
       ┌───────────────────┐ ┌───────────────────┐  ┌───────────────────┐
       │   PAPER 5, 6 & 7  │ │      PAPER 3      │  │      PAPER 4      │
       │  Transformer NLP  │ │   YOLO + OCR      │  │ Gemini AI + OCR   │
       │ (BERT / DeBERTa)  │ │ (Offer Letter CV) │  │  (Chat Forensics) │
       └─────────┬─────────┘ └─────────┬─────────┘  └─────────┬─────────┘
                 │                     │                      │
                 └────────────────►    ▼    ◄─────────────────┘
                                   BACKEND
                          ┌────────────────────────┐
                          │   PAPERS 1, 2 & 6      │
                          │ • 0-5 Risk Level Scale │
                          │ • SHA-256 Hash Verifier│
                          │ • Neuro-Symbolic Rules │
                          └────────────┬───────────┘
                                       ▼
                              WEBSITE RESULTS
          ┌────────────────────────────┬────────────────────────────┐
          │  Trust Badge (Levels 0-5)  │  Explainable SHAP Flags    │
          │  SHA-256 Tamper Alert      │  Auto Cybercrime FIR (PDF) │
          │  Privacy Resume Masker     │                            │
          └────────────────────────────┴────────────────────────────┘
```

---

## Viva & Project Review Defense Cheat Sheet

When reviewers ask about your literature review and design choices, present these concise arguments:

1. **Why not just use traditional Machine Learning (Random Forest / SVM)?**
   > *"Papers by Thaker (2023) and Pokharna (2025) showed that classical models require manually crafted tabular features and struggle with class imbalance. As proven by Taneja (2025) and Varshitha (2026), transformer-based architectures (BERT/DeBERTa) capture bidirectional semantic nuances that classical models completely miss."*

2. **Why didn't you deploy on Ethereum Blockchain like Pokharna et al. (2025)?**
   > *"Pokharna et al. proposed Ethereum smart contracts, but this introduces prohibitive gas fees ($2–$20 per write) and 15-second block latencies. In TrustDefend, we adopted their cryptographic verification principle using lightweight SHA-256 digital document fingerprinting, providing tamper-proof verification at zero cost and sub-second latency."*

3. **How does your project solve the limitations of Mohana Priya et al. (2025)?**
   > *"Mohana Priya et al. used YOLO and OCR exclusively on government ID cards (Aadhaar/PAN). We adapted their computer vision pipeline to corporate recruitment documents—detecting tampered company letterheads, forged HR signatures, and fake employment contracts."*

4. **What makes TrustDefend superior to text-only models like Fraud-BERT (2025)?**
   > *"Fraud-BERT is strictly text-based and caps inputs at 512 tokens. Our platform integrates the multimodal forensic architecture established by Shanthi et al. (Recallio AI, 2026) and Meena et al. (IEEE, 2026)—combining NLP job scanning, WhatsApp chat forensics, and explainable red-flag highlighting."*
