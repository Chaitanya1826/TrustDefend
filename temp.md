# UML DIAGRAMS FOR INTELLIGENT RECRUITMENT FRAUD DETECTION PLATFORM

This document contains the complete, copy-pasteable **Mermaid code** for the 3 UML diagrams requested for Review-2 (Design Strategy):
1. **Use Case Diagram** – Shows actors and their interactions with the system
2. **Activity Diagram** – Shows the end-to-end workflow of processes
3. **Class Diagram** – Shows classes, attributes, methods, and relationships

---

## 1. USE CASE DIAGRAM

### Mermaid Code:
```mermaid
flowchart LR
    %% Primary Human Actors (Left)
    Candidate["fa:fa-user Job Seeker / Candidate"]
    TPO["fa:fa-graduation-cap Placement Cell / TPO"]
    Admin["fa:fa-user-gear Security Administrator"]

    %% Secondary & External System Actors (Right)
    ICANN["fa:fa-server ICANN WHOIS Registry"]
    CyberPortal["fa:fa-building-shield National Cybercrime Portal"]

    %% System Boundary
    subgraph SystemBoundary ["INTELLIGENT RECRUITMENT FRAUD DETECTION PLATFORM"]
        direction TB

        %% Core Ingress & Verification Use Cases
        UC1(["UC-1: Submit Job Text / URL / Chat"])
        UC2(["UC-2: Upload Offer Letter PDF"])
        UC3(["UC-3: View Threat Score (0-100) and Red Flags"])
        UC4(["UC-4: Fast Entropy & Consonant Screening (under 20ms)"])
        UC5(["UC-5: Query ICANN WHOIS Domain Age"])
        UC6(["UC-6: Local ML Semantic Scoring (EMSCAD under 1ms)"])
        UC7(["UC-7: OCR Inspect Seals and Watermarks"])
        UC8(["UC-8: Query Corporate Reputation Index (25k Cos)"])
        UC9(["UC-9: Generate SHA-256 Evidentiary Hash"])
        UC10(["UC-10: Download Cybercrime FIR Dossier"])
        UC11(["UC-11: Verify On-Campus Placement Drives"])
        UC12(["UC-12: Manage Threat Blacklist Database"])
    end

    %% Actor Associations
    Candidate --- UC1
    Candidate --- UC2
    Candidate --- UC3
    Candidate --- UC10

    TPO --- UC11
    TPO --- UC3

    Admin --- UC12

    %% Mandatory Sub-Processes (<<include>>)
    UC1 -.->|"<<include>>"| UC4
    UC1 -.->|"<<include>>"| UC5
    UC1 -.->|"<<include>>"| UC6
    UC1 -.->|"<<include>>"| UC8
    UC3 -.->|"<<include>>"| UC9
    UC10 -.->|"<<include>>"| UC9

    %% Conditional Workflow (<<extend>>)
    UC2 -.->|"<<extend>>"| UC7

    %% External System Integrations
    UC5 --- ICANN
    UC10 -.->|Submit Formal Complaint| CyberPortal
```

---

## 2. ACTIVITY DIAGRAM

### Mermaid Code:
```mermaid
flowchart TD
    Start([● Start: Candidate Ingests Opportunity]) --> Ingest[Extract Text, Listing URL, Recruiter Email and PDF Contract]
    Ingest --> PII_Check[Security Gateway: Scrub Candidate PII and Validate Anti-SSRF URL]
    
    PII_Check --> Entropy_Decision{"Tier 1 Entropy Test:<br>Keyboard Mashing OR<br>Advance-Fee Detected?"}
    
    Entropy_Decision -- Yes --> EarlyExit[Set Risk Score = 100/100<br>Trigger Sub-20ms Early-Exit]
    EarlyExit --> SaveDB
    
    Entropy_Decision -- No --> ParallelTasks
    
    subgraph ConcurrentAnalysis ["Parallel Forensic Analysis Tasks"]
        ParallelTasks[Initiate Parallel Auditing] --> Task1[Task A: Query ICANN WHOIS Socket for Domain Age]
        ParallelTasks --> Task2[Task B: Local TF-IDF Vectorization and EMSCAD Inference]
        ParallelTasks --> Task3[Task C: Query 25,095 Company Reputation Corpus]
        
        Task1 --> JoinTasks[Aggregate Intermediate Penalties and Credits]
        Task2 --> JoinTasks
        Task3 --> JoinTasks
    end

    JoinTasks --> DocCheck{"Was a PDF Offer<br>Letter Uploaded?"}
    
    DocCheck -- Yes --> OCRProcess[Execute Headless OCR:<br>Inspect Letterhead Resolution and Counterfeit Seals]
    OCRProcess --> WebGround[Cross-Reference Requisition ID on Live Corporate Career Portal]
    DocCheck -- No --> WebGround
    
    WebGround --> OverrideCheck{"Security Override:<br>Does WHOIS under 90-day<br>contradict portal claim?"}
    
    OverrideCheck -- Yes --> ForcePenalty[Apply Heuristic HardFail Override:<br>Force Risk Score = 100/100]
    OverrideCheck -- No --> AggregateScore[Compute Composite Threat Score:<br>S = α·P_local + β·P_forensic + Penalties - Credits]
    
    ForcePenalty --> CryptoHash[Generate SHA-256 Cryptographic Document Digest]
    AggregateScore --> CryptoHash
    
    CryptoHash --> SaveDB[(Persist Tamper-Evident Record in MongoDB Atlas)]
    SaveDB --> RenderUI[Render Dynamic SVG Threat Gauge and Red Flag Warnings]
    
    RenderUI --> FIRDecision{"Does Risk Score > 70<br>High Risk or Scam?"}
    
    FIRDecision -- Yes --> GenFIR[Generate Legal Cybercrime FIR Dossier with SHA-256 Hash Seal]
    FIRDecision -- No --> SafeAdvise[Provide Standard Career Safety Recommendations]
    
    GenFIR --> End([● End: Verification Completed])
    SafeAdvise --> End
```

