# TrustDefend: Academic Project Poster Content (GITAM Template)

This document contains the **exact text, diagrams, and formatting** ready to be pasted directly into your **GITAM A3 Portrait Project Poster Template**. 

---

## 📌 HEADER SECTION

### **Title of the Project:**
> **TrustDefend:** Intelligent Multimodal Recruitment Fraud Detection & Verification Platform

### **Presenter Names:**
> *[Your Name(s) & Registration Number(s)]*  
> *(e.g., Chaitanya & Team | Reg No: 122010XXXXXX)*

### **Guide Name:**
> *[Your Project Guide's Name & Designation]*  
> *(e.g., Dr. / Prof. [Guide Name], Department of Computer Science & Engineering)*

---

## 📌 LEFT COLUMN (4 Boxes)

### Box 1: Introduction
```text
The rapid expansion of online hiring platforms and digital communication channels has exposed job seekers—particularly fresh graduates—to an epidemic of recruitment fraud, including fake off-campus drives, forged employment contracts, and advance-fee extortion scams. According to recent cybersecurity reports, over 56% of young job seekers encounter employment scams, leading to severe financial loss and identity theft.

Traditional cybersecurity defenses and job boards operate under a passive, reactive paradigm, requiring victims to report scams only after they have been defrauded. Moreover, conventional keyword filters are easily evaded by modern cybercriminals who leverage Generative AI and spoofed web domains. 

TrustDefend addresses this crisis by introducing a proactive, multi-layered verification ecosystem that cross-references live corporate portals, checks domain registries, and applies computer vision forensics to verify employment legitimacy before candidates apply or disclose personal credentials.
```

---

### Box 2: Literature Review
```text
Existing literature addresses recruitment fraud primarily through isolated, single-modality classification:

• Thaker et al. (2023): Proposed a Decision Tree classifier (95.65% Acc) for company legitimacy and basic regex resume masking, but evaluated on a small synthetic dataset (801 rows) with manual binary inputs.
• Pokharna et al. (2025, Elsevier): Combined Random Forest and SVM via soft voting (98.40% Acc) with Ethereum smart contracts for credential hashing; however, public blockchain gas fees and latency limit real-time scalability.
• Mohana Priya et al. (2025, IJRASET): Implemented YOLOv3 object detection (98.5% precision) and Tesseract OCR for document forgery detection, but focused exclusively on citizen KYC cards (Aadhaar/PAN), omitting employment letters.
• Shanthi et al. (2026, JITDW - Recallio AI): Used Google Gemini and OCR for multimodal chat and poster forensics (91.0% Acc), but relied on a small test benchmark (155 samples) without failover protection.
• Varshitha et al. (2026) & Taneja et al. (2025): Deployed BERT and RoBERTa transformers (98.68% - 99.0% Acc) on the EMSCAD benchmark; however, models are text-only and cap sequence lengths at 512 tokens.
```

---

### Box 3: Research Gaps
```text
1. Reliance on Static Historical Benchmarks: Prior studies train strictly on frozen CSVs (e.g., EMSCAD 2017) or synthetic data, leaving them blind to newly registered spoofed domains and live web changes.
2. Single-Modality Blindness: Existing systems process either plain text or KYC cards, failing to simultaneously inspect chat screenshots, corporate letterheads, and offer letter PDFs.
3. Computational & Cost Barriers: Full blockchain deployments impose prohibitive gas costs, while heavy transformer ensembles suffer from inference latency without API rate-limit resilience.
4. Absence of Victim Recourse: Current solutions only output a passive "Fake" or "Real" label without providing active candidate protection or automated law enforcement reporting tools.
```

---

### Box 4: Project Objectives
```text
1. Proactive Multimodal Scam Detection: To design and implement a 3-Tier Hybrid Verification Matrix combining sub-20ms deterministic anti-spam heuristics, a 98.83% accurate local EMSCAD neural classifier, and live Google Search grounding against active corporate portals.
2. Forensic Document Authentication & Victim Redressal: To construct a computer vision offer letter verification pipeline that audits corporate letterheads for tampering, alongside a one-click automated Cybercrime FIR dossier generator for legal recourse.
```

---

## 📌 RIGHT COLUMN (3 Boxes)

### Box 5: Proposed Methodology

```text
TrustDefend deploys an end-to-end 3-Tiered Verification Matrix:

• Tier 1 (Deterministic Early-Exit & Domain Forensics): Evaluates raw inputs in <20ms using a consonant-clustering regex (/[bcdfghjklmnpqrstvwxyz]{5,}/i) to intercept bot spam. Concurrently queries global WHOIS registries to flag domains registered <6 months ago and cross-references our 30,000 corporate whitelist.
• Tier 1.5 (Local SOTA Neural Classification & Reputation): Processes job description text using our local N-Gram classifier trained on 17,880 EMSCAD postings (98.83% accuracy, 0.9909 ROC-AUC). Cross-references company profiles against our 25,095-organization employee review index.
• Tier 2 (Multimodal AI & Live Web Grounding): Forwards unverified off-campus postings to Google Gemini 2.5 Flash / 1.5 Pro to execute live Google Search grounding against active corporate portals. For PDFs, vision OCR inspects logos, seals, and compensation realism.
• Tier 3 (Fault-Tolerant Enterprise Failover): Implements a 3-Key Round-Robin Waterfall Cycler across redundant API clusters with an offline mathematical fallback engine, guaranteeing 100% uptime.
```

#### **Architecture Flow Diagram (for insertion in Methodology box):**
```
   [User Input: Text / URL / Offer Letter PDF]
                       │
                       ▼
 ┌───────────────────────────────────────────────┐
 │ TIER 1: Anti-Spam Heuristics & WHOIS Registry │ (<20ms Early-Exit)
 └─────────────────────┬─────────────────────────┘
                       ▼
 ┌───────────────────────────────────────────────┐
 │ TIER 1.5: EMSCAD Neural Scorer & Reviews Index│ (98.83% Local Acc)
 └─────────────────────┬─────────────────────────┘
                       ▼
 ┌───────────────────────────────────────────────┐
 │ TIER 2: Multimodal Gemini + Live Web Grounding│ (Live Portal Crawl)
 └─────────────────────┬─────────────────────────┘
                       ▼
 ┌───────────────────────────────────────────────┐
 │ TIER 3: 3-Key Waterfall Cycler & Safe Failover│ (100% Uptime Engine)
 └─────────────────────┬─────────────────────────┘
                       ▼
 [OUTPUT: Risk Gauge (0-100) | Red Flags | Auto Cybercrime FIR Report]
```

---

### Box 6: Tools / Technology / Algorithms

```text
• Machine Learning & AI:
  - Local Neural Model: Sublinear TF-IDF + Calibrated Logistic Regression N-Gram Classifier (14,914 feature weights, 98.83% accuracy, 0.90 fraud recall).
  - Cloud AI: Google Gemini 2.5 Flash & 1.5 Pro Multimodal Vision Models with Native Search Tool Grounding.
  - Heuristic Engine: Consonant-Clustering Anti-Spam Regex + Financial Extortion Lexicon.

• 4 Integrated Datasets (204,933 Total Records):
  - Dataset 1 (30,002 rows): Corporate Domain & Cities Whitelist.
  - Dataset 2 (30,502 rows): Official Career Portals & Standard Job Roles.
  - fake_job_postings.csv (17,880 rows): EMSCAD Kaggle Benchmark Dataset.
  - unlabelled_data_bert.xlsx (126,549 rows): 25,095 Company Reputation Index.

• Web Architecture & Cloud Services:
  - Frontend: React.js (Vite), Tailwind CSS, Framer Motion (Responsive Dashboard & Fraud Gauge).
  - Backend: Node.js, Express.js REST API, Python Microservice.
  - Storage & Security: MongoDB Atlas (BSON Document Store), Cloudinary (Secure PDF Storage), SHA-256 Digital Fingerprinting.
```

---

### Box 7: References (IEEE Format)

```text
[1] K. Taneja, J. Vashishtha, and S. Ratnoo, "Fraud-BERT: transformer based context aware online recruitment fraud detection," Discover Computing (Springer Nature), vol. 28, no. 9, pp. 1–16, Feb. 2025.
[2] G. Varshitha, K. Sowmya, K. Sheshma, K. Sowmya, and R. A. Manikandan, "Online Recruitment Fraud Detection Using Deep Learning Approaches," Int. J. Multidisciplinary Research (IJFMR), vol. 8, no. 2, pp. 1–9, Mar.–Apr. 2026.
[3] S. Shanthi, P. S. Surya, S. Petchiammal, R. Prasheetha, and M. Santhiya, "Recallio AI: An Intelligent Multimodal Forensic Platform for Recruitment Fraud Detection and Prevention," J. Information Technology and Digital World, vol. 8, no. 3, pp. 155–166, Sep. 2026.
[4] S. Pokharna, P. Sharma, T. Taneja, S. Verma, and H. Ojha, "Secure & Reliable Fake Profile Detection on Recruitment Platforms using Machine Learning and Blockchain," Procedia Computer Science (Elsevier), vol. 259, pp. 1228–1238, 2025.
[5] V. Meena, N. Satish, K. Abishek, R. Karthik, C. R. Yogeth, and R. K. Srinivasan, "Intelligent Recruitment Scam Detection Framework Using Deep Semantic Learning and Ensemble NLP," in Proc. IEEE Int. Conf. Electronic Systems and Intelligent Computing (ICESIC), 2026, pp. 757–762.
[6] M. P. V, M. P. N, P. Nandhini, V. Dinesh, and N. V. Rao, "Automated Document Verification System (CADVS) for Official Documentation," Int. J. Research Applied Science & Engineering Technology (IJRASET), vol. 13, no. 4, pp. 1907–1912, Apr. 2025.
```

---

## 📌 FOOTER SECTION
> **Department of Computer Science and Engineering | School of Technology, GITAM (Deemed to be University)**
