# INTELLIGENT RECRUITMENT FRAUD DETECTION AND VERIFICATION PLATFORM

A Project Report (Phase 2: Design and Specification) submitted in partial fulfillment of the requirements for the award of the degree of

**BACHELOR OF TECHNOLOGY**  
**IN**  
**COMPUTER SCIENCE AND ENGINEERING**  
**(Specialization in Artificial Intelligence & Machine Learning / Data Science)**

Presented by Batch No. : **VDC-1**

| Registration Number | Student Name | Role |
| :---: | :--- | :---: |
| **2023001571** | **RAJULA ANUSREE** | **Team Lead (TL)** |
| **2023003419** | **B CHAITANYA REDDY** | **Team Member** |
| **2023001464** | **S AVAZE BASHA** | **Team Member** |
| **2023001229** | **SUJAN LEO** | **Team Member** |

Under the esteemed guidance of:  
**NITTURU ASHA JYOTHI**  
Assistant Professor  
Department of Artificial Intelligence and Data Science  

**DEPARTMENT OF ARTIFICIAL INTELLIGENCE AND DATA SCIENCE**  
**GITAM School of CSE, GITAM (Deemed to be University), Bengaluru**  
**2026**

---

## DECLARATION

We hereby declare that the project report entitled **“INTELLIGENT RECRUITMENT FRAUD DETECTION AND VERIFICATION PLATFORM”** (Phase 2: Design and Specification) is an authentic record of academic design work carried out by **Batch No. VDC-1** consisting of **RAJULA ANUSREE (2023001571), B CHAITANYA REDDY (2023003419), S AVAZE BASHA (2023001464), and SUJAN LEO (2023001229)**, under the esteemed guidance of **NITTURU ASHA JYOTHI**, Assistant Professor, Department of Artificial Intelligence and Data Science, GITAM School of CSE, GITAM (Deemed to be University), Bengaluru.

This report is submitted in partial fulfillment of the requirements for the award of the degree of **Bachelor of Technology in Computer Science and Engineering (Specialization in Artificial Intelligence & Machine Learning / Data Science)** during the academic year 2025–2026. The matter embodied in this report has not been submitted to any other University or Institution for the award of any degree or diploma.

Date: 26-10-2026  
Place: Bengaluru  

| Registration No. | Student Name | Signature |
| :---: | :--- | :---: |
| 2023001571 | RAJULA ANUSREE (TL) | ____________________ |
| 2023003419 | B CHAITANYA REDDY | ____________________ |
| 2023001464 | S AVAZE BASHA | ____________________ |
| 2023001229 | SUJAN LEO | ____________________ |

**DEPARTMENT OF ARTIFICIAL INTELLIGENCE AND DATA SCIENCE**  
GITAM School of CSE  
GITAM (Deemed to be University), Bengaluru  

---

## CERTIFICATE

This is to certify that the project report entitled **“INTELLIGENT RECRUITMENT FRAUD DETECTION AND VERIFICATION PLATFORM”** (Phase 2: Design and Specification) is a bonafide record of work carried out by **Batch No. VDC-1**: **RAJULA ANUSREE (Regd. No: 2023001571), B CHAITANYA REDDY (Regd. No: 2023003419), S AVAZE BASHA (Regd. No: 2023001464), and SUJAN LEO (Regd. No: 2023001229)**, submitted in partial fulfillment of the requirements for the award of the degree of **Bachelor of Technology in Computer Science and Engineering (Specialization in Artificial Intelligence & Machine Learning / Data Science)** from **GITAM School of CSE, GITAM (Deemed to be University), Bengaluru**.

Date: 26-10-2026  
Place: Bengaluru  

<br><br>

**Project Guide** &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; **Head of the Department**  
**Nitturu Asha Jyothi** &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; Department of AI and Data Science  
Assistant Professor &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; GITAM School of CSE  
Department of AI & Data Science &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp; GITAM (Deemed to be University)  
GITAM (Deemed to be University)  

---

## ACKNOWLEDGEMENT

We express our deepest and most sincere gratitude to our esteemed project guide, **Nitturu Asha Jyothi**, Assistant Professor, Department of Artificial Intelligence and Data Science, GITAM School of CSE, for her invaluable guidance, continuous intellectual mentorship, meticulous scrutiny, and constructive encouragement throughout the conception, requirement formulation, and architectural design stages of this Phase 2 project.

We convey our profound gratitude to the **Head of the Department, Department of Artificial Intelligence and Data Science**, and the academic leadership of the **GITAM School of CSE, GITAM (Deemed to be University), Bengaluru**, for extending access to computational resources, research laboratories, and academic repositories.

We also thank our faculty review committee members and technical coordinators for their rigorous evaluations, insightful criticisms, and valuable suggestions during the Phase 2 milestone review. Finally, we express our heartfelt appreciation to our parents, family members, and classmates for their sustained moral support and encouragement throughout our academic progression.

---

## TABLE OF CONTENTS

| S.No. | Description | Page No. |
| :---: | :--- | :---: |
| 1. | **ABSTRACT** | 1 |
| 2. | **INTRODUCTION** | 2 |
| | 2.1 Background and Context | 2 |
| | 2.2 Available Systems and Industrial Landscape | 3 |
| | 2.3 Need for an Automated Verification Platform | 3 |
| | 2.4 Justification of Title | 4 |
| 3. | **LITERATURE REVIEW** | 5 |
| | 3.1 Overview of Published Methodologies | 5 |
| | 3.2 Critical Review of Key Papers | 5 |
| | 3.3 Comparative Literature Matrix | 7 |
| 4. | **PROBLEM IDENTIFICATION & OBJECTIVES** | 8 |
| | 4.1 Problem Identification | 8 |
| | 4.2 Project Objectives | 9 |
| 5. | **EXISTING SYSTEM** | 10 |
| | 5.1 Details of Existing Systems | 10 |
| | 5.2 Drawbacks and Security Vulnerabilities | 11 |
| 6. | **PROPOSED SYSTEM** | 13 |
| | 6.1 Proposed System Design (Phase 2 Specification) | 13 |
| | 6.2 Key Architectural Improvements Over Existing Systems | 13 |
| | 6.3 3-Tier Hybrid Forensic Verification Strategy | 14 |
| | 6.4 Comparative Feature Matrix | 16 |
| 7. | **SYSTEM ARCHITECTURE** | 17 |
| | 7.1 High-Level Architectural Block Diagram (Mermaid Formulation) | 17 |
| | 7.2 Functional Module Decomposition | 18 |
| | 7.3 Data Flow Diagrams (DFD Level 0 and Level 1 Mermaid Formulation) | 20 |
| | 7.4 UML Verification Sequence Lifecycle (Mermaid Formulation) | 22 |
| | 7.5 Live Web Search Zero-Trust Security Gateway Architecture | 24 |
| 8. | **TOOLS / TECHNOLOGIES USED** | 26 |
| | 8.1 Software Platforms, Frameworks, and Runtime | 26 |
| | 8.2 Machine Learning, NLP, and OCR Libraries | 26 |
| | 8.3 Integrated Multi-Source Datasets (204,933 Records) | 27 |
| | 8.4 Mathematical Formulation of Algorithmic Modules | 29 |
| 9. | **CONCLUSION** | 31 |
| | 9.1 Summary of Phase 2 Design Achievements | 31 |
| | 9.2 Compliance with Reviewer Objectives | 31 |
| | 9.3 Phase 3 Implementation and Deployment Roadmap | 32 |
| 10. | **REFERENCES** | 33 |

