# TrustDefend: Master Technical Architecture & Methodology Reference

This document serves as the definitive engineering blueprint for TrustDefend. It extracts and details the core logic, architectures, workflows, and technologies powering the platform, updated to reflect the latest Hybrid-Deterministic Fallback and Early-Exit Anti-Spam systems.

---

## 1. OUR METHODOLOGY (The 3-Tier Verification Engine)

Traditional cybersecurity relies on reactive moderation and text-based keyword blocking. TrustDefend abandons this for a **Proactive Verification Methodology**. 

These parameters are processed through a **3-Tiered Evaluation Matrix**:

### Tier 1: Deterministic Mathematics & Anti-Spam Heuristics
AI models can hallucinate. Math cannot. The engine first executes raw mathematical checks on the parameters before the AI is even engaged:
- **Keyboard Mashing / Spam Detection (Early-Exit):** The system uses a Mathematical Keyboard Mashing Detector (regex `/[bcdfghjklmnpqrstvwxyz]{5,}/i`) to scan for 5+ consecutive consonants without vowels, as well as explicit test phrases. If detected, it triggers an **Early-Exit Bypass**, instantly unplugs the AI to save API costs, and forces a 100/100 Critical Risk score.
- **Financial Rule:** It scans for known financial scam keywords (e.g., "refundable deposit", "processing fee").
- **Domain Age Verification:** Scammers frequently register spoofed domains just days before an attack. TrustDefend parses the recruiter's email parameter and pings global WHOIS databases. If the domain is under 6 months old, the algorithm flags it.

### Tier 2: Cloud AI NLP & Live Web Grounding (Anti-Hallucination)
The most advanced layer evaluates the "Drive Type", "Salary Realism", and "Company" parameters. 
- **The Mechanic:** TrustDefend routes the data to Google's massive LLM clusters (Gemini 2.5 Flash & 1.5 Pro). The AI performs deep Natural Language Processing (NLP) to detect bait-and-switch tactics and unrealistic salaries.
- **Live Internet Grounding:** The AI is forced to execute a physical Google Search. If a user submits a role for a Software Engineer at Google, the system scrapes the live Google Careers website. If that specific parameter set does not exist on the live internet at that exact moment, the AI flags it as highly suspicious.

### Tier 3: Hybrid Deterministic Fallback (100% Uptime Guarantee)
To guarantee enterprise-grade uptime, we engineered a deterministic safety net.
- **The Engine:** If the cloud APIs experience a global outage or hit strict Rate Limits (HTTP 429), the system intercepts the crash.
- **The Fallback:** It instantly engages the **Hybrid Deterministic Fallback**. The system bypasses the AI completely and calculates a definitive risk score using only the offline Tier 1 mathematical dataset and heuristics, guaranteeing the user always receives a verified report, even during a Google cloud outage.

---

## 2. SYSTEM ARCHITECTURES

### A. Core Client-Server Architecture
- **Stateless Decoupling:** The React.js frontend and Node.js backend are completely decoupled. 
- **Security:** Authentication is handled via stateless JSON Web Tokens (JWT) and Google OAuth 2.0 Single Sign-On (SSO).

### B. High Availability (3-Key API Waterfall Cycler)
- **The Problem:** Free-tier AI endpoints impose strict rate limits (15 Requests Per Minute). Heavy user traffic causes HTTP 429 "Resource Exhausted" crashes.
- **The Solution:** We custom-engineered a **3-Key Round-Robin Waterfall Cycler**. The backend loads an array of redundant API keys across different Google accounts. If Key 1 crashes or hits a limit, the server seamlessly shifts to Key 2, and then Key 3, seamlessly retrying the prompt across `gemini-2.5-flash` and `gemini-1.5-pro` clusters. This multiplies our bandwidth and guarantees enterprise-grade uptime on zero-cost infrastructure.

---

## 3. CORE SYSTEM WORKFLOWS

### Workflow 1: The TrustDefend Core Analysis Pipeline

```mermaid
graph TD
    A[User submits Job Details / PDF] --> B[Node.js Backend]
    B --> C{Tier 1: Math & Spam Heuristics}
    C -->|Keyboard Mashing Detected| D[Early-Exit: 100/100 Risk Score]
    D --> E[Return Report to User]
    
    C -->|Input is Valid| F{Tier 2: API Waterfall Cycler}
    F -->|Key 1 Fails| G[Hop to Key 2]
    G -->|Key 2 Fails| H[Hop to Key 3]
    H -->|All Keys Rate Limited| I[Engage Hybrid Deterministic Fallback]
    I --> E
    
    F -->|Success| J[Gemini 2.5 Flash / 1.5 Pro]
    J --> K[Deep NLP & Live Search Grounding]
    K --> L[Extract Official Contacts & Calculate Score]
    L --> E
```

### Workflow 2: Vision OCR & Document Forgery Detection

```mermaid
graph LR
    A[User Uploads Offer Letter PDF] --> B[Secure Upload to Cloudinary]
    B --> C[Retrieve Secure Blob URL]
    C --> D[Gemini Multimodal Vision API]
    D --> E[Extract Raw Text]
    D --> F[Visual Forgery Analysis]
    F -->|Low Quality Logos / No Watermarks| G[Apply Forgery Penalty]
    E --> H[Merge Text into NLP Pipeline]
```

---

## 4. THE TECHNOLOGY STACK

### Frontend (User Interface)
- **React.js:** Component-based UI library.
- **Vite:** Next-generation frontend tooling for instant Hot Module Replacement (HMR).
- **Tailwind CSS:** Utility-first CSS framework for rapid, highly responsive, mobile-first styling.
- **Framer Motion:** Dynamic UI micro-animations for a premium user experience.

### Backend (Server & API)
- **Node.js:** Asynchronous, event-driven JavaScript runtime.
- **Express.js:** Minimalist web framework for building robust RESTful APIs.
- **Mongoose:** Object Data Modeling (ODM) library for strict database schema enforcement.

### Artificial Intelligence & Machine Learning
- **Google Gemini 2.5 Flash & 1.5 Pro:** Multimodal LLM clusters utilized for Vision OCR, deep NLP, and native Live Google Search grounding.
- **Mathematical Heuristics:** Proprietary Node.js algorithms for Deterministic Spam Detection (regex-based consonant clustering) and WHOIS domain validation.

### Database & Cloud Services
- **MongoDB Atlas:** Distributed NoSQL cloud database. Selected specifically because BSON flawlessly handles deeply nested, unpredictable JSON outputs generated by AI without requiring rigid SQL tables.
- **Cloudinary:** Enterprise cloud-based media management service used for secure PDF blob storage.
- **Nodemailer:** SMTP agent utilized to dispatch secure 6-digit Time-Based One-Time Passwords (OTP) for bot-proof registration.
- **Google OAuth 2.0:** Secure Single Sign-On (SSO) integration.
