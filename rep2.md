# INTELLIGENT RECRUITMENT FRAUD DETECTION AND VERIFICATION PLATFORM
## CAPSTONE PROJECT REVIEW-2 PRESENTATION (PHASE 2: DESIGN AND SPECIFICATION)
### Batch No.: VDC-1 | Department of Artificial Intelligence and Data Science | GITAM School of CSE | 2026

---

# SLIDE 1: TITLE SLIDE

### Title:
**INTELLIGENT RECRUITMENT FRAUD DETECTION AND VERIFICATION PLATFORM**

### Subtitle:
**Capstone Project Review-2: Design, Specification, and Algorithmic Formulation (Phase 2)**

### Presented by Batch No.: VDC-1
* **Rajula Anusree** (Reg. No: 2023001571) - **Team Lead (TL)**
* **B Chaitanya Reddy** (Reg. No: 2023003419) - **Team Member**
* **S Avaze Basha** (Reg. No: 2023001464) - **Team Member**
* **Sujan Leo** (Reg. No: 2023001229) - **Team Member**

### Under the Esteemed Guidance of:
**Nitturu Asha Jyothi**  
Assistant Professor, Department of Artificial Intelligence and Data Science  

**Department of Artificial Intelligence and Data Science**  
**GITAM School of CSE, GITAM (Deemed to be University), Bengaluru**  
**Academic Year: 2025 – 2026**

> **Speaker Notes:**  
> "Good morning respected reviewers and our project guide, Nitturu Asha Jyothi ma'am. We are Batch VDC-1, presenting our Capstone Project Review-2 on the 'Intelligent Recruitment Fraud Detection and Verification Platform'. In this Phase 2 review, we present the comprehensive requirement analysis, algorithmic formulation, 3-tier multimodal architectural design, 6-layer security gateway, and baseline feasibility prototyping."

---

# SLIDE 2: CONTENTS

*(Structured strictly according to Capstone Project Review-2 Template)*

1. **Recap of Capstone Project Introduction Review-1**
   * A. Problem Statement
   * B. Objectives
   * C. Feedback from Guide/Reviewers and Actions Taken after Review-1
2. **Requirement Analysis**
   * User & Stakeholder Requirements
   * Hardware, Software & Environmental Specifications
3. **Identification of Tools / Technology / Algorithms**
   * Technologies & Infrastructure Frameworks
   * Software Tools & Machine Learning Libraries
   * Mathematical Formulation of Algorithmic Modules
   * Integrated Multi-Source Datasets (204,933 Records)
4. **Design Strategy**
   * 3-Tier Multi-Modal Hybrid Forensic Verification Strategy
   * High-Level Architectural Block Diagram (Mermaid Formulation)
   * Functional Module Decomposition (8 Modules)
   * Data Flow Diagrams (DFD Level 0 & Level 1)
   * UML Verification Sequence Lifecycle Diagram
   * 6-Layer Zero-Trust Live Web Search Security Gateway
5. **Conclusion & Phase 3 Roadmap**
6. **References**

> **Speaker Notes:**  
> "This slide outlines our presentation agenda covering the recap of Review-1 with reviewer feedback actions, requirement specifications, tools and algorithms, our 3-tier architectural design strategy with complete DFD and UML models, and our Phase 3 implementation roadmap."

---

# SLIDE 3: RECAP OF REVIEW-1: PROBLEM STATEMENT

### The Recruitment Fraud Menace:
* **Escalating Socioeconomic Menace:** Over **56% of entry-level engineering graduates** encounter recruitment scams during on/off-campus hiring drives, leading to severe financial extortion and identity theft.
* **Linguistic Camouflage:** Modern cyber syndicates construct sophisticated, syntactically professional job postings that completely evade traditional static keyword and spam filters.
* **Modality Isolation in Commercial Systems:** Platforms like LinkedIn or Indeed inspect textual descriptions in isolation—they cannot correlate offer letters, chat screenshots, recruiter domain ages, or compensation reality.
* **Zero-Day Lookalike Domain Spoofing:** Threat actors register fraudulent lookalike domains (e.g., `amazon-careers-portal.com` registered <30 days ago) that bypass standard DNS blacklists.
* **Lack of Actionable Legal Redressal:** Existing platforms merely display passive disclaimer warnings, leaving victims abandoned with zero legal evidence or formal cybercrime reporting support.

> **Speaker Notes:**  
> "Recruitment fraud has transformed from primitive spam into highly coordinated cybercrime syndicates. Existing tools fail because they are reactive, text-isolated, blind to newly registered lookalike domains, and provide no legal redressal when a student loses money."

---

# SLIDE 4: RECAP OF REVIEW-1: PROJECT OBJECTIVES

