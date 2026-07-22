# TrustDefend (AWF) - Comprehensive Architecture & Workflows

## 1. High-Level System Architecture
This diagram outlines the complete technology stack, illustrating how the React frontend interfaces with the highly secure Express API gateway, routing data into the multi-layered TrustDefend Verification Engine.

```mermaid
graph TD
    subgraph ClientLayer ["Client Application Layer"]
        UI[React.js Frontend\nTailwind CSS GUI]
        JobSeeker((Job Seeker / Fresher))
        Admin((Admin))
        SuperAdmin((Super Admin))
    end

    subgraph APIGateway ["API Gateway & Security Layer"]
        Node[Node.js / Express Server]
        RateLimit[DDoS & Rate Limiting]
        XSS[XSS & NoSQL Injection Protection]
        Auth[JWT Stateful Authentication / RBAC]
    end

    subgraph CoreEngine ["Core AI Verification Engine"]
        Heuristic[Mathematical Heuristic Scoring Matrix]
        Spam[Early-Exit Anti-Spam Math Engine]
        NLP[Google Gemini 2.5 Flash & 1.5 Pro - Text Processing]
        Vision[Google Gemini Vision - Multimodal OCR]
        Whois[WHOIS Deterministic Domain API]
        Grounding[Google Search Grounding - Live Web Match]
        KeyCycler[Automated 3-Key API Cycler]
    end

    subgraph DataLayer ["Data Persistence Layer"]
        MongoDB[(MongoDB Atlas Cluster)]
        Cloudinary[(Cloudinary Secure Image Blob Storage)]
        BlacklistDB[(Global Threat Intelligence Database)]
        AuditDB[(Global Admin Audit Feed)]
    end

    JobSeeker -->|Inputs 11 Data Points| UI
    Admin -->|Resolves Tickets| UI
    SuperAdmin -->|Manages Blacklist & Broadcasts| UI
    UI <-->|RESTful JSON API| Node
    
    Node --> RateLimit
    RateLimit --> XSS
    XSS --> Auth
    Auth --> Spam
    Spam -->|Gibberish Detected| MongoDB
    Spam -->|Valid Input| Heuristic
    
    Heuristic --> Whois
    Heuristic <--> BlacklistDB
    Heuristic --> KeyCycler
    KeyCycler --> NLP
    NLP <--> Grounding
    NLP --> Vision
    
    Node <--> MongoDB
    Node <--> Cloudinary
    Auth --> AuditDB
```

## 2. Core Engine 11-Point Ingestion Methodology
Unlike simple keyword blockers, the Core Verification Engine acts as a massive data-ingestion matrix.

```mermaid
flowchart TD
    Start([TrustDefend AI Matrix Ingestion]) --> Splitter{Data Splitter}

    subgraph UserInputs ["User Inputs (11 Parameters)"]
        I1[1. Company Name]
        I2[2. Drive Type On/Off Campus]
        I3[3. Role Title]
        I4[4. Job Location]
        I5[5. Salary]
        I6[6. Platform]
        I7[7. Apply Method]
        I8[8. Listing URL]
        I9[9. Recruiter Email]
        I10[10. Job Description]
        I11[11. Evidence PDF/Image]
    end

    Splitter --> I1 & I2 & I3 & I4 & I5 & I6 & I7 & I8 & I9 & I10 & I11

    subgraph Deterministic ["Deterministic Heuristic Modules (Math Rules)"]
        I10 --> M0[Keyboard Mashing Detector]
        M0 -- "5+ Consonants (e.g., 'sgvns')" --> SpamExit[100/100 Early-Exit Bypass]
    
        I1 --> M1[Community Threat DB Search]
        I9 --> M1
        
        I8 --> M2[WHOIS Domain Age API]
        I9 --> M2
        M2 -- "Domain < 90 Days Old" --> R1[+50 Risk Penalty]
        
        I6 --> M3[3rd-Party Agency Detector]
        I7 --> M3
        M3 -- "WhatsApp/Telegram" --> R2[+30 Risk Penalty]
    end

    subgraph ContextAware ["Context-Aware NLP Modules (AI Rules)"]
        I11 --> V1[Vision AI OCR Scanner]
        V1 -- "Low-Res/Forged Logos" --> R3[Severe Forgery Penalty]
        
        I2 --> B1{Drive Context Branching}
        B1 -- "Off-Campus" --> LiveSearch[Live Corporate Web Search]
        B1 -- "On-Campus" --> TPO[Skip Search, Enforce TPO Approval Check]
        
        LiveSearch --> I3 & I4 & I5
        
        LiveSearch -- "Role Not Found on Official Site" --> HardFail[100/100 Immediate Penalty]
        
        I3 --> S1[Salary Reality Checker]
        I5 --> S1
        S1 -- "Too Good To Be True" --> R4[Bait-and-Switch Penalty]

        I4 --> C1[Official Contact Resolver]
        C1 -- "Remote/Anywhere" --> HQ[Pull Global HQ Data]
        C1 -- "Specific City" --> Regional[Pull Regional Office Data]

        I10 --> NLP1[Financial Fraud Linguistic Analysis]
    end

    R1 & R2 & R3 & R4 --> Matrix[Baseline Mathematical Score]
    LiveSearch & TPO & HQ & Regional & NLP1 & HardFail --> AI_Context[AI Contextual Analysis]

    Matrix --> Final[Final Engine Aggregator]
    AI_Context --> Final

    Final --> Output{JSON Report}
    SpamExit --> Output
    Output --> O1[Risk Score 0-100]
    Output --> O2[Verdict Category]
    Output --> O3[Compiled Red Flags]
    Output --> O4[Official Corporate Contacts]
```

