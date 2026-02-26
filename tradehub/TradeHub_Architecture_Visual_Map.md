# TradeHub System Architecture Visual Map

## 1. High-Level Flow Diagram (Mermaid)

```mermaid
graph TD
    subgraph Users [User Access Layer]
        Seller[Seller App]
        Buyer[Buyer App]
        CA[CA Dashboard]
    end

    subgraph Security [Security & Gateway]
        LB[Load Balancer]
        API[FastAPI Gateway]
        Auth[Identity/RBAC]
    end

    subgraph Core [The Trust Core]
        Logic[Business Logic]
        DB[(PostgreSQL - RLS)]
        KMS[AWS KMS - Vault Encryption]
    end

    subgraph Analysis [Analysis Grid]
        Queue[Job Queue]
        AI[AI Extraction Worker]
        Verify[Compliance Sync Worker]
    end

    subgraph External [External Anchors]
        eSign[Digio/Leegality e-NDA]
        Gov[GSTN/MCA APIs]
    end

    %% Connections
    Users --> API
    API --> Auth
    API --> Logic
    Logic --> DB
    Logic --> KMS
    Logic --> Queue
    Queue --> AI
    Queue --> Verify
    Verify --> eSign
    Verify --> Gov
```

## 2. Component Explanation

### A. The User Access Layer
*   **Seller:** Focused on the "Wizard" onboarding and "Masking" preview.
*   **Buyer:** Gated by the "NDA Wall." Sees "Blur-to-Unblur" data.
*   **CA:** The "Control Room" for auditing and verifying every deal.

### B. The Trust Core (The Vault)
*   **PostgreSQL with RLS:** Row-Level Security ensures a buyer can *never* query data from a listing they haven't signed an NDA for.
*   **AWS KMS:** Every document is locked with a unique key. It's like having a separate safe for every single file.

### C. The Analysis Grid (Asynchronous)
*   **Job Queue:** Ensures the app stays fast. Heavy work (AI parsing, Aadhaar checking) happens in the background.
*   **AI Extraction:** The "Forensic Analyst" that cross-checks P&L data against GST returns.

### D. External Anchors
*   **e-Sign:** The legal binding. Aadhaar-based OTP signature provides non-repudiation (they can't say they didn't sign it).
*   **Gov APIs:** Real-time data pull from GSTN and MCA to verify the business actually exists.

---

## 3. The "Unmasking" Sequence (How it looks to a Dev)

1.  **Buyer** clicks "Request Details."
2.  **API** checks for a signed NDA in the `ndas` table.
3.  **If NO:** Returns a `403 Forbidden` with the e-Sign redirect URL.
4.  **Buyer** signs NDA via Aadhaar.
5.  **Digio Webhook** hits our API -> NDA marked as `SIGNED`.
6.  **Buyer** refreshes page -> API checks `SIGNED` status -> **Unmasks** the data (returns the real entity names and precise location).