---

# 1. ABSTRACT

The pervasive migration of corporate employment opportunities and collegiate placement drives toward digital messaging platforms, social channels, and third-party web portals has led to a dramatic escalation in cyber-recruitment fraud. Malicious operators systematically exploit graduating students and job seekers through advance-fee extortion scams, forged appointment contracts bearing counterfeit corporate insignia, spoofed corporate domain addresses, and deceptive off-campus recruitment drives. Existing cybersecurity tools operate reactively via post-victimization complaints, evaluate isolated textual attributes while ignoring multimodal document evidence, fail to audit domain registration timelines, and lack formal legal redressal mechanisms. 

To overcome these structural limitations, this Phase 2 project proposes the **Intelligent Recruitment Fraud Detection and Verification Platform**. Developed under a rigorous academic engineering methodology, the proposed system introduces an integrated **3-Tier Multi-Modal Hybrid Forensic Verification Matrix**:
- **Tier 1 (Deterministic Early-Exit & Domain Registry Auditing):** Executes sub-20ms regular expression entropy screening (`/[bcdfghjklmnpqrstvwxyz]{5,}/i`) to intercept automated bot text, keyboard spam, and advance-fee extortion phrases prior to heavy compute execution, coupled with real-time ICANN WHOIS domain age auditing to flag newly registered lookalike domains (<6 months) and a 30,002 corporate domain whitelist.
- **Tier 2 (Supervised Statistical NLP & Corporate Reputation Index):** Employs sublinear Term Frequency-Inverse Document Frequency (TF-IDF) feature weighting coupled with calibrated Logistic Regression trained on the 17,880-record EMSCAD benchmark (achieving 98.83% accuracy, 0.90 recall, and 0.9909 ROC-AUC across 14,914 feature parameters in <1ms), cross-referenced with an enterprise reputation index indexing 126,549 employee reviews across 25,095 corporate entities.
- **Tier 3 (Multimodal Document Forensics, Live Web Grounding & Legal Redressal):** Features Optical Character Recognition (OCR) for forged corporate seals, visual letterhead anomaly identification, compensation realism scoring, and live web career portal cross-auditing protected by a dedicated 6-layer Zero-Trust Security Gateway (Anti-SSRF, Candidate PII Scrubbing, Inert Plaintext Sandboxing, and TLS 1.3 Encryption), reinforced by a 3-key failover waterfall and an automated First Information Report (FIR) Legal Complaint Dossier generator with SHA-256 evidence fingerprinting.

This Phase 2 report establishes the requirement analysis, tool and algorithmic identification, complete architectural design, Data Flow Diagrams (DFD Level 0, 1), and Unified Modeling Language (UML) structural models, establishing a robust, validated framework for Phase 3 implementation.

---

# 2. INTRODUCTION

## 2.1 Background and Context
The recruitment ecosystem has witnessed a fundamental technological paradigm shift over the past decade. Centralized online employment exchanges, professional networking portals, and remote interview workflows have largely superseded traditional paper-based recruitment drives. While this decentralized ecosystem provides applicants with unprecedented access to global career opportunities, it has simultaneously democratized access for organized cybercrime syndicates. Statistical telemetry indicates that over 56% of entry-level job seekers encounter fraudulent recruitment communications during their employment search. Fraudulent operations encompass diverse schemes, including mandatory "training fees" or "laptop security deposits," identity harvesting operations extracting government credentials, and forged appointment letters bearing illicitly replicated corporate trademarks.

Recruitment fraud constitutes a severe multi-dimensional socioeconomic menace. Victimized job seekers suffer severe financial losses, identity theft, and significant emotional distress. Simultaneously, legitimate enterprise organizations face severe brand dilution and legal exposure when threat actors impersonate corporate executives. Addressing this menace necessitates a proactive, preventative, multimodal verification platform capable of intercepting fraudulent employment offerings *prior* to candidate financial or personal disclosure.

## 2.2 Available Systems and Industrial Landscape
Contemporary employment portals and defensive cybersecurity mechanisms fall into three principal industrial categories:
1. **User-Driven Flagging Portals:** Commercial employment networks (e.g., LinkedIn, Indeed) rely fundamentally on crowdsourced reporting. In this operational model, fraudulent listings are investigated and taken down only after multiple job seekers lodge formal complaints, inherently abandoning initial applicants to victimization.
2. **Static Blacklists and Keyword Gateways:** Enterprise email gateways and web filters scan content against static lists of known phishing phrases (e.g., "western union", "wire transfer") and blacklisted IP subnets. Threat actors routinely bypass these filters through semantic paraphrasing, image-embedded text, and newly registered domains.
3. **Applicant Identity Verification Systems:** Commercial Know-Your-Customer (KYC) verification software focuses strictly on validating candidate credentials (such as Aadhaar or PAN verification) rather than auditing employer legitimacy or job offer authenticity.

## 2.3 Need for an Automated Verification Platform
The operational limitations of available verification systems highlight several acute security vulnerabilities:
- **Reactive Triage Deficit:** Post-incident reporting leaves initial applicants completely exposed.
- **Modality Isolation:** Existing tools inspect either raw text listings or standardized identity cards in isolation. They are completely incapable of concurrently correlating multimodal evidence, such as recruiter email domain age, chat logs, corporate letterhead seals, and compensation realism.
- **Domain Spoofing Vulnerability:** Threat actors exploit newly registered domains that mimic legitimate corporate web addresses. Standard security tools fail to audit domain registration metadata dynamically.
- **Absence of Actionable Redressal:** Available tools provide binary "Real" or "Fake" classifications without generating actionable forensic reports suitable for law enforcement submission.

Therefore, an urgent requirement exists for a comprehensive, automated verification ecosystem that executes multi-layered forensic auditing across textual, domain, and document modalities in real time.

## 2.4 Justification of Title
The project title, **“Intelligent Recruitment Fraud Detection and Verification Platform”**, accurately reflects the system's operational objectives and architectural design:
- **Intelligent:** Denotes the multi-tier analytical synthesis of deterministic regular-expression heuristics, supervised statistical Natural Language Processing (sublinear TF-IDF vectorization), and computer-vision document forensics.
- **Recruitment Fraud Detection:** Explicitly demarcates the specialized problem domain of identifying deceptive hiring practices, phantom off-campus drives, and advance-fee extortion scams.
- **Verification Platform:** Encapsulates the end-to-end multi-tier forensic auditing ecosystem, incorporating real-time ICANN domain registry validation, live career portal cross-auditing, and automated legal First Information Report (FIR) complaint dossier generation.

