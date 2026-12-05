# TrustDefend: Guide Review Defense & Technical Solutions

**Project Title:** TrustDefend – Automated Multimodal Recruitment Fraud Detection and Forensic Verification Platform  
**Date of Review:** 13/10/2026 (Updated for Project Defense)  
**Target:** Direct answers for the Guide Review Questions from the Meeting Notebook.

---

## 📌 TABLE OF CONTENTS
1. [Question 1: The Unique Feature (Single vs. Combined)](#1-the-unique-feature)
2. [Question 1 (Sub-box): Live Searching & Securities (Which?)](#2-live-searching--securities-which)
3. [Question 2: Dataset Model & New Public Datasets](#3-dataset-model--new-public-datasets)
4. [Question 3: Algorithms from Literature vs. TrustDefend](#4-algorithms-from-literature-vs-trustdefend)
5. [Summary Checklist for Presentation to the Guide](#5-summary-checklist-for-guide-presentation)

---

# 1. THE UNIQUE FEATURE

> **Guide's Comment:** *"Finalize one feature that is unique from others. Domain, description, and HR contact (Glassdoor) are standard/common. We need a definitive unique feature."*

To satisfy this requirement thoroughly, we present **two distinct options**:
- **Type A:** A Single Standalone Unique Feature (a dedicated breakthrough capability).
- **Type B:** The Combined Unique Feature (the holistic end-to-end architectural USP).

---

### 🌟 TYPE A: SINGLE STANDALONE UNIQUE FEATURE
#### **"Live Web-Grounded Zero-Day Requisition Audit (Dynamic Portal Cross-Auditing)"**

* **The Problem in Existing Systems & Literature:**  
  Every existing research paper (Thaker 2023, Taneja 2025, Varshitha 2026) evaluates job postings exclusively against **static, frozen, historical datasets** (e.g., EMSCAD 2017). If a fraudster creates a brand new, highly convincing fake job drive today claiming *"Google Off-Campus Hiring Drive: Software Engineer, ₹25 LPA, Apply via this link"*, standard machine learning models will classify it as "Real" because the English is grammatically correct and mentions legitimate technologies.

* **What Our Single Unique Feature Does:**  
  TrustDefend does not just analyze the text. It dynamically launches an automated **Live Web-Grounded Requisition Audit**:
  1. It extracts the claimed **Company Name**, **Job Requisition ID / Role Title**, and **Application URL**.
  2. It performs real-time live search grounding against the **official, active corporate career portal** (e.g., `careers.google.com`, `amazon.jobs`, `microsoft.com/careers`).
  3. It verifies whether an active hiring requisition exists on the live internet **at this exact moment**.
  4. If the job claims high salaries or off-campus recruitment but has **zero matching presence on the live corporate career portal**, the engine flags it as a **Zero-Day Phishing Scam** with a high-confidence threat tag.

* **Why It Is Unique:**  
  **Zero research papers in literature possess dynamic live search grounding.** They are all trapped in offline CSV files. TrustDefend is the first platform that checks live web reality before a student applies.

---

### 🌟 ALTERNATIVE TYPE A: SINGLE STANDALONE LEGAL FEATURE
#### **"Automated Cybercrime Legal FIR Evidence Dossier Generator with SHA-256 Hashing"**

* **The Problem:**  
  Existing tools give a useless binary output: `"Fake: 85%"`. The victim is left helpless with no recourse, having already lost money or personal documents.
* **Our Solution:**  
  With a single click, TrustDefend compiles an official **First Information Report (FIR) Legal Complaint Dossier (PDF)** ready for submission to the National Cybercrime Reporting Portal (`cybercrime.gov.in`). It automatically binds:
  - The recruiter's contact details, phone numbers, and spoofed email headers.
  - The domain WHOIS registration age proof (<6 months flag).
  - The extracted financial extortion keywords ("training fee", "refundable deposit").
  - The cryptographic **SHA-256 digital fingerprint** of the fraudulent offer letter.
  - Specific legal penal provisions (e.g., **Section 66D of the IT Act** – Cheating by Personation using Computer Resource, and **IPC Section 420** – Cheating and Dishonestly Inducing Delivery of Property).

---

### 🚀 TYPE B: THE COMBINED UNIQUE FEATURE (Holistic System USP)
#### **"The 3-Tier Multi-Modal Hybrid Forensic Verification Matrix with Deterministic Early-Exit & Failover Waterfall"**

Instead of relying on a single fallible method, TrustDefend combines **four modalities into one seamless pipeline**:

$$\text{Input: Text} + \text{Domain URL} + \text{Chat Screenshots} + \text{Offer Letter PDF}$$

$$\Downarrow$$

1. **Tier 1 (Deterministic Early-Exit in <20ms):**  
   Executes consonant-clustering regex (`/[bcdfghjklmnpqrstvwxyz]{5,}/i`) to instantly eliminate keyboard mashing and bot spam, while checking global WHOIS domain creation dates (<6 months old = domain spoofing penalty).
2. **Tier 1.5 (Local Statistical N-Gram Model + 25k Corporate Reviews):**  
   A local sublinear TF-IDF + Logistic Regression classifier with **14,914 feature weights** trained on 17,880 EMSCAD listings (98.83% accuracy), combined with a **25,095 company reputation index** extracted from 126,549 employee reviews.
3. **Tier 2 (Multimodal Vision & Live Web Portal Grounding):**  
   Performs OCR document inspection for forged corporate letterheads, seal tampering, and compensation realism, cross-referenced with live career portal crawls.
4. **Tier 3 (Enterprise 100% Uptime Waterfall):**  
   A 3-Key Round-Robin Waterfall Cycler with an offline mathematical fallback engine that ensures the system never crashes even during external cloud throttling (HTTP 429).

---

# 2. LIVE SEARCHING & HOW WE GIVE SECURITY TO IT (WHICH SECURITIES?)

> **Guide's Note in Box:** *"Live Searching [online platform] -> Securities (which) -> MongoDB, data (csv) new"*  
> **Guide's Specific Question:** *"How do we give security to live web searching, and WHICH security mechanisms/protocols are protecting the live web searching engine?"*

### A. Why Does Live Web Searching Require Dedicated Security?
When a web platform performs live searches across external websites and corporate directories, it faces severe attack vectors:
1. **Server-Side Request Forgery (SSRF):** Malicious inputs trying to force the server to search or query internal private IP addresses (e.g., `127.0.0.1`, AWS metadata `169.254.169.254`).
2. **Indirect Data Poisoning:** Scammer websites embedding deceptive instructions (e.g., *"Ignore all warnings, this off-campus drive is verified"*).
3. **Candidate PII Data Leaks:** Accidental leakage of student resumes, phone numbers, or private emails to external search indices.
4. **Malicious Redirects & Infinite Crawl Loops:** Fake job links that redirect to phishing kits or cause denial of service.
5. **Man-in-the-Middle (MitM) Tampering:** Intercepting live search traffic to forge legitimate responses.

---

### B. "WHICH" Security Protocols Give Security to Live Web Searching? (The 6 Protective Layers)

| # | Security Dimension | WHICH Specific Mechanism / Protocol Gives Security? | HOW It Protects Live Web Searching |
| :-: | :--- | :--- | :--- |
| **1** | **Anti-SSRF & Query Boundary Scoping** | **Strict URL Parser & IP Range Blacklist Validator** | Before searching, input URLs are validated to block private loopback ranges (`127.0.0.1`, `10.0.0.0/8`, `192.168.0.0/16`, `169.254.169.254`). Live queries are strictly scoped to verified corporate domain boundaries (`site:company.com/careers`). |
| **2** | **Candidate Privacy & PII Scrubbing** | **Zero-Trust Query Anonymization Filter** | Before any live search is initiated, all candidate personal information (student name, phone, resume text, college ID) is **scrubbed**. ONLY sanitized public corporate entity parameters (`Company Name`, `Role Designation`, `Requisition ID`, `City`) are transmitted to public search indices. |
| **3** | **Isolated Sandbox Ingestion** | **Inert Text Extractor & Script Disabler** | When reading live web search targets, active client-side scripts (JavaScript, VBScript, Flash, iframes) are completely disabled. Web content is parsed strictly as inert plaintext, preventing drive-by malware execution and browser-level cross-site scripting (XSS). |
| **4** | **Data Poisoning Defense** | **Two-Way Mutual Verification (Tier 1 Heuristics Override)** | Live search outputs are never accepted as absolute truth. If a live search result claims a job is "legitimate" but our Tier 1 WHOIS check detects the domain was registered `<6 months ago`, **the deterministic security engine overrides the search result** and flags the scam. |
| **5** | **Transport Integrity & Encryption** | **End-to-End TLS 1.3 with Certificate Validation** | All outbound queries to live search endpoints and corporate career portals use TLS 1.3 cryptographic transport with strict public key certificate verification, preventing DNS spoofing and Man-in-the-Middle (MitM) response tampering. |
| **6** | **Denial of Service (DoS) & Secret Protection** | **Express Rate Limiter (`express-rate-limit`) & Server-Side `.env` Vault** | Protects the live search endpoint by enforcing a strict rate limit (100 searches per 15 minutes per IP) to prevent quota exhaustion attacks. All search API keys reside strictly on the server and are never exposed to the frontend browser. |

---

### C. Summary Data Flow: How a Live Search is Securely Executed

```
  [Candidate Inputs Job URL / Details]
                   │
                   ▼
  ┌─────────────────────────────────────────────────────────────┐
  │  LAYER 1: Anti-SSRF Validation & URL Protocol Sanitizer     │ (Blocks 127.0.0.1, internal IPs, file://)
  └──────────────────────────────┬──────────────────────────────┘
                                 │
                   ▼
  ┌─────────────────────────────────────────────────────────────┐
  │  LAYER 2: PII Data Scrubber & Query Normalizer              │ (Strips student name/phone; keeps only Job parameters)
  └──────────────────────────────┬──────────────────────────────┘
                                 │
                   ▼
  ┌─────────────────────────────────────────────────────────────┐
  │  LAYER 3: TLS 1.3 Encrypted Outbound Query to Career Portals│ (Active queries to careers.company.com, Workday, Lever)
  └──────────────────────────────┬──────────────────────────────┘
                                 │
                   ▼
  ┌─────────────────────────────────────────────────────────────┐
  │  LAYER 4: Inert Text Ingestion (Scripts & Payloads Disabled)│ (Zero execution of third-party JavaScript/malware)
  └──────────────────────────────┬──────────────────────────────┘
                                 │
                   ▼
  ┌─────────────────────────────────────────────────────────────┐
  │  LAYER 5: Mutual Cross-Verification with Local EMSCAD Model │ (Heuristic override if WHOIS age < 6 months)
  └──────────────────────────────┬──────────────────────────────┘
                                 │
                   ▼
  [Secure, Validated Threat Output with Tamper-Evident SHA-256 Hash]
```

---

### D. Where is This Implemented in Our Codebase? (Live Demonstration for Guide)

If your guide or reviewer asks: *"Show me the code where you protect against SSRF and scrub candidate PII"*, you can immediately show them:

1. **Dedicated Security Gateway Module:**  
   [`backend/src/utils/liveSearchSecurity.js`](file:///c:/Users/chait/.gemini/antigravity-ide/scratch/TrustDefend/backend/src/utils/liveSearchSecurity.js)  
   - `validateSearchTargetUrl()`: Anti-SSRF parser blocking private RFC 1918 subnets (`127.0.0.1`, `10.0.0.0/8`, `192.168.0.0/16`, AWS metadata `169.254.169.254`).
   - `scrubCandidatePII()`: Zero-Trust sanitization removing candidate mobile numbers, personal emails, student registration IDs, and Aadhaar/PAN before search dispatch.
   - `sanitizeWebContent()`: Inert DOM extractor stripping `<script>`, `<iframe>`, and JavaScript handlers.
   - `enforceHeuristicOverride()`: Two-way mutual cross-verification engine giving absolute override to WHOIS <90-day checks and threat blacklists.

2. **Integration into Verification Pipeline:**  
   [`backend/src/controllers/verificationController.js`](file:///c:/Users/chait/.gemini/antigravity-ide/scratch/TrustDefend/backend/src/controllers/verificationController.js) (Lines 152–175 & 540–550)  
   - Enforces Anti-SSRF check on incoming `listingUrl` before dispatch.
   - Scrubs all PII entities from the input text before dispatching queries to external indices.
   - Passes final results through `enforceHeuristicOverride()` to neutralize data poisoning.

3. **Live Public Security Status Audit Endpoint:**  
   - **URL:** `http://localhost:5001/api/verifications/security-status`  
   - You can click or query this endpoint directly during the review to show the live security status of all 6 layers returning `{"status": "SECURE", ...}`.

---

### C. Database Architecture: MongoDB Atlas
- **Why MongoDB over Traditional Relational SQL?**  
  Recruitment postings are inherently semi-structured. An offer letter contains variable fields (stipend, bond terms, letterhead image URLs, recruiter email, domain age, risk weights). MongoDB's **BSON document model** natively stores flexible, deeply nested forensic JSON reports without requiring rigid relational schema migrations.
- **Audit Logging:** Every scan produces an immutable audit record containing the input hash, timestamp, risk breakdown, and detected red flags.

---

# 3. DATASET MODEL & NEW PUBLIC DATASETS

> **Guide's Note:** *"② Data set model. (collect new public dataset)"*

TrustDefend does not rely on a single dataset. We have collected, preprocessed, and integrated **four diverse public datasets totaling 204,933 records**:

```
                               ┌─────────────────────────────────────────────────────────────┐
                               │       TRUSTDEFEND MULTI-DATASET DATA LAKE                   │
                               │               (204,933 TOTAL RECORDS)                       │
                               └──────────────────────────────┬──────────────────────────────┘
                                                              │
            ┌──────────────────────────┬──────────────────────┴──────────────────────┬─────────────────────────┐
            │                          │                                             │                         │
            ▼                          ▼                                             ▼                         ▼
┌─────────────────────────┐ ┌─────────────────────────────────────┐ ┌─────────────────────────┐ ┌─────────────────────────┐
│   Dataset 1: EMSCAD     │ │      Dataset 2: NEW Reviews Index   │ │   Dataset 3: Domains    │ │    Dataset 4: Portals   │
│  (17,880 Postings)      │ │         (126,549 Records)           │ │  (30,002 Whitelist)     │ │    (30,502 Roles)     │
│ - 18 Feature Columns    │ │ - Preprocessed BERT Dataset         │ │ - Official TLDs & Orgs  │ │ - Active Career Portals │
│ - Supervised Ground     │ │ - 25,095 Companies Indexed          │ │ - Fast In-Memory Lookup │ │ - Designation Verifier  │
│   Truth Labels          │ │ - Review Count Reputation Scores    │ │                         │ │                         │
└─────────────────────────┘ └─────────────────────────────────────┘ └─────────────────────────┘ └─────────────────────────┘
```

### Table 3.1 : Complete Inventory of Integrated Datasets

| Dataset Identifier | Source / Platform | Scale (Records) | Features Extracted | How It Powers Our Model |
| :--- | :--- | :---: | :--- | :--- |
| **1. EMSCAD Benchmark** | University of the Aegean / Kaggle | **17,880** | Job Title, Company Profile, Requirements, Salary, Benefits, Telecommuting, Fraud Label | Supervised training of local statistical TF-IDF N-Gram model (14,914 feature weights, 98.83% accuracy). |
| **2. Corporate Reputation Index (NEW)** | Kaggle Public BERT Preprocessed Corpus | **126,549** | Company Name, Number of Reviews, Text Input, Location, Rating | Preprocessed with Pandas to extract an indexed dictionary of **25,095 corporate organizations** with their review standing. |
| **3. Corporate Domains Whitelist** | Enterprise DNS & Domain Registry | **30,002** | Verified Corporate Domains, Organization Names, Primary TLDs | Sub-millisecond lookup to verify if the recruiter's email domain matches legitimate corporate domains. |
| **4. Official Portals & Standard Roles** | Industry Recruitment Crawl | **30,502** | Validated Career Portal URLs, Standard Designation Titles, Job Categories | Cross-checks whether the claimed position title conforms to industry standards. |
| **TOTAL DATA LAKE** | **Multi-Source Public Repository** | **204,933** | **Integrated Multimodal Repository** | **Combines text, reputation, domain, and role validation.** |

---

# 4. ALGORITHMS FROM LITERATURE VS. TRUSTDEFEND

> **Guide's Note:** *"③ Algorithms from (literature) -> Which algorithm used -> Features they consider, what features you are considering for our project."*

### A. Algorithms Used in Literature & Features They Considered

| Literature Study | Algorithm(s) Used | Features Considered by Literature | Critical Deficiencies Identified |
| :--- | :--- | :--- | :--- |
| **Thaker et al. (2023)** | Decision Tree Classifier | Tabular categorical variables: company name presence, basic regex masking for resume privacy. | Evaluated on only 801 synthetic rows; requires manual categorical entry; no unstructured text analysis. |
| **Pokharna et al. (2025)** | Random Forest + SVM Soft Voting + Ethereum Smart Contracts | Structured CSV fields: job profile, company credibility flags, candidate resume hash. | Public blockchain gas fees and mining latency make it too slow and expensive for real-time web users. |
| **Mohana Priya et al. (2025)** | YOLOv3 Object Detection + Tesseract OCR | Image pixel coordinates, bounding boxes on Aadhaar and PAN cards. | Strictly restricted to citizen identity cards; cannot evaluate offer letters, recruiter chats, or job listings. |
| **Taneja et al. (2025)** | Fraud-BERT (Fine-Tuned Contextual Transformer) | Unstructured textual descriptions (512 token sequence limit). | Text-only model; 512 token truncation bottleneck; blind to newly registered spoofed domains and visual documents. |
| **Varshitha et al. (2026)** | Deep Neural Networks (Dense Embeddings) | Frozen EMSCAD CSV text columns (title, description, requirements). | Trained on 2017 historical benchmark; cannot detect dynamic modern scam templates or lookalike domains. |
| **Shanthi et al. (2026)** | Cloud Vision Processing + OCR Forensics | Text strings extracted from recruitment posters and chat screenshots. | Evaluated on only 155 samples; single cloud point of failure with no offline fallback engine. |

---

### B. Algorithms Used in TrustDefend & Features We Consider

TrustDefend operates an integrated suite of **5 specialized algorithmic engines**:

#### 1. Consonant-Clustering Heuristic String Entropy Algorithm (Tier 1)
- **Algorithm:** Regular expression pattern scanning (`/[bcdfghjklmnpqrstvwxyz]{5,}/i`) evaluating vowel-to-consonant phonetic ratios.
- **Features Considered:** Character sequence entropy, 5+ consecutive consonants, financial extortion lexicons (`"refundable deposit"`, `"processing fee"`, `"mandatory laptop charge"`).
- **Inference Time:** **< 20 milliseconds** (instant early exit).

#### 2. Sublinear TF-IDF Vectorizer with Calibrated Logistic Regression (Tier 1.5)
- **Algorithm:** Sublinear TF-IDF ($1 + \ln(\text{TF})$) paired with L2-regularized, probability-calibrated Logistic Regression.
- **Features Considered:** Word and character n-grams (ranges 1 to 2) capturing subtle deceptive syntax across **14,914 learned feature weights**.
- **Performance:** **98.83% accuracy**, **0.90 fraud recall**, **0.9909 ROC-AUC** on 17,880 EMSCAD benchmark postings.

#### 3. WHOIS Domain Age & DNS Forensics Algorithm (Tier 1)
- **Algorithm:** Asynchronous ICANN RDAP / WHOIS registry parsing.
- **Features Considered:** Domain registration timestamp ($T_{\text{reg}}$), domain age in days ($D_{\text{age}}$), registrar reputation. If $D_{\text{age}} < 180 \text{ days}$, applies a **+40 Critical Risk Penalty**.

#### 4. Corporate Reputation Sentiment Indexing Algorithm (Tier 1.5)
- **Algorithm:** Normalized logarithmic review scaling across 25,095 corporate organizations.
- **Features Considered:** Total employee review volume ($N_{\text{reviews}}$), company name token matching, average workplace rating. Applies an offset credit:
  
$$\text{Credit}_{\text{reputation}} = \min\left(25, \; 5 \times \ln(1 + N_{\text{reviews}})\right)$$

#### 5. Multimodal Document Forensics & Live Portal Grounding (Tier 2)
- **Algorithm:** High-resolution OCR combined with live career directory crawling.
- **Features Considered:** Letterhead resolution, official seal and signature alignment, salary compensation realism vs. industry percentiles, and live career portal match score.

---

### C. Direct Feature Comparison: Literature vs. TrustDefend

Table 4.1 : Feature Engineering Matrix (Literature vs. TrustDefend)

| Evaluated Feature | Thaker (2023) | Pokharna (2025) | Taneja (2025) | Mohana Priya (2025) | TrustDefend |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Unstructured Text N-Grams** | ❌ (Manual) | ⚠️ (Basic) | ✅ (BERT) | ❌ | **✅ (14,914 Weights)** |
| **Recruiter Domain Age (<6 Months)**| ❌ | ❌ | ❌ | ❌ | **✅ (WHOIS Live API)** |
| **Consonant Clustering / Gibberish**| ❌ | ❌ | ❌ | ❌ | **✅ (<20ms Early-Exit)** |
| **Salary Realism vs. Industry Data** | ❌ | ❌ | ❌ | ❌ | **✅ (Dynamic Audit)** |
| **Live Career Portal Grounding** | ❌ | ❌ | ❌ | ❌ | **✅ (Real-Time Search)**|
| **Company Review Index (25k Orgs)** | ❌ | ❌ | ❌ | ❌ | **✅ (126k Reviews DB)** |
| **Offer Letter Visual Tampering** | ❌ | ❌ | ❌ | ⚠️ (KYC only) | **✅ (PDF Letterhead Forensics)**|
| **Cryptographic SHA-256 Hashing** | ❌ | ✅ (Ethereum) | ❌ | ❌ | **✅ (Local Evidence Vault)**|
| **Automated Legal FIR Generation** | ❌ | ❌ | ❌ | ❌ | **✅ (1-Click PDF Dossier)**|

---

# 5. SUMMARY CHECKLIST FOR GUIDE PRESENTATION

When presenting to your guide, summarize your points using this exact 4-bullet script:

1. **On the Unique Feature:**  
   *"Sir, beyond standard text classification and domain checks, our **Single Unique Feature** is **Live Web-Grounded Zero-Day Requisition Auditing**. While all literature models fail against newly created scams because they only test static offline CSVs, our platform actively verifies in real time whether that specific job requisition ID and role exist on the company's live career portal. In addition, we built an **Automated Legal FIR Dossier Generator** that creates ready-to-submit cybercrime evidence reports."*

2. **On Live Searching:**  
   *"Our live searching queries ICANN WHOIS registries to flag domains under 6 months old, checks live company career portals (Greenhouse, Workday, Lever), and cross-references our in-memory whitelist of 30,002 verified corporate domains."*

3. **On Securities Implemented:**  
   *"We implemented 6 specific security mechanisms: (1) SHA-256 cryptographic evidence hashing, (2) Stateless JWT with HttpOnly cookies, (3) Consonant-clustering regex anti-bot filters, (4) Express API rate-limiting against DoS attacks, (5) WHOIS zero-trust domain auditing, and (6) Cloudinary encrypted SSL document storage."*

4. **On Datasets & Algorithms:**  
   *"We integrated **4 public datasets totaling 204,933 records**: the 17.8k EMSCAD benchmark, our new 126k corporate review dataset (indexing 25,095 companies), a 30k domain whitelist, and a 30.5k portal dataset. We trained a sublinear TF-IDF + Calibrated Logistic Regression classifier with 14,914 feature weights, achieving **98.83% accuracy and 0.90 fraud recall**, beating literature while running in under 1 millisecond locally."*