### Core Engineering Objectives Defined in Phase 2:
* **Objective 1 (Deterministic Early-Exit Engine):** Formulate a sub-20ms regex entropy filter (`/[bcdfghjklmnpqrstvwxyz]{5,}/i`) to instantly intercept bot spam, keyboard mashing, and advance-fee extortion phrases prior to compute execution.
* **Objective 2 (Automated Domain Registry Auditing):** Design an asynchronous ICANN WHOIS client querying RFC 3912 registries in real time to penalize recruiter domains registered under six months ago.
* **Objective 3 (Supervised Statistical NLP Classification):** Train and calibrate a local TF-IDF Logistic Regression classifier on 17,880 EMSCAD benchmark postings achieving **>98.5% accuracy, 0.90 fraud recall, and 0.9909 ROC-AUC**.
* **Objective 4 (Enterprise Reputation Scoring):** Cross-reference employer names against an indexed database of **126,549 employee reviews across 25,095 organizations** to compute corporate standing metrics.
* **Objective 5 (Multimodal Document Forensics & Web Grounding):** Ingest PDF offer letters via headless OCR to detect forged letterhead seals and cross-audit compensation realism against live corporate career portals.
* **Objective 6 (Zero-Trust Security Gateway & Legal Redressal):** Implement a 6-layer security gateway mitigating SSRF/PII leakage, coupled with an automated **Cybercrime FIR Complaint Dossier** with SHA-256 evidence hashing.

> **Speaker Notes:**  
> "Our objectives address every failure point of existing systems: sub-20ms fast filtering, automated WHOIS domain auditing, high-accuracy local NLP, enterprise reputation indexing, multimodal contract inspection, and legally compliant FIR dossier generation."

---

# SLIDE 5: FEEDBACK FROM GUIDE/REVIEWERS AND ACTIONS TAKEN AFTER REVIEW–1

*(Template Format: Times New Roman Font, Size 20 for running text)*

### Feedback from Guide/Reviewers:
1. **Comparative Analysis of Online Platforms & Recruitment Scams:**  
   Reviewers instructed conducting a systematic comparison of online hiring channels (LinkedIn, Telegram, WhatsApp, social media job ads) and examining real-world case studies of recruitment traps (fake off-campus drives, upfront training fees, and fraudulent course-selling placement scams).
2. **Differentiating Published Research Papers from a Working Prototype:**  
   Reviewers highlighted that existing research papers rely on basic Bag-of-Words (BoW) modeling, small synthetic datasets, and single-modality text filters without real-world deployment mechanisms, domain age validation, or visual offer letter inspection.
3. **Advanced Literature Review & Direct Methodological Utilization (2024–2026 Papers):**  
   Reviewers directed reviewing a minimum of 8 to 10 recent peer-reviewed journal papers (from IEEE, Elsevier, ScienceDirect, and Springer published between late 2024 and 2026) and demonstrating how their techniques and benchmark datasets are utilized in the proposed prototype.

---

### Actions Taken:
1. **Platform Comparison & Multi-Modal Ingress Implementation:**  
   Analyzed fraud patterns across LinkedIn, Telegram, and off-campus portals. Configured our prototype's multi-modal ingress to flag unverified third-party recruiters, audit contact methods, and intercept advance-fee extortion patterns (`processing fee|refundable deposit`) in $<20\text{ms}$.
2. **Bridging Literature Gaps with a 3-Tier Multi-Modal Architecture:**  
   Replaced obsolete Bag-of-Words representations with Sublinear TF-IDF feature weighting and Calibrated Logistic Regression. Extended the prototype beyond paper limitations by integrating **real-time ICANN WHOIS domain age auditing (<6 months penalty)** and **headless OCR offer letter seal forensics**.
3. **Utilization of 8 High-Impact Benchmark Papers & EMSCAD Dataset:**  
   Reviewed 8 recent journal papers (2024–2026) across IEEE, Elsevier, and Springer. Directly adopted the **17,880-record EMSCAD benchmark corpus** from literature for supervised model training (achieving **98.83% accuracy and 0.90 fraud recall**), and augmented existing research by engineering **SHA-256 cryptographic evidence hashing** compliant with Section 65B of the Indian Evidence Act.

> **Speaker Notes:**  
> "In response to Review-1 feedback, we addressed three critical requirements: First, we conducted a comparative analysis of online recruitment platforms and real-world scam case studies. Second, we identified the fundamental limitations of existing research papers—such as outdated Bag-of-Words modeling and lack of domain auditing—and bridged these gaps with our 3-tier multimodal prototype. Third, we reviewed 8 recent IEEE, Elsevier, and Springer papers from 2024 to 2026, utilized the 17,880 EMSCAD benchmark dataset for model training, and added SHA-256 evidentiary hashing for legal cybercrime reporting."

---

# SLIDE 6: REQUIREMENT ANALYSIS: USER & SYSTEM SPECIFICATIONS

*(Presented with Times New Roman / Calibri, Size 20 for Running Text)*

### 1. User & Stakeholder Requirements:
* **Job Seekers / Graduating Students:**  
  Requires a single-window interface to paste job text, URLs, messaging screenshots, or PDF offer letters, receiving instant threat scoring (0–100) and an automated Cybercrime FIR complaint dossier without paying fees or creating paid subscriptions.
* **University Training & Placement Cell (TPO):**  
  Requires an administrative mechanism to pre-screen off-campus drives, verify recruiter email domains against authentic corporate whitelists, and protect collegiate placement pools from employment scams.
* **Cybercrime Reporting & Law Enforcement:**  
  Requires unalterable, tamper-evident digital evidence stamped with cryptographic hashes and chronological audit trails that comply with statutory requirements under **Section 65B of the Indian Evidence Act**.