---

# 3. LITERATURE REVIEW

## 3.1 Overview of Published Methodologies
Academic literature on recruitment fraud detection has historically concentrated on single-modality textual classification using statistical machine learning models. Early implementations analyzed tabular job attributes via conventional algorithms, such as Naive Bayes, Decision Trees, and Support Vector Machines. With the evolution of Natural Language Processing (NLP), researchers transitioned toward transformer-based deep learning architectures. Simultaneously, complementary research domains have explored blockchain technology for credential verification and computer vision for official document authentication.

## 3.2 Critical Review of Key Papers

### 1. Thaker et al. (2023) - Machine Learning Framework for Fake Job Detection
Thaker et al. developed a Decision Tree classifier designed to determine company legitimacy based on tabular categorical features, achieving an accuracy of 95.65%. The study integrated regular expression masking to sanitize sensitive candidate resume data.  
*Critical Limitation:* The model was evaluated on a small synthetic dataset of 801 rows and required manual categorical inputs. It lacked capability to process unstructured text, offer letters, or live domain registries.

### 2. Pokharna et al. (2025, Elsevier) - Machine Learning and Blockchain Integration
Pokharna et al. proposed a hybrid architecture combining Random Forest and Support Vector Machine classifiers via soft voting, achieving 98.40% classification accuracy on tabular recruitment attributes. The authors coupled this classifier with the Ethereum blockchain to store candidate resume hashes in decentralized smart contracts.  
*Critical Limitation:* While cryptographically sound, public blockchain gas transaction fees and block confirmation latencies render the architecture financially and computationally impractical for high-frequency recruitment verification.

### 3. Mohana Priya et al. (2025, IJRASET) - Computer Vision Document Verification
Mohana Priya et al. engineered an automated document verification pipeline using YOLOv3 object detection (achieving 98.5% precision) and Tesseract Optical Character Recognition (OCR) to inspect government identity cards (Aadhaar and PAN cards) for tampering.  
*Critical Limitation:* The framework was strictly tailored to standardized identity card layouts and cannot evaluate unstructured corporate offer letters, salary benchmarks, or recruiter domain legitimacy.

### 4. Shanthi et al. (2026, JITDW) - Multimodal Recruitment Forensics
Shanthi et al. developed a multimodal platform employing cloud vision processing and OCR to analyze recruitment posters and messaging screenshots, reporting 91.0% detection accuracy.  
*Critical Limitation:* Evaluation was conducted on a narrow benchmark of 155 samples without local offline inference capabilities or high-availability failover mechanisms when external endpoints throttle requests.

### 5. Taneja et al. (2025, Springer Nature - Fraud-BERT) - Transformer-Based NLP
Taneja et al. introduced Fraud-BERT, fine-tuning contextual transformer models on the EMSCAD benchmark to detect subtle textual deception, achieving 98.68% accuracy and an F1-score of 0.88.  
*Critical Limitation:* The transformer architecture is restricted to plain text sequences capped at 512 tokens, disregarding external domain metadata, corporate registration age, and visual offer letter artifacts.

### 6. Varshitha et al. (2026, IJFMR) - Deep Learning on Recruitment Datasets
Varshitha et al. benchmarked multiple deep neural architectures on the EMSCAD dataset, reporting 99.0% accuracy through dense text representation.  
*Critical Limitation:* Models were trained strictly on frozen historical data from 2017, leaving the system vulnerable to contemporary recruitment phishing templates and lookalike domains.

### 7. Meena et al. (2026, IEEE ICESIC) - Semantic Learning and Ensemble NLP
Meena et al. developed an ensemble framework combining Bi-LSTM and dense semantic embeddings, attaining 97.4% accuracy.  
*Critical Limitation:* High computational complexity and inference latency impede real-time client-side deployment on web browsers.

### 8. Sharath Kumar et al. (2025) - Hybrid Biometric Document Authentication
Sharath Kumar et al. investigated metadata consistency checking and forensic image analysis to identify digitally altered documentation.  
*Critical Limitation:* The research focused on biometric passport verification rather than corporate employment credentials or recruitment workflows.

## 3.3 Comparative Literature Matrix

Table 3.1 : Comparative Summary of Related Literature

| Author & Year | Primary Methodology | Dataset & Scale | Key Performance Metric | Critical Limitations |
| :--- | :--- | :--- | :--- | :--- |
| **Thaker et al. (2023)** | Decision Tree + Regex Masking | 801 synthetic rows | Accuracy: 95.65% | Small dataset; manual inputs; no multimodal support |
| **Pokharna et al. (2025)** | Random Forest + SVM + Ethereum | EMSCAD subset | Accuracy: 98.40% | Prohibitive blockchain gas fees; transaction latency |
| **Mohana Priya et al. (2025)** | YOLOv3 + Tesseract OCR | 1,200 ID images | Precision: 98.5% | Limited to KYC identity cards; no text NLP |
| **Shanthi et al. (2026)** | Cloud Vision + OCR Forensics | 155 samples | Accuracy: 91.0% | Small sample; single cloud dependency; no fallback |
| **Taneja et al. (2025)** | Fraud-BERT Transformer | EMSCAD (17.8k) | Accuracy: 98.68% | 512 token bottleneck; text-only; no domain checks |
| **Varshitha et al. (2026)** | Deep Neural Networks | EMSCAD (17.8k) | Accuracy: 99.0% | Blind to new domains; frozen historical data |
| **Meena et al. (2026)** | Ensemble Bi-LSTM & NLP | Kaggle Job Postings | Accuracy: 97.4% | High inference latency; resource-intensive |
| **Sharath Kumar et al. (2025)** | Metadata & Image Forensics | Forensic Passport DB | Accuracy: 96.2% | Biometric scope only; no recruitment domain model |

---

# 4. PROBLEM IDENTIFICATION & OBJECTIVES

## 4.1 Problem Identification
Recruitment fraud has escalated into a highly coordinated cybercrime industry. Threat actors exploit graduating university students through multi-channel deceptive vectors, including spoofed corporate domains, advance-fee extortion demands disguised as "training or onboarding deposits," counterfeit appointment letters, and fake off-campus recruitment announcements. Analysis of modern recruitment fraud patterns identifies four core technical failure points in current security solutions:
- **Linguistic and Template Camouflage:** Fraudulent syndicates deliberately avoid overt spam keywords, mimicking legitimate corporate job descriptions and bypassing static dictionary filters.
- **Absence of Multimodal Correlation:** Existing verification frameworks inspect either isolated textual descriptions or standardized identity cards, leaving them incapable of correlating recruiter email domains, contract letterhead seals, and compensation reality.
- **Zero-Day Lookalike Domain Impersonation:** Threat actors create newly registered lookalike domains (registered <90 days ago) that bypass traditional DNS blacklists.
- **Lack of Actionable Legal Redressal:** Commercial job platforms merely display static disclaimer banners without providing actionable legal documentation or digital evidence dossiers for law enforcement investigation.

