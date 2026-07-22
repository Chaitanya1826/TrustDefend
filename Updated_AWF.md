# TrustDefend: Comprehensive Architecture & Workflows (Updated)

## 1. High-Level System Architecture
This diagram outlines the complete technology stack, illustrating how the React frontend interfaces with the highly secure Express API gateway, routing data into the multi-layered TrustDefend Verification Engine.

```mermaid
graph TD
    %% Styling
    classDef frontend fill:#3b82f6,stroke:#1d4ed8,stroke-width:2px,color:#fff
    classDef backend fill:#10b981,stroke:#047857,stroke-width:2px,color:#fff
    classDef ai fill:#8b5cf6,stroke:#6d28d9,stroke-width:2px,color:#fff
    classDef database fill:#f59e0b,stroke:#b45309,stroke-width:2px,color:#fff
    classDef user fill:#64748b,stroke:#334155,stroke-width:2px,color:#fff

    subgraph ClientLayer ["Client Application Layer"]
        UI[React.js Frontend \n & Tailwind CSS]:::frontend
        JobSeeker((Job Seeker)):::user
        Admin((Super Admin)):::user
    end

    subgraph APIGateway ["API Gateway & Security"]
        Node[Node.js / Express Backend]:::backend
        Auth[JWT Stateful Auth & Google SSO]:::backend
    end

    subgraph CoreEngine ["3-Tier AI Verification Engine"]
        Tier1[Tier 1: Math & Spam Heuristics Early-Exit]:::ai
        Tier2[Tier 2: Gemini 2.5 Flash / 1.5 Pro \n Deep NLP & Live Search Grounding]:::ai
        Tier3[Tier 3: Hybrid Deterministic Fallback]:::ai
        KeyCycler[High Availability 3-Key Waterfall Cycler]:::ai
    end

    subgraph DataLayer ["Cloud Persistence Layer"]
        MongoDB[(MongoDB Atlas NoSQL)]:::database
        Cloudinary[(Cloudinary Secure Blob Storage)]:::database
    end

    %% Workflows
    JobSeeker -->|Submits Job Data / PDF| UI
    Admin -->|Manages Dashboards| UI
    UI <-->|RESTful JSON API| Node
    
    Node --> Auth
    Auth --> Tier1
    
    Tier1 -->|If Spam Detected| Error[100/100 Penalty]
    Tier1 -->|If Valid Input| KeyCycler
    
    KeyCycler -->|Load Balances| Tier2
    KeyCycler -->|If Rate Limited| Tier3
    
    Tier2 --> Node
    Tier3 --> Node
    Error --> Node
    
    Node <--> MongoDB
    Node -->|Uploads PDF| Cloudinary
```

---

## 2. Core Engine Ingestion Methodology (The 11-Point Matrix)
The engine does not rely on a single point of failure; it simultaneously ingests 11 different parameters and processes them through a pipeline of Math and AI logic gates.

```mermaid
graph LR
    %% Styling
    classDef input fill:#1e293b,stroke:#475569,stroke-width:2px,color:#fff
    classDef math fill:#ef4444,stroke:#b91c1c,stroke-width:2px,color:#fff
    classDef ai fill:#8b5cf6,stroke:#6d28d9,stroke-width:2px,color:#fff
    classDef output fill:#10b981,stroke:#047857,stroke-width:2px,color:#fff

    subgraph Data_Ingestion ["1. Data Ingestion"]
        A[User Form Data \n & PDF Upload]:::input
    end

    subgraph Tier1 ["2. Deterministic Math Engine"]
        A --> B{Math Filter}:::math
        B -- "Keyboard Mashing" --> C[100/100 Early-Exit]:::math
        B -- "Invalid Domain" --> D[Domain Age Penalty]:::math
    end

    subgraph Tier2 ["3. Cloud AI NLP Engine"]
        B -- "Valid Data" --> E{Gemini AI Cluster}:::ai
        E --> F[Vision OCR Forgery Check]:::ai
        E --> G[Live Web Grounding Search]:::ai
        E --> H[Financial NLP Analysis]:::ai
    end

    subgraph Final_Output ["4. Risk Aggregation"]
        C --> Z
        D --> Z{Final Scoring Matrix}:::output
        F --> Z
        G --> Z
        H --> Z
        
        Z --> Y[Generate 0-100 Risk Score \n & Threat Report]:::output
    end
```

---

## 3. High Availability API Key Cycling Workflow (Tier 3)
To prevent the engine from collapsing when free-tier Google AI Studio limits are reached, the system implements an automated 3-Key Round-Robin Cycler and a Deterministic Fallback.

```mermaid
sequenceDiagram
    participant App as Backend Engine
    participant Cycler as 3-Key Cycler
    participant G1 as Gemini (Key 1)
    participant G2 as Gemini (Key 2)
    participant Fallback as Hybrid Deterministic Fallback
    participant DB as Audit & Error Log

    App->>Cycler: Init Verification Request
    Cycler->>G1: Request w/ GEMINI_API_KEY
    G1-->>Cycler: ERROR 429: Quota Exceeded
    Cycler->>DB: Log Traffic Jam (Key 1 Failed)
    
    Note over Cycler: Cycler shifts index to Next Key
    
    Cycler->>G2: Request w/ GEMINI_API_KEY_1
    G2-->>Cycler: SUCCESS: 200 OK + JSON Payload
    Cycler-->>App: Pass Verified Payload to Frontend
    
    Note over Cycler, Fallback: If all 3 keys fail simultaneously...
    Cycler->>Fallback: Trigger Offline Heuristics (Tier 3)
    Fallback-->>App: Return Mathematically Generated Report
```

---