---

## 3. CLASS DIAGRAM

### Mermaid Code:
```mermaid
classDiagram
    direction TB

    class JobOpportunity {
        -String opportunityId
        -String roleTitle
        -String companyName
        -String recruiterEmail
        -String recruiterPhone
        -String salary
        -String jobDescription
        -Buffer offerLetterBinary
        +validateSchema() Boolean
        +getCanonicalPayload() String
        +extractEmailDomain() String
    }

    class SecurityGateway {
        -List blockedSubnets
        -List blockedProtocols
        +validateAntiSSRF(url: String) Boolean
        +scrubCandidatePII(text: String) String
        +sanitizeDOM(html: String) String
        +enforceHeuristicOverride(result: Object) Object
    }

    class HeuristicFilter {
        -String consonantRegexPattern
        -List advanceFeeKeywords
        +checkKeyboardEntropy(text: String) Boolean
        +detectAdvanceFeeScam(text: String) Boolean
        +executeEarlyExit(payload: JobOpportunity) Integer
    }

    class WHOISAuditor {
        -String registryHost
        -Integer portNumber
        -Integer thresholdDays
        +queryRFC3912Socket(domain: String) Date
        +calculateDomainAge(creationDate: Date) Integer
        +assignDomainPenalty(ageDays: Integer) Integer
    }

    class EMSCADClassifier {
        -Float[] modelWeights
        -Map vocabularyIndex
        -Float intercept
        +extractSublinearTfidf(text: String) Vector
        +predictFraudProbability(vec: Vector) Float
        +getTopScamTriggers(vec: Vector) List
    }

    class DocumentForensicsEngine {
        -Float minDpiThreshold
        -List suspiciousFontList
        +extractTextWithOCR(buffer: Buffer) String
        +inspectSealQuality(buffer: Buffer) Float
        +auditCompensationRealism(role: String, salary: String) Integer
    }

    class DocumentHasher {
        -String algorithm
        +generateSHA256(payload: Any) String
        +verifyChainOfCustody(raw: Buffer, hash: String) Boolean
    }

    class VerificationRecord {
        -String recordId
        -Integer riskScore
        -String verdict
        -List redFlags
        -String explanation
        -String documentHash
        -Date timestamp
        +persistToDatabase() Boolean
        +exportAuditLog() JSON
    }

    class FIRDossierGenerator {
        -String statutoryPenalCode
        -String incidentDate
        +compileIncidentChronology(rec: VerificationRecord) Document
        +attachSHA256EvidenceSeal(hash: String) Boolean
        +renderPrintablePDF() Stream
    }

    %% Object-Oriented Relationships
    JobOpportunity "1" --> "1" SecurityGateway : sanitized by
    SecurityGateway --> HeuristicFilter : delegates triage
    HeuristicFilter --> WHOISAuditor : triggers domain check
    SecurityGateway --> EMSCADClassifier : routes text to
    SecurityGateway --> DocumentForensicsEngine : sends binary PDF to
    VerificationRecord "1" *-- "1" DocumentHasher : cryptographically sealed by
    EMSCADClassifier ..> VerificationRecord : updates threat score
    WHOISAuditor ..> VerificationRecord : updates domain age penalty
    DocumentForensicsEngine ..> VerificationRecord : updates visual anomaly score
    VerificationRecord "1" <-- "1" FIRDossierGenerator : formats into legal report
```