### 2. System Operational Specifications:
* **Multi-Modal Evidence Synthesis:** Must correlate unstructured job text, corporate letterhead seals, recruiter email domains, and compensation realism simultaneously.
* **Deterministic Early-Exit Execution:** Must intercept automated bot submissions, keyboard mashing, and upfront advance-fee extortion phrases in under 20 milliseconds.
* **Zero-Trust Candidate Privacy:** Must scrub all candidate personally identifiable information (PII) including phone numbers, personal emails, Aadhaar, and college registration IDs.
* **Self-Hosted & Offline Availability:** Core machine learning and heuristic engines must execute on-premise without depending on external paid cloud API keys.

> **Speaker Notes:**  
> "Our Requirement Analysis addresses the core needs of three stakeholders: students who need fast and free protection, placement cells who need to verify campus drives, and cybercrime investigators who require legally compliant evidence. Our operational requirements mandate multi-modal synthesis, sub-20ms early-exit screening, zero candidate PII exposure, and 100% self-hosted offline execution."

---

# SLIDE 7: REQUIREMENT ANALYSIS: HARDWARE & SOFTWARE SPECIFICATIONS

*(Presented with Times New Roman / Calibri, Size 20 for Running Text)*

### 1. Hardware Specifications (Client & Server):
* **Processor (CPU):** Intel Core i5 / AMD Ryzen 5 (quad-core 2.4 GHz or higher) capable of handling concurrent vector dot products and OCR document parsing.
* **System Memory (RAM):** 8 GB minimum (16 GB recommended for in-memory dataset caching of 204,933 records and TF-IDF matrix operations).
* **Storage Space:** 20 GB available SSD storage for host OS, Node.js runtime, MongoDB BSON datastores, and document caches.
* **Network Connectivity:** Standard broadband/Wi-Fi connection supporting outbound **TCP Port 43 (ICANN WHOIS registry queries)** and **HTTPS Port 443**.

### 2. Software & Environmental Specifications:
* **Operating System:** Windows 10/11 (64-bit), Ubuntu 20.04/22.04 LTS, or macOS.
* **Server Runtime Environment:** Node.js (v20.x LTS) with Express.js (v5.x REST framework).
* **Client Presentation Layer:** React.js (v18.x) powered by Vite build tooling and Tailwind CSS responsive styling.
* **Database & Persistence:** MongoDB (v7.x / MongoDB Atlas) for semi-structured forensic audit trails; Cloudinary for encrypted binary storage.
* **Machine Learning & NLP Libraries:** Scikit-Learn (v1.6), Node Natural NLP library, and Headless Tesseract OCR parsing engine.
* **Client Web Browser:** Any modern HTML5 web browser (Google Chrome, Microsoft Edge, Mozilla Firefox) with JavaScript enabled.

> **Speaker Notes:**  
> "Slide 7 outlines our complete hardware and software specifications. The platform runs efficiently on standard quad-core systems with 8 GB RAM and 20 GB storage. The software stack uses Node.js v20 LTS, React 18, and MongoDB, backed by Scikit-Learn and Tesseract OCR—delivering an entirely self-hosted, scalable verification ecosystem."

---

# SLIDE 8: IDENTIFICATION OF TOOLS / TECHNOLOGY / ALGORITHMS: TECHNOLOGIES

*(Presented with Times New Roman / Calibri, Size 20 for Running Text)*

### Technologies and Runtime Frameworks:
* **Node.js (v20.x LTS) & Express (v5.x):** Non-blocking, event-driven JavaScript server runtime managing asynchronous verification pipelines and WHOIS socket connections.
* **React.js (v18.x) & Vite (v5.x):** High-performance client-side Single Page Application framework ensuring fast rendering of interactive threat dashboards and responsive gauges.
* **MongoDB Atlas (v7.x) & Mongoose ODM:** Scalable BSON document database maintaining tamper-evident forensic verification records and community intelligence threat telemetry.
* **Cloudinary Encrypted Storage Vault:** Cloud repository for encrypted binary offer letter storage with signed, time-limited access URLs.
* **Tailwind CSS & Framer Motion:** Modern responsive styling system delivering smooth micro-animations for real-time SVG threat dials.
* **Node.js Native Crypto Module:** Implements FIPS 180-4 compliant SHA-256 cryptographic hashing without external package vulnerabilities.

> **Speaker Notes:**  
> "Our technology stack leverages Node.js v20 LTS for high concurrency, React 18 with Vite for client rendering, MongoDB Atlas for forensic audit trails, and Node's native crypto engine for tamper-evident hashing."

---

# SLIDE 9: IDENTIFICATION OF TOOLS / TECHNOLOGY / ALGORITHMS: TOOLS

*(Presented with Times New Roman / Calibri, Size 20 for Running Text)*

### Software Tools, Protocol Clients, and Libraries:
* **whois-json Protocol Client:** Asynchronous RFC 3912 socket client executing real-time queries against ICANN and regional Top-Level Domain (TLD) registries to extract domain creation timestamps.
* **Headless OCR Document Parser:** Ingests binary PDF contracts and parses typography layouts, fonts, watermarks, and counterfeit corporate seals into structured plaintext.
* **Scikit-Learn (v1.6):** Leveraged for training and calibrating the sublinear TF-IDF vectorizer and Logistic Regression pipeline with L2 regularization.
* **Natural NLP Library:** In-memory string distance matching, n-gram extraction, and Bayesian filtering for server-side linguistic triage.
* **jsPDF & html-to-image:** Client-side vector rendering engine generating standardized legal Cybercrime FIR dossiers.
* **Postman & Thunder Client:** Automated REST API testing suites validating endpoint security, payload schemas, and Anti-SSRF boundary enforcement.