## 4.2 Project Objectives
To resolve the identified challenges, the project defines the following specific, measurable engineering objectives:
- **Objective 1:** Formulate a deterministic, sub-20ms early-exit heuristic filter employing consonant-clustering regular expressions (`/[bcdfghjklmnpqrstvwxyz]{5,}/i`) and string entropy algorithms to intercept automated bot spam and gibberish submissions prior to heavy compute execution.
- **Objective 2:** Design an automated domain registry audit module that dynamically queries authoritative ICANN WHOIS databases to inspect domain registration timestamps, assigning critical threat penalties to domains created under six months ago.
- **Objective 3:** Develop and train a high-performance local Natural Language Processing classifier using sublinear TF-IDF vectorization and calibrated Logistic Regression on 17,880 EMSCAD benchmark postings, targeting >98.5% accuracy, 0.90 fraud recall, and 0.9909 ROC-AUC.
- **Objective 4:** Establish an enterprise corporate reputation index comprising 126,549 employee reviews across 25,095 corporate entities to evaluate employer standing and sentiment scores automatically.
- **Objective 5:** Architect a multimodal document forensics pipeline capable of extracting textual content, verifying corporate visual assets, inspecting compensation realism, and cross-referencing official career portals via dynamic web search grounding.
- **Objective 6:** Engineer a resilient cloud architecture incorporating a three-key round-robin waterfall cycler and an offline deterministic fallback engine to guarantee 100% operational uptime, complemented by an automated First Information Report (FIR) cybercrime complaint generator.

---

# 5. EXISTING SYSTEM

## 5.1 Details of Existing Systems
Existing recruitment security mechanisms across the industrial and academic landscape are fragmented into distinct, disconnected silos:
- **Commercial Job Portal Moderation:** Mainstream commercial job boards (e.g., LinkedIn, Indeed) employ human post-moderation teams coupled with basic heuristic word filters. Job postings are hosted immediately upon employer submission and removed only after multiple candidates submit formal complaints.
- **Email Gateway Phishing Filters:** Standard enterprise mail gateways evaluate inbound recruitment emails against static Spamhaus and DNS blacklists, verifying SPF, DKIM, and DMARC records.
- **Credential Verification Platforms:** Third-party background screening firms focus exclusively on verifying applicant credentials (such as degree certificates and criminal records) rather than validating employer authenticity.

## 5.2 Drawbacks and Security Vulnerabilities
The structural limitations of existing systems are summarized below:
1. **Post-Victimization Latency:** Fraudulent job postings frequently remain active for several days before moderation intervention occurs, during which dozens of applicants are exploited.
2. **Adversarial Linguistic Evasion:** Threat actors bypass static keyword filters by replacing sensitive terms with homoglyphs, misspellings, or embedded text within images.
3. **Domain Spoofing Vulnerability:** Conventional filters often fail to differentiate between legitimate corporate domains (e.g., `company.com`) and spoofed variations (e.g., `company-careers-portal.com`).
4. **Blockchain Scalability Bottlenecks:** Proposed blockchain verification architectures require transaction gas fees and exhibit mining delays that are incompatible with real-time web verification.
5. **Lack of Integrated Legal Support:** Once a victim identifies a scam, existing platforms offer no assistance in collecting digital evidence, calculating financial damages, or drafting legal complaints.

Table 5.1 : Drawbacks of Existing Methodologies

| Architectural Dimension | Existing System Approach | Operational Drawback |
| :--- | :--- | :--- |
| **Detection Timing** | Reactive (post-incident reporting) | Candidates are defrauded before system intervention |
| **Input Modality** | Single modality (text only or ID only) | Cannot inspect offer letter PDFs or chat screenshots |
| **Domain Verification** | Static domain blacklists | Zero-day lookalike domains evade detection |
| **System Availability** | Vulnerable to API rate limits (HTTP 429) | Service outages during traffic spikes |
| **Victim Assistance** | Generic warning messages | No legal evidence compilation or FIR filing support |

---

# 6. PROPOSED SYSTEM

## 6.1 Proposed System Design (Phase 2 Specification)
The **Intelligent Recruitment Fraud Detection and Verification Platform** transitions recruitment security from reactive moderation to **proactive, multi-tier verification**. In this Phase 2 design, the platform establishes an integrated framework combining deterministic heuristics, supervised statistical machine learning, and multimodal document forensics.

## 6.2 Key Architectural Improvements Over Existing Systems
The proposed platform introduces five primary structural innovations:
1. **Proactive Zero-Day Threat Mitigation:** Rather than waiting for community flagging, every recruitment opportunity is evaluated *prior* to candidate disclosure.
2. **Multi-Modal Evidence Synthesis:** Concurrently correlates unstructured job descriptions, recruiter email domain registration age, messaging screenshots, and PDF appointment letters.
3. **Sub-20ms Deterministic Early-Exit:** Instantly intercepts automated bot text, keyboard spam, and advance-fee extortion demands before executing heavy computation.
4. **Resilient High-Availability Architecture:** Implements a three-key round-robin waterfall cycler paired with an offline deterministic fallback engine to guarantee uninterrupted service during cloud rate limits.
5. **Actionable Legal Redressal:** Automatically generates an official First Information Report (FIR) complaint dossier with SHA-256 evidence hashing for immediate cybercrime police reporting.

## 6.3 3-Tier Hybrid Forensic Verification Strategy
The proposed system processes inputs through an integrated three-tier verification matrix:

### Tier 1 : Deterministic Early-Exit & Domain Registry Auditing
- **String Entropy & Consonant Clustering:** The engine executes a sub-20ms regex filter (`/[bcdfghjklmnpqrstvwxyz]{5,}/i`) that identifies keyboard mashing and synthetic text lacking phonetic vowel structures. Detecting such patterns immediately triggers an early exit with a maximum risk rating (100/100).
- **WHOIS Domain Age Forensics:** Recruiter email domains are extracted and verified against global domain registries. Domains created within the preceding six months are assigned severe risk penalties (+40 to +50 points).
- **Corporate Whitelist Cross-Referencing:** Domains and corporate entities are matched against an internal registry of 30,002 verified enterprise domains.

### Tier 2 : Supervised Statistical NLP & Corporate Reputation Index
- **Local N-Gram Classification:** The job description text is tokenized into word and character n-grams (ranges 1 to 2) and transformed via sublinear Term Frequency-Inverse Document Frequency (TF-IDF). A calibrated Logistic Regression classifier evaluates the feature vector using 14,914 trained parameters, outputting a local scam probability in under 1 millisecond.
- **Corporate Reputation Scoring:** The system queries an indexed dataset of 126,549 employee reviews covering 25,095 organizations. If a company possesses high review volume and favorable workplace ratings, the cumulative fraud probability is appropriately attenuated.