## 3. High Availability API Key Cycling Workflow
To prevent the engine from collapsing when free-tier Google AI Studio limits are reached, the system implements an automated 3-Key Round-Robin Cycler.

```mermaid
sequenceDiagram
    participant App as Backend Engine
    participant Cycler as 3-Key Cycler
    participant G1 as Gemini (Key 1)
    participant G2 as Gemini (Key 2)
    participant G3 as Gemini (Key 3)
    participant DB as Audit & Error Log

    App->>Cycler: Init Verification Request
    Cycler->>G1: Request w/ GEMINI_API_KEY
    G1-->>Cycler: ERROR 429: Quota Exceeded
    Cycler->>DB: Log Traffic Jam (Key 1 Failed)
    
    Note over Cycler: Cycler shifts index to Next Key
    
    Cycler->>G2: Request w/ GEMINI_API_KEY_1
    G2-->>Cycler: SUCCESS: 200 OK + JSON Payload
    Cycler-->>App: Pass Verified Payload to Frontend
    
    Note over Cycler, G3: If all keys fail, system shifts to Hybrid Deterministic Fallback safely.
```

## 4. Super Admin Threat Intelligence & Audit Workflow
This diagram explicitly outlines the god-tier workflow for Super Admins when handling a global threat outbreak and monitoring system health.

```mermaid
flowchart LR
    A[Super Admin Dashboard] --> B{Action Type}
    
    B -- "Manage Global Blacklist" --> C[Add Fraudulent Domain/Email]
    C --> DB[(Global Blacklist Database)]
    DB --> Engine[Core AI Engine]
    Engine --> Shield((Automatically Protects\nAll Future Users))
    
    B -- "Emergency Alert Broadcast" --> E[Create Targeted Broadcast]
    E --> F{Target Audience Selection}
    F -- "All Users" --> Push1[Push Global UI Notification]
    F -- "High Risk Areas" --> Push2[Push Regional Warning]
    
    B -- "Global Audit Feed" --> Audit[View Paginated Security Logs]
    Audit --> AuditLogs[(Admin Activity Logs)]
    
    Push1 --> Users((Platform Users))
    Push2 --> Users
```

---

## 5. Architectural Justifications (Why We Chose This Approach)

### Why implement a Mathematical Early-Exit Spam Filter?
**The Problem:** Malicious users or bots submitting "keyboard mashing" (e.g., "sgvns") wastes expensive AI API tokens and can confuse the NLP model into returning a 0/100 score because it cannot find actual fraud keywords in the gibberish.
**Our Approach:** We built a deterministic Mathematical Heuristic Engine (regex `/[bcdfghjklmnpqrstvwxyz]{5,}/i`) that runs *before* the AI. If it detects 5 consecutive consonants (mathematically impossible in standard English), it instantly triggers an Early-Exit bypass, skipping the cloud AI entirely and assigning a 100/100 score. This saves resources and ensures bulletproof accuracy against spam.

### Why Google Gemini 2.5 Flash over OpenAI GPT-4o?
**The Flaw in OpenAI:** OpenAI models do *not* have native Live Search functionality via standard API endpoints. Relying on OpenAI would require building a custom scraper (using Puppeteer or SerpAPI), which is highly prone to breaking when companies update their sites, and significantly increases API costs and latency.
**Our Approach:** Gemini 2.5 Flash possesses native Google Search Grounding. It can query the live internet in real-time to execute the "Off-Campus Job Matching" rule, verifying if a role actually exists on an official corporate portal.

### Why implement a 3-Key API Waterfall Cycler?
**The Problem:** Google imposes strict free-tier quotas (e.g., 1,500 requests/day, 15 requests/minute). Hitting this quota caused the engine to crash back to a pure heuristic model, degrading the user experience.
**Our Approach:** By implementing a 3-Key Round-Robin array of fallback API keys in the `.env` file, the backend dynamically cycles to a fresh token upon receiving a 429 Resource Exhausted error, achieving Enterprise-level uptime on a completely free tier. If all 3 keys crash, it seamlessly downgrades to the Hybrid Deterministic Fallback.

### Why enforce a hard "100/100" penalty for Off-Campus Roles?
**The Problem:** Scammers often invent fake job titles (e.g., "Junior Digital Evaluator") that sound highly professional to bypass standard AI NLP checks. 
**Our Approach:** The system explicitly directs the AI: If an off-campus job is not actively listed on the company's official corporate page, it is mathematically impossible to be a legitimate direct-hire opening. The AI is forced to override any subjective analysis and assign an immediate 100/100 Risk Score.

### Why MongoDB (NoSQL) over PostgreSQL (SQL)?
**The Flaw in SQL:** Relational databases require strict, rigid schemas. AI outputs are inherently dynamic. Sometimes the AI returns 2 Red Flags, sometimes it returns 8. 
**Our Approach:** MongoDB (NoSQL) stores data as flexible BSON documents. This allows our backend to seamlessly digest and store massive, highly nested JSON structures generated by the Verification Engine without breaking the database schema.