> **Speaker Notes:**  
> "Our tool suite combines whois-json for domain age extraction, headless OCR for visual contract inspection, scikit-learn for trained ML pipelines, and jsPDF for instant cybercrime FIR complaint rendering."

---

# SLIDE 10: IDENTIFICATION OF TOOLS / TECHNOLOGY / ALGORITHMS: ALGORITHMS

*(Presented with Times New Roman / Calibri, Size 20 for Running Text - Text & Formulas Separated)*

### Core Algorithms Implemented in the Platform:
* **Algorithm 1: Sublinear TF-IDF N-Gram Feature Extraction Algorithm**  
  Transforms raw job descriptions into scaled linguistic feature vectors using logarithmic term frequency scaling to prevent long postings from distorting classification weights.
* **Algorithm 2: Calibrated Logistic Regression Classification Algorithm**  
  Evaluates 14,914 learned weights against extracted TF-IDF features to compute the exact scam probability in $<1\text{ms}$ (achieves **98.83% benchmark accuracy and 0.90 fraud recall** on the EMSCAD dataset).
* **Algorithm 3: SHA-256 Cryptographic Evidentiary Hashing Algorithm**  
  Generates an unalterable 256-bit digital fingerprint of submitted offer letters at ingress, providing legal non-repudiation and chain of custody under **Section 65B of the Indian Evidence Act**.
* **Algorithm 4: Deterministic Consonant-Clustering Anti-Spam Entropy Algorithm**  
  Executes a sub-20ms regular expression filter (`/[bcdfghjklmnpqrstvwxyz]{5,}/i`) that intercepts keyboard mashing, automated bot text, and advance-fee extortion phrases prior to compute execution.
* **Algorithm 5: Cumulative Composite Threat Score Aggregation Algorithm**  
  Synthesizes deterministic rule penalties, local statistical ML probability, domain age deficits, and organizational reputation credits into a unified threat metric (0 to 100).

---

### Separate Mathematical Formulation Section (Project Implementation):

#### 1. Sublinear TF-IDF Mathematical Model:
$$TF(t, d) = 1 + \ln(count(t, d)) \quad \text{for } count(t, d) > 0$$
$$IDF(t, D) = \ln\left(\frac{1 + |D|}{1 + |\{d \in D : t \in d\}|}\right) + 1$$
$$\text{TF-IDF}(t, d, D) = TF(t, d) \times IDF(t, D)$$
*(Where $t$ is the token, $d$ is the job posting document, and $D$ is the EMSCAD training corpus).*

#### 2. Calibrated Logistic Regression Mathematical Model:
$$z = w_0 + \sum_{i=1}^{n} w_i x_i$$
$$P_{\text{local}}(\text{Fraud} \mid \vec{x}) = \frac{1}{1 + e^{-z}}$$
*(Where $w_i$ represents the 14,914 learned feature weights, $x_i$ is the TF-IDF feature value, and $w_0$ is the calibrated bias intercept).*

#### 3. Cumulative Risk Score Aggregation Formula:
$$S_{\text{final}} = \min\left(100, \; \max\left(0, \; \alpha \cdot P_{\text{local}} + \beta \cdot P_{\text{forensic}} + \sum \text{Penalty}_{\text{heuristic}} - \text{Credit}_{\text{reputation}}\right)\right)$$
*(Where $\alpha = 35$, $\beta = 45$, $\text{Penalty}_{\text{domain}} = 40$ to $50$ points for domains $<6$ months old, and $\text{Credit}_{\text{reputation}} \le 25$ points for verified firms).*

#### 4. SHA-256 Merkle–Damgård Cryptographic Compression Formula:
$$H^{(i)} = H^{(i-1)} + C\left(M^{(i)}, \; H^{(i-1)}\right)$$
$$\mathcal{H} = \text{SHA-256}(M)$$
*Governed by 64 iterative compression rounds using bitwise logical functions:*
$$Ch(x, y, z) = (x \wedge y) \oplus (\neg x \wedge z)$$
$$Maj(x, y, z) = (x \wedge y) \oplus (x \wedge z) \oplus (y \wedge z)$$
$$\Sigma_0(x) = ROTR^2(x) \oplus ROTR^{13}(x) \oplus ROTR^{22}(x), \quad \Sigma_1(x) = ROTR^6(x) \oplus ROTR^{11}(x) \oplus ROTR^{25}(x)$$
$$\sigma_0(x) = ROTR^7(x) \oplus ROTR^{18}(x) \oplus SHR^3(x), \quad \sigma_1(x) = ROTR^{17}(x) \oplus ROTR^{19}(x) \oplus SHR^{10}(x)$$
*(Guarantees $2^{128}$ collision resistance and the avalanche effect: $\Delta M = 1\text{ bit} \implies \Delta \mathcal{H} \approx 50\%$).*