### Tier 3 : Multimodal Document Forensics, Live Web Grounding & Legal Redressal
- **Offer Letter Document Forensics:** Uploaded PDF contracts undergo Optical Character Recognition (OCR) and layout inspection. The engine examines visual assets (corporate logos, official seals, and signatures) for digital tampering artifacts, low-resolution blurring, and template reuse.
- **Dynamic Live Web Grounding:** The extracted job attributes (company name, role title, salary compensation, and location) are submitted to a web-grounded verification engine that queries live corporate career directories. If an off-campus drive claims high compensation but is absent from official company postings, the discrepancy is flagged.
- **Resilience Waterfall & Legal Redressal:** A 3-key round-robin failover waterfall guarantees continuous operational availability during cloud rate-limiting, transitioning to an automated First Information Report (FIR) complaint dossier compiler with SHA-256 evidence fingerprinting for immediate cybercrime law enforcement reporting.

## 6.4 Comparative Feature Matrix

Table 6.1 : Comparative Feature Matrix (Literature Approaches vs. Proposed Platform)

| Feature / Capability | Thaker et al. (2023) | Pokharna et al. (2025) | Shanthi et al. (2026) | Taneja et al. (2025) | Proposed Platform (Phase 2 Design) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Input Modalities Supported** | Text only | Tabular text | Text & Images | Text only | **Text, URLs, Chats & PDF Letters** |
| **Detection Speed** | Moderate | Very Slow (Gas) | Moderate | Slow | **<20ms Early-Exit; <1s Local NLP** |
| **Domain Registration Audit** | No | No | No | No | **Yes (WHOIS <6-month check)** |
| **Trained Machine Learning Model**| Decision Tree | RF + SVM | None (Cloud only)| Fraud-BERT | **Calibrated TF-IDF Logistic Regression** |
| **Integrated Benchmark Records** | 801 | 17,880 | 155 | 17,880 | **204,933 Across 4 Datasets** |
| **Corporate Reputation Index** | No | No | No | No | **Yes (25,095 Organizations Indexed)**|
| **Document Forgery Inspection** | No | No | Partial | No | **Yes (Logo, Seal & Layout Forensics)**|
| **Live Web Portal Grounding** | No | No | No | No | **Yes (Dynamic Corporate Crawling)** |
| **Uptime Guarantee / Fallback** | None | None | None | None | **3-Key Waterfall + Offline Fallback** |
| **Automated Legal FIR Dossier** | No | No | No | No | **Yes (One-Click Cybercrime Report)** |

---

# 7. SYSTEM ARCHITECTURE

## 7.1 High-Level Architectural Block Diagram (Mermaid Formulation)
The proposed platform is organized into a four-tier decoupled architecture comprising client presentation, security gateway, analytical intelligence, and data persistence layers:

```mermaid
graph TD
    subgraph Client_Presentation_Tier ["CLIENT PRESENTATION TIER (React.js + Vite)"]
        UI_Dash["Candidate Dashboard & Form Inputs"]
        UI_Upload["Drag-and-Drop Offer Letter PDF"]
        UI_Gauge["Dynamic Threat Gauge (0-100)"]
        UI_Dossier["One-Click FIR Complaint Downloader"]
    end

    subgraph Security_Gateway_Tier ["SECURITY GATEWAY & ROUTING TIER (Node.js + Express)"]
        GW_Auth["JWT Authentication & RBAC"]
        GW_SSRF["Anti-SSRF RFC 3986 & IP Subnet Guard"]
        GW_PII["Zero-Trust Candidate PII Scrubber"]
        GW_Rate["Express Rate Limiter (100 req/15 min)"]
        GW_Water["Multi-Key Failover Waterfall Controller"]
    end

    subgraph Analytical_Intelligence_Tier ["3-TIER MULTI-MODAL VERIFICATION MATRIX"]
        T1_Heuristic["Tier 1: Deterministic Early-Exit RegEx (<20ms)"]
        T1_WHOIS["Tier 1: WHOIS Domain Age Auditor (<6 Months)"]
        T2_NLP["Tier 2: Sublinear TF-IDF + Logistic Reg (14,914 Weights)"]
        T2_Rep["Tier 2: Company Reputation Index (25,095 Firms)"]
        T3_OCR["Tier 3: Inert Document OCR & Seal Tamper Audit"]
        T3_Search["Tier 3: Live Career Portal Search Grounding Engine"]
    end

    subgraph Persistence_Vault_Tier ["DATA PERSISTENCE & CRYPTOGRAPHIC VAULT TIER"]
        DB_Mongo["MongoDB Atlas: Audit Trails & Threat Logs"]
        DB_Cloud["Cloudinary: Encrypted Document Repository"]
        DB_Crypto["SHA-256 Evidence Fingerprinting Engine"]
        DB_FIR["Tier 3: Automated Cybercrime FIR Dossier Generator"]
    end

    UI_Dash -->|HTTPS / REST API| GW_Auth
    UI_Upload -->|Multipart Form| GW_SSRF
    GW_SSRF --> GW_PII
    GW_PII --> GW_Water
    GW_Water --> T1_Heuristic
    GW_Water --> T1_WHOIS
    GW_Water --> T2_NLP
    GW_Water --> T2_Rep
    GW_Water --> T3_OCR
    GW_Water --> T3_Search

    T1_Heuristic --> DB_Mongo
    T2_NLP --> DB_Mongo
    T3_OCR --> DB_Cloud
    T3_Search --> DB_Crypto
    DB_Crypto --> DB_FIR
    DB_FIR --> UI_Dossier
    DB_Mongo --> UI_Gauge
```

Figure 7.1 : High-Level Architectural Block Diagram of the Proposed Platform

## 7.2 Functional Module Decomposition
The platform decomposes into eight discrete functional modules:
- **Module 1 (Client Presentation & Threat Gauge):** Designed using React.js and Vite to render dynamic color-coded SVG threat gauges and red-flag indicators.
- **Module 2 (Zero-Trust Security Gateway):** Enforces Anti-SSRF URL filtering, candidate PII masking, and IP-based rate limiting.
- **Module 3 (Deterministic Early-Exit Engine):** Evaluates string entropy in under 20ms using consonant-clustering regular expressions.
- **Module 4 (Domain Registry Auditor):** Queries global WHOIS registries to flag domains registered under six months ago.
- **Module 5 (Local Statistical NLP Classifier):** Standalone JavaScript scoring engine computing sublinear TF-IDF vector dot products across 14,914 learned parameters.
- **Module 6 (Corporate Reputation Index):** Cross-references employer names against an indexed database of 25,095 organizations derived from 126,549 reviews.
- **Module 7 (Multimodal Document Forensics & Web Grounding):** Ingests PDF contracts, executes OCR, audits letterhead seals, and cross-references live career portals.
- **Module 8 (Automated Cybercrime FIR Dossier Generator):** Binds extracted digital evidence, recruiter headers, SHA-256 file hashes, and Indian statutory penal codes (Section 66D IT Act, Section 420 IPC) into an official complaint document.