## 4. Super Admin Threat Intelligence Workflow
This outlines the workflow for Super Admins when handling a global threat outbreak and monitoring system health.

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

## 5. Security Authentication & Role-Based Access (RBAC) Workflow
This diagram illustrates how TrustDefend handles stateless user authentication, Google SSO, and protects backend routes based on user privileges.

```mermaid
sequenceDiagram
    participant User as React Frontend
    participant Google as Google SSO API
    participant Node as Express Backend
    participant DB as MongoDB

    User->>Node: Standard Login (Email/Pass)
    User->>Google: Or Click 'Sign in with Google'
    Google-->>User: Returns Google Credential Token
    User->>Node: POST /api/auth/google
    
    Node->>Node: Verify Google Token / Check Bcrypt Hash
    Node->>DB: Fetch or Create User Document
    DB-->>Node: Return User Data + Role (user/admin/superadmin)
    
    Node->>Node: Sign JWT (JSON Web Token)
    Node-->>User: Return 200 OK + JWT
    
    Note over User, Node: All future requests must contain the JWT.
    
    User->>Node: GET /api/admin/dashboard (Header: Bearer JWT)
    Node->>Node: Auth Middleware Decodes JWT
    Node->>Node: RBAC Check (Is Role == 'superadmin'?)
    Node-->>User: 403 Forbidden (If Standard User)
    Node-->>User: 200 OK + Admin Data (If Super Admin)
```

---

## 6. Secure Document Persistence (PDF Upload) Architecture
This workflow explains how TrustDefend processes heavy and potentially malicious PDF offer letters without crashing the local server or exposing the system to viruses.

```mermaid
flowchart TD
    User([Job Seeker Uploads PDF]) --> Multer[Express Multer Middleware]
    
    subgraph Server_RAM ["Node.js RAM (Temporary)"]
        Multer -->|Stores File in Memory| Buffer[Memory Buffer]
        Buffer -->|Converts to Base64| Encoder[Base64 Stream]
    end
    
    subgraph Cloudinary_API ["Cloudinary Secure Blob Storage"]
        Encoder -->|API Upload Request| Cloud[Cloudinary Servers]
        Cloud -->|Returns Secure URL| DB[(MongoDB)]
    end
    
    Cloud -- "Send URL to UI" --> User
```

---

## 7. Community Knowledge-Sharing Workflow
This visualizes how users contribute to the public verification pool and how the platform scales public awareness.

```mermaid
graph LR
    User1((User 1)) -->|Verifies Job Offer| Engine[Verification Engine]
    Engine -->|Results: Likely Scam| Report[Threat Report Generated]
    
    Report -->|User Clicks "Make Public"| DB[(MongoDB Verifications)]
    
    DB -->|Filters `isPublic: true`| Feed[Public Community Feed]
    
    User2((User 2)) -->|Searches Company| Feed
    User3((User 3)) -->|Scrolls Feed| Feed
    
    Feed -->|Pagination (10 per page)| UI[React.js Frontend]
```

---

## 8. Architectural Justifications (Why We Chose This Approach)

### Why implement a Mathematical Early-Exit Spam Filter?
**The Problem:** Malicious users or bots submitting "keyboard mashing" (e.g., "sgvns") wastes expensive AI API tokens and can confuse the NLP model into returning a 0/100 score because it cannot find actual fraud keywords in the gibberish.
**Our Approach:** We built a deterministic Mathematical Heuristic Engine (regex `/[bcdfghjklmnpqrstvwxz]{6,}/i`) that runs *before* the AI. If it detects 6 consecutive consonants, it instantly triggers an Early-Exit bypass, skipping the cloud AI entirely and assigning a 100/100 score. This saves resources and ensures bulletproof accuracy against spam.

### Why Google Gemini 2.5 Flash over OpenAI GPT-4o?
**The Flaw in OpenAI:** OpenAI models do *not* have native Live Search functionality via standard API endpoints. Relying on OpenAI would require building a custom scraper, which is highly prone to breaking when companies update their sites, and significantly increases API costs and latency.
**Our Approach:** Gemini 2.5 Flash possesses native Google Search Grounding. It queries the live internet in real-time to execute the "Off-Campus Job Matching" rule, verifying if a role actually exists on an official corporate portal.

### Why implement a 3-Key API Waterfall Cycler?
**The Problem:** Google imposes strict free-tier quotas (e.g., 1,500 requests/day, 15 requests/minute). Hitting this quota caused the engine to crash back to a pure heuristic model, degrading the user experience.
**Our Approach:** By implementing a 3-Key Round-Robin array of fallback API keys, the backend dynamically cycles to a fresh token upon receiving a 429 Resource Exhausted error, achieving Enterprise-level uptime on a completely free tier. If all 3 keys crash, it seamlessly downgrades to the Hybrid Deterministic Fallback.

### Why enforce a hard "100/100" penalty for Off-Campus Roles not found online?
**The Problem:** Scammers often invent fake job titles (e.g., "Junior Digital Evaluator") that sound highly professional to bypass standard AI NLP checks. 
**Our Approach:** The system explicitly directs the AI: If an off-campus job is not actively listed on the company's official corporate page via live search, it is mathematically impossible to be a legitimate direct-hire opening. The AI is strictly forced to override any subjective analysis and assign an immediate 100/100 Risk Score.

### Why MongoDB (NoSQL) over PostgreSQL (SQL)?
**The Flaw in SQL:** Relational databases require strict, rigid schemas. AI outputs are inherently dynamic. Sometimes the AI returns 2 Red Flags, sometimes it returns 8. 
**Our Approach:** MongoDB stores data as flexible BSON documents. This allows our backend to seamlessly digest and store massive, highly nested JSON structures generated by the Verification Engine without breaking the database schema.