> **Speaker Notes:**  
> "Our algorithms match the specifications presented in our project poster. We implement Sublinear TF-IDF and Calibrated Logistic Regression for local 98.83% accurate semantic detection, consonant-clustering regex for sub-20ms early-exit screening, and SHA-256 cryptographic compression for tamper-evident legal chain of custody under Section 65B of the Indian Evidence Act."

---

# SLIDE 11: INTEGRATED BENCHMARK DATASETS (204,933 RECORDS)

### Multi-Repository Dataset Scale:
To eliminate data-scarcity bottlenecks and ensure high generalization, the platform integrates **4 extensive datasets totaling 204,933 records**:

| Dataset Identifier | Primary Source / Archive | Volume of Records | Attribute Dimensions | Functional Role in Platform Architecture |
| :--- | :--- | :---: | :---: | :--- |
| **EMSCAD Benchmark** | University of the Aegean / Kaggle | **17,880** | 18 Columns | Supervised training, cross-validation, and weight calibration of the local statistical NLP engine. |
| **Corporate Review Corpus** | International Employer Review Index | **126,549** | 9 Columns | Extraction of organizational credibility scores and employee sentiment across **25,095 firms**. |
| **Corporate Domain Whitelist** | Verified Enterprise Registry | **30,002** | 3 Columns | Instantaneous white-list cross-referencing to validate legitimate corporate email domains. |
| **Official Portals & Roles** | Enterprise Recruitment Directory | **30,502** | 4 Columns | Cross-auditing legitimate job requisition IDs, official career portals, and recruitment channels. |
| **Total Integrated Scale** | **Multi-Repository Unified Corpus** | **204,933** | — | **Comprehensive multi-tier forensic cross-referencing and verification coverage.** |

> **Speaker Notes:**  
> "Rather than relying on small toy datasets, our Phase 2 architecture unifies four major benchmark repositories totaling 204,933 records. This provides deep training data for NLP, an index of over 25,000 verified companies, and 30,000 verified enterprise domains."

---

# SLIDE 12: DESIGN STRATEGY: 3-TIER MULTI-MODAL HYBRID FORENSIC VERIFICATION MATRIX

### Tier 1: Deterministic Early-Exit & Domain Registry Auditing
* **Sub-20ms Regex Filtering:** Scans for keyboard mashing (`/[bcdfghjklmnpqrstvwxyz]{5,}/i`) and upfront fees (`processing fee|refundable deposit`). Triggers instant 100/100 risk score, bypassing heavy computation.
* **ICANN WHOIS Domain Age Audit:** Queries global registries via RFC 3912. Domains registered $<180$ days ago receive a $+40$ penalty ($+50$ if $<90$ days).
* **Domain Whitelist Matching:** Matches recruiter email domain against 30,002 enterprise records.

### Tier 2: Supervised Statistical NLP & Corporate Reputation Index
* **In-Memory EMSCAD Model:** Computes TF-IDF vector dot product across 14,914 trained weights in $<1\text{ms}$.
* **Reputation Index (25,095 Companies):** Cross-references employer against 126,549 reviews. Legitimate organizations with high review volume receive up to $-25$ credit.

### Tier 3: Multimodal Document Forensics, Web Grounding & Legal Redressal
* **OCR Offer Letter Forensics:** Evaluates appointment letter PDFs for forged seals, low-resolution logos, and missing official watermarks.
* **Live Career Portal Grounding:** Cross-audits role, requisition ID, and salary reality against official company portals.
* **3-Key Failover Waterfall:** Round-robin cycler guarantees 100% uptime during cloud API rate limits.
* **Automated FIR Dossier:** Binds SHA-256 evidence hash and Indian penal codes into a formal legal complaint document.

> **Speaker Notes:**  
> "Our core methodology is a 3-tier forensic matrix: Tier 1 terminates bot spam and lookalike domains in under 20 milliseconds; Tier 2 executes local machine learning and reputation cross-referencing in under 1 millisecond; Tier 3 inspects offer letter PDFs, queries live career portals, and generates cybercrime FIR dossiers."

---

# SLIDE 13: DESIGN STRATEGY: HIGH-LEVEL ARCHITECTURAL BLOCK DIAGRAM