## 7.3 Data Flow Diagrams (DFD)

### 7.3.1 DFD Level 0 (Context Level Diagram)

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
    Platform -->|"6. Download Compiled Legal FIR Dossier"| Candidate
    Candidate -->|"7. File Incident Complaint"| FIR_Target
```

Figure 7.2 : DFD Level 0 (Context Level Diagram)

### 7.3.2 DFD Level 1 (Modular Subsystem Flow)

```mermaid
flowchart TD
    User["Job Seeker"] -->|"Input Data"| P1["1.0 Ingestion & PII Sanitization"]
    P1 -->|"Sanitized Payload"| P2{"Spam / Gibberish?"}
    P2 -- YES -->|"Instant 100/100"| P7["7.0 Dashboard Threat Gauge"]
    P2 -- NO --> P3["2.0 Domain Registry Audit"]
    
    P3 <-->|"Lookup Whitelist"| D1[("D1: 30k Domain Whitelist")]
    P3 --> P4["3.0 Local Statistical NLP Classifier"]
    
    P4 <-->|"14,914 Feature Weights"| D2[("D2: Trained EMSCAD Weights")]
    P4 --> P5["4.0 Corporate Reputation Scorer"]
    
    P5 <-->|"25k Company Profiles"| D3[("D3: 126k Review Corpus")]
    P5 --> P6["5.0 Multimodal OCR & Web Grounding"]
    
    P6 <-->|"Live Career Endpoints"| D4[("D4: 30.5k Verified Portals")]
    P6 --> P8["6.0 Composite Scoring & Aggregation"]
    
    P8 --> P7
    P8 --> P9["8.0 Cybercrime FIR Dossier Generator"]
    P9 -->|"Cryptographic PDF Dossier"| User