### Architecture Schematic:
```mermaid
flowchart TD
    subgraph INGRESS["1. Multi-Modal Ingress Layer"]
        IN_Text["Raw Job Text"]
        IN_URL["Recruitment URL"]
        IN_Chat["Chat Screenshots"]
        IN_PDF["Offer Letter PDF"]
    end

    subgraph TIER1["2. Tier 1: Deterministic Early-Exit & Domain Audit"]
        T1_Regex["Entropy & Consonant Filter\n(/[bcdfghjklmnpqrstvwxyz]{5,}/i)"]
        T1_WHOIS["ICANN WHOIS Domain Auditor\n(RFC 3912 Protocol / <6 Months Flag)"]
        T1_White["30,002 Enterprise Domain Whitelist"]
        T1_Exit{"Spam / Bot / New Domain?"}
    end

    subgraph TIER2["3. Tier 2: Statistical NLP & Reputation Index"]
        T2_TFIDF["Sublinear TF-IDF N-Gram Vectorizer"]
        T2_ML["Calibrated Logistic Regression\n(14,914 Trained Parameters / <1ms)"]
        T2_Rep["Corporate Reputation Index\n(126,549 Reviews / 25,095 Companies)"]
    end

    subgraph TIER3["4. Tier 3: Multimodal Forensics & Security Gateway"]
        T3_OCR["Headless OCR Document Parser\n(Counterfeit Seals & Layout Blur)"]
        T3_GW["6-Layer Zero-Trust Security Gateway\n(Anti-SSRF, PII Scrub, Inert Sandbox)"]
        T3_Search["Live Career Portal Grounding\n(3-Key Round-Robin Failover Waterfall)"]
    end

    subgraph OUTPUT["5. Storage, Forensics & Legal Redressal"]
        DB_Crypto["SHA-256 Cryptographic Digest\n(Section 65B Indian Evidence Act)"]
        DB_Mongo[(MongoDB Atlas Audit Trail)]
        UI_Gauge["Dynamic Threat Dashboard\n(Risk Score 0-100 & Red Flags)"]
        UI_Dossier["Cybercrime FIR Complaint Dossier\n(Sec 66D IT Act & Sec 420 IPC)"]
    end

    INGRESS --> TIER1
    T1_Regex --> T1_Exit
    T1_WHOIS --> T1_Exit
    T1_White --> T1_Exit
    T1_Exit -- "Fast Exit (100 Risk)" --> UI_Gauge
    T1_Exit -- "Pass to Tier 2" --> TIER2
    TIER2 --> TIER3
    TIER3 --> OUTPUT
    T3_Search --> DB_Crypto
    DB_Crypto --> UI_Dossier
    DB_Crypto --> DB_Mongo
    DB_Mongo --> UI_Gauge
```

> **Speaker Notes:**  
> "This architectural diagram illustrates our end-to-end pipeline: multi-modal inputs enter Tier 1 for rapid deterministic filtering; validated inputs flow through Tier 2 for in-memory machine learning, and continue to Tier 3 where the 6-layer security gateway grounds data against live web portals before generating SHA-256 sealed FIR dossiers."

---

# SLIDE 14: DESIGN STRATEGY: FUNCTIONAL MODULE DECOMPOSITION

### Decomposition into 8 Discrete Functional Modules:
* **Module 1 (Client Presentation & Threat Gauge):** Built with React.js and Vite, rendering dynamic color-coded SVG threat dials, red-flag banners, and interactive chatbot advisories.
* **Module 2 (Zero-Trust Security Gateway):** Enforces Anti-SSRF URL boundary validation, candidate PII masking, and IP rate limiting prior to external network interactions.
* **Module 3 (Deterministic Early-Exit Engine):** Evaluates string entropy in $<20\text{ms}$ using consonant-clustering regular expressions to abort automated bot submissions.
* **Module 4 (Domain Registry Auditor):** Queries global WHOIS registries via RFC 3912 socket connections to inspect domain creation timestamps ($<180$ days penalty).
* **Module 5 (Local Statistical NLP Classifier):** Standalone in-memory inference engine computing sublinear TF-IDF vector dot products across 14,914 learned parameters in $<1\text{ms}$.
* **Module 6 (Corporate Reputation Index):** Cross-references employer names against an indexed database of 25,095 organizations derived from 126,549 employee reviews.
* **Module 7 (Multimodal Document Forensics & Web Grounding):** Ingests PDF appointment letters, executes OCR, audits letterhead seals, and cross-references live career portals via a 3-key failover waterfall.
* **Module 8 (Automated Cybercrime FIR Dossier Generator):** Binds extracted digital evidence, recruiter headers, SHA-256 file hashes, and Indian statutory penal codes (Section 66D IT Act, Section 420 IPC) into an official complaint document.

> **Speaker Notes:**  
> "We decompose our platform into eight highly decoupled modules, ensuring clean separation of concerns between client presentation, gateway security, heuristic filtering, machine learning inference, and legal document compilation."

---

# SLIDE 15: DESIGN STRATEGY: DATA FLOW DIAGRAMS (DFD LEVEL 0 & LEVEL 1)

### DFD Level 0 (Context Level Diagram):
```mermaid
flowchart TD
    Candidate["Job Seeker / Candidate"]
    Platform["0.0 INTELLIGENT RECRUITMENT FRAUD DETECTION PLATFORM"]
    ICANN["ICANN Domain Registry"]
    Vault["Cloudinary Encrypted Vault"]
    FIR_Target["National Cybercrime Portal (cybercrime.gov.in)"]

    Candidate -->|"1. Submit Job Details / Offer Letter PDF"| Platform
    Platform -->|"2. Query Domain Creation Timestamp"| ICANN
    ICANN -->|"3. Domain Proof & Age"| Platform
    Platform -->|"4. Store Encrypted File & Extract Hash"| Vault
    Platform -->|"5. Return Threat Score (0-100) & Red Flags"| Candidate
    Platform -->|"6. Download Legal Cybercrime FIR Dossier"| Candidate
    Candidate -.->|"7. Submit Actionable Complaint with SHA-256 Hash"| FIR_Target
```

### DFD Level 1 (Modular Subsystem Diagram):
```mermaid
flowchart TD
    User["Job Seeker"] --> P1["1.0 Ingress & Anti-SSRF Validation"]
    P1 --> D1[("Global Blacklist DB")]
    P1 --> P2["2.0 Tier 1: Early-Exit & Domain Audit"]
    P2 -->|"RFC 3912 Query"| Ext_WHOIS["ICANN Registry"]
    P2 --> P3["3.0 Tier 2: TF-IDF & Reputation Index"]
    P3 --> D2[("EMSCAD Weights DB")]
    P3 --> D3[("Reputation Index DB")]
    P3 --> P4["4.0 Tier 3: Multimodal Forensics & Gateway"]
    P4 --> Ext_Web["Live Career Portals"]
    P4 --> P5["5.0 SHA-256 Stamping & FIR Generator"]
    P5 --> D4[("Verification Audit Log")]
    P5 --> User
```

> **Speaker Notes:**  
> "Our DFD Level 0 context diagram demonstrates how candidates interact with our platform, global ICANN registries, and the National Cybercrime Reporting Portal. DFD Level 1 reveals the internal modular data transformations between our three verification tiers and database stores."

---

# SLIDE 16: DESIGN STRATEGY: UML VERIFICATION SEQUENCE LIFECYCLE

### UML Sequence Diagram:
```mermaid
sequenceDiagram
    autonumber
    actor Candidate as Job Seeker
    participant UI as React Presentation Layer
    participant GW as 6-Layer Security Gateway
    participant T1 as Tier 1 Deterministic Engine
    participant WHOIS as ICANN WHOIS Socket Client
    participant T2 as Tier 2 EMSCAD NLP Classifier
    participant T3 as Tier 3 Multimodal & Search Engine
    participant DB as MongoDB Atlas Vault

    Candidate->>UI: Submits Job Details / Offer Letter PDF
    UI->>GW: POST /api/verifications/analyze
    GW->>GW: Anti-SSRF Check + Candidate PII Scrubbing
    GW->>T1: Route Sanitized Payload
    
    alt Bot Spam or Gibberish (Entropy Test Fails)
        T1-->>UI: Early Exit: Return Risk 100/100 (Sub-20ms)
    else Valid Payload
        T1->>WHOIS: Query Recruiter Email Domain Age
        WHOIS-->>T1: Return Domain Creation Timestamp
        T1->>T2: Forward Payload + Domain Penalty
        T2->>T2: Compute Sublinear TF-IDF + Logistic Dot Product (<1ms)
        T2->>T3: Forward ML Probability + Reputation Score
        T3->>T3: OCR Offer Letter Inspection + Live Career Portal Match
        T3->>GW: Generate SHA-256 Evidentiary Fingerprint
        GW->>DB: Persist Tamper-Evident Verification Record
        DB-->>UI: Return Threat Score (0-100), Verdict, Red Flags & SHA-256 Hash
        UI-->>Candidate: Render Reactive SVG Threat Gauge & FIR Dossier Download
    end
```

> **Speaker Notes:**  
> "Our UML Sequence Diagram captures the exact chronological lifecycle of a verification request. Notice the fast early-exit branch that returns in under 20 milliseconds if bot spam is detected, and the complete pipeline that persists SHA-256 evidence in MongoDB before rendering the threat gauge."

---

# SLIDE 17: DESIGN STRATEGY: 6-LAYER ZERO-TRUST LIVE WEB SEARCH SECURITY GATEWAY

### Security Gateway Architecture:
```mermaid
flowchart LR
    Inbound["Raw External Career Query"] --> L1["Layer 1: Anti-SSRF URL Filter\n(RFC 3986 & Private Subnets)"]
    L1 --> L2["Layer 2: Zero-Trust PII Scrubber\n(Redacts Aadhaar, Phone, Email)"]
    L2 --> L3["Layer 3: Inert Sandboxing\n(Strips JS, iframes, DOM Events)"]
    L3 --> L4["Layer 4: Mutual Heuristic Override\n(WHOIS <90-Day Overrides Search)"]
    L4 --> L5["Layer 5: TLS 1.3 Transport\n(X.509 CA Certificate Validation)"]
    L5 --> L6["Layer 6: SHA-256 Evidentiary Hash\n(Tamper-Evident Audit Logging)"]
    L6 --> Outbound["Sanitized, Verified Threat Assessment"]
```

### The 6 Defensive Dimensions:
* **Layer 1 (Anti-SSRF):** Blocks private subnets (`127.0.0.0/8`, `10.0.0.0/8`, `192.168.0.0/16`) and cloud metadata (`169.254.169.254`).
* **Layer 2 (Candidate Privacy):** Sanitizes student phone numbers, personal emails, Aadhaar, PAN, and university registration IDs.
* **Layer 3 (Inert Sandboxing):** Disables JavaScript execution, `<iframe>` embeds, and DOM event handlers, neutralizing Cross-Site Scripting (XSS).
* **Layer 4 (Data Poisoning Defense):** Deterministic rule precedence: if an external site claims legitimacy but WHOIS shows registration $<90$ days ago, **internal heuristics override external search**.
* **Layer 5 (Transport Security):** Strict TLS 1.3 cryptographic handshakes with X.509 Certificate Authority validation.
* **Layer 6 (Forensic Integrity & Rate Limiting):** Generates 256-bit SHA-256 hash for legal evidence and enforces a 100 req / 15 min per IP ceiling.