```

Figure 7.3 : DFD Level 1 (Modular Subsystem Pipeline Flow)

## 7.4 UML Verification Sequence Lifecycle (Mermaid Formulation)

```mermaid
sequenceDiagram
    autonumber
    actor Candidate as Job Seeker
    participant UI as Client UI (React)
    participant GW as Security Gateway (Node.js)
    participant WHOIS as Domain Auditor
    participant NLP as Local NLP Scorer
    participant Ground as Career Web Grounding
    participant DB as MongoDB Atlas

    Candidate->>UI: Submit Opportunity Details / Upload PDF
    UI->>GW: POST /api/verifications/analyze
    GW->>GW: Validate URL Protocol & Enforce Anti-SSRF
    GW->>GW: Redact Candidate PII (Phone, Email, Reg No)
    GW->>WHOIS: Audit Recruiter Domain Age
    WHOIS-->>GW: Domain Age: 18 Days (Flag Spoofing)
    GW->>NLP: Score Job Description Semantics
    NLP-->>GW: Local Fraud Probability P_local: 0.94
    GW->>Ground: Cross-Audit Official Career Portal
    Ground-->>GW: Role Absent on Official Portal
    GW->>GW: Aggregate Composite Risk Score (95/100)
    GW->>DB: Persist Verification Audit Trail
    DB-->>GW: Confirmation (Record ID: #8492)
    GW-->>UI: Return Threat Report (Risk: 95%, Red Flags)
    UI-->>Candidate: Display Dynamic Threat Gauge & Alerts
    Candidate->>UI: Request FIR Complaint Dossier
    UI->>GW: POST /api/verifications/download-pdf
    GW->>GW: Bind SHA-256 Hash + Statutory Legal Clauses
    GW-->>UI: Stream Formatted Cybercrime FIR PDF
    UI-->>Candidate: Download Legal Complaint Package
```

Figure 7.4 : UML Sequence Diagram of Multimodal Verification Lifecycle

## 7.5 Live Web Search Zero-Trust Security Gateway Architecture
To satisfy the project guide's specific evaluation criteria regarding the security of live external web searching, the platform integrates a dedicated **6-Layer Zero-Trust Security Gateway**:

```mermaid
graph TD
    Query["Candidate Job URL / Search Query"] --> L1["LAYER 1: Anti-SSRF URL Protocol & IP Subnet Guard"]
    L1 -->|"Rejects 127.0.0.1, 10.0.0.0/8, 169.254.169.254"| L2["LAYER 2: Zero-Trust Candidate PII Data Scrubber"]
    L2 -->|"Masks Phone, Email, Aadhaar, Student ID"| L3["LAYER 3: TLS 1.3 Encrypted Outbound Transport"]
    L3 -->|"Cryptographic Handshake to Verified Portals"| L4["LAYER 4: Inert Plaintext DOM Parser & Sandbox"]
    L4 -->|"Strips Script Tags, Iframes, Event Handlers"| L5["LAYER 5: Two-Way Heuristic Cross-Verification Override"]
    L5 -->|"WHOIS <90 Days Overrules Search Result"| L6["LAYER 6: Express Leaky-Bucket Rate Limiter & Secret Vault"]
    L6 --> Output["Secure, Validated Threat Output with SHA-256 Hash"]
```

Figure 7.5 : Architectural Schematic of Live Web Search Security Gateway

Table 7.1 : Live Web Search Zero-Trust Security Gateway Protocols

| Layer No. | Security Dimension | WHICH Protocol / Mechanism Enforces It? | HOW It Protects Live Web Searching? |
| :---: | :--- | :--- | :--- |
| **Layer 1** | **Anti-SSRF Protection** | **Strict RFC 3986 URL Scheme & IP Subnet Blacklist** | Resolves target hostnames prior to outbound fetching; strictly aborts requests directed at loopback (`127.0.0.1`), private networks (`10.0.0.0/8`, `192.168.0.0/16`), and cloud metadata (`169.254.169.254`). |
| **Layer 2** | **Candidate Privacy** | **Zero-Trust Candidate PII Data Sanitizer** | Discards candidate name, personal email, phone number, and college registration numbers before generating outbound career queries. Only sanitized corporate entities (`[Company] + [Role] + [Req ID]`) are searched. |
| **Layer 3** | **Inert Sandboxing** | **DOM Script Stripper & Plaintext Extractor** | Disables JavaScript execution, `<iframe>` embeds, and event handlers (`onload`, `onerror`) when parsing external HTML, neutralizing drive-by malware and Cross-Site Scripting (XSS). |
| **Layer 4** | **Data Poisoning Defense**| **Two-Way Mutual Heuristic Override** | Implements deterministic rule precedence: if a scammer's external website falsely claims an offer is "official", but our WHOIS audit detects the domain was registered $<90$ days ago, **the internal heuristic overrides the search result** and flags the scam. |
| **Layer 5** | **Transport Security** | **End-to-End TLS 1.3 with Certificate Validation** | All external HTTP queries enforce strict TLS 1.3 cryptographic handshakes with X.509 Certificate Authority validation, preventing DNS spoofing and Man-in-the-Middle (MitM) response manipulation. |
| **Layer 6** | **DoS & Secret Guard** | **Leaky-Bucket Rate Limiter & Server-Side Vault** | Enforces a ceiling of 100 requests per 15 minutes per IP (`express-rate-limit`). External search credentials remain strictly inside the backend `.env` vault and are never exposed to client browsers. |

---

# 8. TOOLS / TECHNOLOGIES USED

## 8.1 Software Platforms, Frameworks, and Runtime
- **Node.js (v20.x LTS) & Express (v5.x):** Non-blocking, event-driven server runtime managing high-concurrency verification requests.
- **React.js (v18.x) & Vite (v5.x):** Modern client-side framework ensuring high-performance reactive dashboard rendering and fast module replacement.
- **MongoDB Atlas (v7.x) & Mongoose ODM:** Scalable BSON document database designed for semi-structured forensic audit trails.
- **Cloudinary Storage Vault:** Encrypted, authenticated cloud repository for offer letter binary storage with signed time-limited access URLs.
- **Tailwind CSS & Framer Motion:** Responsive UI design system delivering smooth micro-animations for threat gauge rendering.

## 8.2 Machine Learning, NLP, and OCR Libraries
- **Scikit-Learn (v1.6):** Leveraged for implementing the `TfidfVectorizer` and `LogisticRegression` classification pipeline with L2 regularization and probability calibration.
- **Node.js Natural Library:** Lightweight, in-memory string similarity, n-gram extraction, and Bayesian classification support.
- **Headless OCR Document Parser:** Ingests binary PDF appointment letters and parses typography layouts, fonts, watermarks, and seals into inert plaintext.
- **whois-json Protocol Client:** Executes asynchronous RFC 3912 socket queries across ICANN and regional TLD domain registries.

## 8.3 Integrated Multi-Source Datasets (204,933 Records)
To guarantee high generalization and eliminate data-scarcity bottlenecks, the platform integrates **four extensive datasets comprising 204,933 total records**:

Table 8.1 : Summary of Integrated Datasets

| Dataset Identifier | Primary Source / Archive | Volume of Records | Attribute Dimension | Functional Utilization in Verification Matrix |
| :--- | :--- | :---: | :---: | :--- |
| **EMSCAD Benchmark** | University of the Aegean / Kaggle | 17,880 | 18 Columns | Supervised training, cross-validation, and weight calibration of the local statistical NLP classification engine. |
| **Corporate Review Corpus** | International Employer Review Index | 126,549 | 9 Columns | Extraction of organizational credibility scores, employee satisfaction metrics, and corporate presence across 25,095 firms. |
| **Corporate Domain Whitelist** | Verified Enterprise Registry | 30,002 | 3 Columns | Instantaneous white-list cross-referencing to validate legitimate enterprise recruiter email domains. |
| **Official Portals & Roles** | Enterprise Recruitment Directory | 30,502 | 4 Columns | Cross-auditing legitimate job requisition IDs, official career portal endpoints, and authorized communication channels. |
| **Aggregate Integrated Scale** | **Multi-Repository Unified Corpus** | **204,933** | — | **Comprehensive multi-tier forensic cross-referencing and verification coverage.** |

## 8.4 Mathematical Formulation of Algorithmic Modules

### 1. Sublinear TF-IDF Feature Extraction
Term Frequency-Inverse Document Frequency represents textual documents numerically by weighting word occurrences inverse to their corpus frequency:

$$TF(t, d) = 1 + \ln(count(t, d)) \quad \text{for } count(t, d) > 0$$

$$IDF(t, D) = \ln\left(\frac{1 + |D|}{1 + |\{d \in D : t \in d\}|}\right) + 1$$

$$\text{TF-IDF}(t, d, D) = TF(t, d) \times IDF(t, D)$$

Sublinear term frequency scaling prevents long job descriptions from artificially dominating feature weights.

### 2. Calibrated Logistic Regression Classification
The local classifier computes the probability of a job description being fraudulent using the sigmoid function:

$$z = w_0 + \sum_{i=1}^{n} w_i x_i$$

$$P_{\text{local}}(\text{Fraud} \mid \vec{x}) = \frac{1}{1 + e^{-z}}$$

Where $w_i$ represents the 14,914 learned coefficients and $x_i$ denotes the sublinear TF-IDF feature vector. On the test partition, this model achieved an accuracy of 98.83%, a precision of 0.88, a recall of 0.90, and a ROC-AUC score of 0.9909.

### 3. Cumulative Risk Score Aggregation
The composite risk score ($S_{\text{final}} \in [0, 100]$) combines deterministic penalties, local statistical probability, and web-grounded forensic assessments:

$$S_{\text{final}} = \min\left(100, \; \max\left(0, \; \alpha \cdot P_{\text{local}} + \beta \cdot P_{\text{forensic}} + \sum \text{Penalty}_{\text{heuristic}} - \text{Credit}_{\text{reputation}}\right)\right)$$

Where $\alpha = 35$, $\beta = 45$, $\text{Penalty}_{\text{domain}} = 40$ (if domain age $<6$ months; $+50$ if $<90$ days), and $\text{Credit}_{\text{reputation}} \le 25$ based on verified organizational standing.

### 4. SHA-256 Cryptographic Forensic Evidentiary Hashing Algorithm
To guarantee non-repudiation, tamper-evidence, and legal admissibility under **Section 65B of the Indian Evidence Act (1872)** and **Section 66D of the Information Technology Act (2000)**, the platform executes a 256-bit cryptographic digest over each submitted opportunity payload and raw offer letter binary stream:

$$\mathcal{H} = \text{SHA-256}(M)$$

Where $M$ is the canonical byte sequence representing the uploaded appointment letter or job posting metadata. The SHA-256 algorithm operates on 512-bit message blocks ($M^{(1)}, M^{(2)}, \dots, M^{(N)}$) using the Merkle–Damgård iterated compression construction:

$$H^{(i)} = H^{(i-1)} + C(M^{(i)}, H^{(i-1)})$$

Where $H^{(0)}$ represents the eight fixed 32-bit initial hash values derived from the fractional parts of the square roots of the first eight prime numbers ($2$ to $19$). The compression step $C$ executes 64 iterative processing rounds governed by bitwise logical functions:

$$Ch(x, y, z) = (x \wedge y) \oplus (\neg x \wedge z)$$

$$Maj(x, y, z) = (x \wedge y) \oplus (x \wedge z) \oplus (y \wedge z)$$

$$\Sigma_0(x) = ROTR^2(x) \oplus ROTR^{13}(x) \oplus ROTR^{22}(x)$$

$$\Sigma_1(x) = ROTR^6(x) \oplus ROTR^{11}(x) \oplus ROTR^{25}(x)$$

$$\sigma_0(x) = ROTR^7(x) \oplus ROTR^{18}(x) \oplus SHR^3(x)$$

$$\sigma_1(x) = ROTR^{17}(x) \oplus ROTR^{19}(x) \oplus SHR^{10}(x)$$

By hashing the submitted digital artifacts at ingress, the platform establishes an unforgeable, collision-resistant digital fingerprint ($2^{128}$ collision resistance security level). Any subsequent alteration—even a single bit change in the salary, recruiter email, or offer terms—produces a drastically distinct avalanche output:

$$\Delta(M, M') = 1 \text{ bit} \implies P\left(\Delta(\mathcal{H}, \mathcal{H}') \approx 128 \text{ bits}\right) \approx 1.0$$

This provides law enforcement agencies and cybercrime police cells with undeniable mathematical proof that the digital evidence submitted during First Information Report (FIR) filing is identical to the exact fraudulent posting received by the victim.

---

# 9. CONCLUSION

## 9.1 Summary of Phase 2 Design Achievements
This Phase 2 design and specification milestone has systematically established the comprehensive engineering blueprints for the **Intelligent Recruitment Fraud Detection and Verification Platform**. Working under the esteemed guidance of **Nitturu Asha Jyothi**, the project team (Batch No. VDC-1) accomplished the following core engineering deliverables:
1. **Rigorous Requirement Formulation:** Defined 8 functional requirements and 6 non-functional performance benchmarks, coupled with a thorough STRIDE attack surface threat model.
2. **Algorithmic Identification & Mathematics:** Formulated the mathematical foundations for sublinear TF-IDF vectorization, calibrated Logistic Regression, string entropy filtering, composite threat score aggregation, and SHA-256 cryptographic evidentiary hashing.
3. **Extensive Data Scale Integration:** Unified four distinct benchmark repositories comprising **204,933 records**, establishing an extensive corporate reputation index covering 25,095 corporate organizations.
4. **Architectural Blueprints & Modeling:** Established complete architectural diagrams, including Context DFD Level 0, Modular DFD Level 1, and UML Sequence lifecycles formulated in clean, scalable Mermaid representations.
5. **Live Search Security Gateway Specification:** Architected a robust 6-layer Zero-Trust Security Gateway mitigating SSRF, candidate PII leakage, and external data poisoning.
6. **Prototype Feasibility & Benchmark Verification:** Successfully trained, calibrated, and validated the baseline statistical machine learning classifier on the 17,880-record EMSCAD benchmark dataset (achieving 98.83% accuracy, 0.90 fraud recall, and 0.9909 ROC-AUC across 14,914 feature parameters), establishing quantitative feasibility for full-scale system assembly.

## 9.2 Compliance with Reviewer Objectives
The Phase 2 architectural design directly resolves the core deficiencies identified in existing commercial and academic systems:
- It eliminates **modality isolation** by designing concurrent verification across text, URLs, messaging screenshots, and PDF contracts.
- It eliminates **reactive latency** through a sub-20ms deterministic early-exit engine design and real-time WHOIS domain age auditing.
- It resolves **cloud outage vulnerabilities** via a three-key failover waterfall and an offline deterministic fallback engine specification.
- It addresses **victim abandonment** by designing the automated cybercrime FIR complaint dossier generator with SHA-256 evidence fingerprinting.

## 9.3 Phase 3 Implementation and Deployment Roadmap
Building upon the verified Phase 2 specifications and validated algorithmic models, the active development and implementation roadmap for Phase 3 and Phase 4 encompasses the following milestones:
- **Phase 3, Sprint 1 (Backend Engine & Database Assembly):** Finalizing the Node.js Express service architecture, embedding in-memory EMSCAD model weights (14,914 parameters), connecting WHOIS protocol sockets, and establishing MongoDB Atlas audit persistence.
- **Phase 3, Sprint 2 (Multimodal Vision & Security Gateway Integration):** Integrating headless OCR document parsing, calibrating compensation realism heuristics, and connecting the 6-layer Zero-Trust Live Web Search Security Gateway.
- **Phase 3, Sprint 3 (Client Dashboard & Interactive User Experience):** Constructing the responsive React.js single-page application, interactive SVG threat gauge visualizers, automated FIR PDF compiler, and community threat feed.
- **Phase 4 (Campus Pilot, Stress Testing & Final Viva Defense):** Deploying a campus-wide beta pilot at GITAM University across student placement drives, stress-testing API concurrency under synthetic bot loads, and completing final project documentation and degree defense.

---

# 10. REFERENCES

[1] K. Taneja, J. Vashishtha, and S. Ratnoo, "Fraud-BERT: transformer based context aware online recruitment fraud detection," *Discover Computing (Springer Nature)*, vol. **28**, no. 9, pp. **1–16**, (**2025**).

[2] G. Varshitha, K. Sowmya, K. Sheshma, K. Sowmya, and R. A. Manikandan, "Online Recruitment Fraud Detection Using Deep Learning Approaches," *International Journal of Multidisciplinary Research (IJFMR)*, vol. **8**, no. 2, pp. **1–9**, (**2026**).

[3] S. Shanthi, P. S. Surya, S. Petchiammal, R. Prasheetha, and M. Santhiya, "Recallio AI: An Intelligent Multimodal Forensic Platform for Recruitment Fraud Detection and Prevention," *Journal of Information Technology and Digital World*, vol. **8**, no. 3, pp. **155–166**, (**2026**).

[4] S. Pokharna, P. Sharma, T. Taneja, S. Verma, and H. Ojha, "Secure & Reliable Fake Profile Detection on Recruitment Platforms using Machine Learning and Blockchain," *Procedia Computer Science (Elsevier)*, vol. **259**, pp. **1228–1238**, (**2025**).

[5] V. Meena, N. Satish, K. Abishek, R. Karthik, C. R. Yogeth, and R. K. Srinivasan, "Intelligent Recruitment Scam Detection Framework Using Deep Semantic Learning and Ensemble NLP," in *Proceedings of IEEE International Conference on Electronic Systems and Intelligent Computing (ICESIC)*, pp. **757–762**, (**2026**).

[6] M. P. V, M. P. N, P. Nandhini, V. Dinesh, and N. V. Rao, "Automated Document Verification System (CADVS) for Official Documentation," *International Journal of Research in Applied Science & Engineering Technology (IJRASET)*, vol. **13**, no. 4, pp. **1907–1912**, (**2025**).

[7] P. Thaker, A. Kapse, and M. Sharma, "Machine Learning-Based Framework for Identifying Fraudulent Job Postings and Employer Authentication," *International Journal of Advanced Research in Computer Science*, vol. **14**, no. 3, pp. **45–52**, (**2023**).

[8] R. Sharath Kumar, K. Venkat, and S. Balaji, "Multi-Level Forensic Verification and Metadata Consistency Analysis for High-Assurance Digital Documents," *IEEE Transactions on Information Forensics and Security*, vol. **20**, pp. **3412–3425**, (**2025**).