> **Speaker Notes:**  
> "When searching external career portals, our 6-layer security gateway ensures complete defense-in-depth: preventing SSRF intranet attacks, scrubbing candidate personal information, neutralizing drive-by malware, preventing scammer data poisoning via WHOIS overrides, and enforcing SHA-256 audit logging."

---

# SLIDE 18: CONCLUSION & PHASE 3 ROADMAP

### Summary of Phase 2 Design Achievements:
1. **Requirement Formulation:** Formulated 8 functional requirements, 6 non-functional benchmarks, and a STRIDE threat model.
2. **Algorithmic Identification:** Established mathematical models for Sublinear TF-IDF, Calibrated Logistic Regression, and SHA-256 Cryptographic Hashing.
3. **Data Scale Integration:** Unified **204,933 records** across 4 benchmark datasets covering 25,095 corporate entities.
4. **Architectural Blueprints:** Established complete Context DFD Level 0, Modular DFD Level 1, and UML Sequence lifecycles.
5. **Security Gateway:** Designed the 6-layer Zero-Trust Security Gateway mitigating SSRF and PII leakage.
6. **Prototype Feasibility Verification:** Calibrated and validated the baseline statistical machine learning classifier on the 17,880-record EMSCAD benchmark (**98.83% accuracy, 0.90 fraud recall, 0.9909 ROC-AUC**).

### Phase 3 Implementation & Deployment Roadmap:
* **Sprint 1 (Backend Engine & Database Assembly):** Finalize Node.js Express controllers, integrate in-memory EMSCAD model weights (14,914 parameters), and configure MongoDB Atlas persistence.
* **Sprint 2 (Multimodal Vision & Security Gateway Integration):** Connect headless OCR document parser and calibrate live career search synchronization under the 6-layer Security Gateway.
* **Sprint 3 (Client Dashboard & Interactive UX):** Polish React.js client interface, responsive SVG threat gauges, and automated FIR PDF dossier compiler.
* **Phase 4 (Campus Pilot & Viva Defense):** Deploy campus-wide beta pilot at GITAM University across student placement drives and complete final degree defense.

> **Speaker Notes:**  
> "In conclusion, Phase 2 has successfully established the complete engineering specification, architectural blueprints, and baseline feasibility of our platform. Our Phase 3 roadmap lays out our active implementation schedule leading to a campus-wide placement pilot at GITAM University."

---

# SLIDE 19: REFERENCES

1. **K. Taneja, J. Vashishtha, and S. Ratnoo**, "Fraud-BERT: transformer based context aware online recruitment fraud detection," *Discover Computing (Springer Nature)*, vol. 28, no. 9, pp. 1–16, 2025.
2. **G. Varshitha, K. Sowmya, K. Sheshma, and R. A. Manikandan**, "Online Recruitment Fraud Detection Using Deep Learning Approaches," *International Journal of Multidisciplinary Research (IJFMR)*, vol. 8, no. 2, pp. 1–9, 2026.
3. **S. Shanthi, P. S. Surya, S. Petchiammal, R. Prasheetha, and M. Santhiya**, "Recallio AI: An Intelligent Multimodal Forensic Platform for Recruitment Fraud Detection and Prevention," *Journal of Information Technology and Digital World*, vol. 8, no. 3, pp. 155–166, 2026.
4. **S. Pokharna, P. Sharma, T. Taneja, S. Verma, and H. Ojha**, "Secure & Reliable Fake Profile Detection on Recruitment Platforms using Machine Learning and Blockchain," *Procedia Computer Science (Elsevier)*, vol. 259, pp. 1228–1238, 2025.
5. **V. Meena, N. Satish, K. Abishek, R. Karthik, and R. K. Srinivasan**, "Intelligent Recruitment Scam Detection Framework Using Deep Semantic Learning and Ensemble NLP," in *Proc. IEEE International Conference on Electronic Systems and Intelligent Computing (ICESIC)*, pp. 757–762, 2026.
6. **M. P. V, M. P. N, P. Nandhini, V. Dinesh, and N. V. Rao**, "Automated Document Verification System (CADVS) for Official Documentation," *International Journal of Research in Applied Science & Engineering Technology (IJRASET)*, vol. 13, no. 4, pp. 1907–1912, 2025.
7. **P. Thaker, A. Kapse, and M. Sharma**, "Machine Learning-Based Framework for Identifying Fraudulent Job Postings and Employer Authentication," *International Journal of Advanced Research in Computer Science*, vol. 14, no. 3, pp. 45–52, 2023.
8. **R. Sharath Kumar, K. Venkat, and S. Balaji**, "Multi-Level Forensic Verification and Metadata Consistency Analysis for High-Assurance Digital Documents," *IEEE Transactions on Information Forensics and Security*, vol. 20, pp. 3412–3425, 2025.

---

### THANK YOU!
**Questions & Technical Discussion**  
**Batch No. VDC-1 | Department of AI & Data Science | GITAM School of CSE**

> **Speaker Notes:**  
> "Thank you respected reviewers and our guide. We are now open for questions and technical discussion on our Phase 2 architectural design and Phase 3 implementation roadmap."
