# TradeHub System Architecture v2.0 (Deep Dive)

**Status:** Implementation Blueprint (Phase 1)
**Design Goal:** "Immutable Trust & Guaranteed Privacy"

---

## 1. High-Level Topology (The "Distributed Vault")

TradeHub is architected as a **Security-Hardened Modular Monolith** with an **Asynchronous Analysis Layer**. We isolate sensitive financial PII from the public-facing marketplace.

```mermaid
flowchart TB
    subgraph Public_Cloud [Public Cloud / Edge]
        LB[Load Balancer / Cloudflare] --> FE[Next.js Frontend / Vercel]
        FE --> API[FastAPI Gateway]
    end

    subgraph Trust_Core [Secure VPC / Private Subnet]
        API --> Auth[Clerk/Auth0 - Identity]
        API --> Logic[Core Transaction Logic]
        Logic --> DB[(PostgreSQL - RDS)]
        Logic --> Cache[(Redis - Session/State)]
    end

    subgraph Analysis_Grid [Worker Cluster]
        Logic --> Queue[RabbitMQ / Celery]
        Queue --> W_Extraction[AI Extraction Worker]
        Queue --> W_Verify[Compliance Worker]
        Queue --> W_Watermark[PDF Security Worker]
        
        W_Extraction --> AI[Claude 3.5 Sonnet / Doc AI]
        W_Verify --> External[GSTN / MCA / e-Sign]
    end

    subgraph Storage_Layer [Storage & Encryption]
        Logic --> S3_Public[S3 - Anonymized Teasers]
        Logic --> S3_Private[S3 - The Vault / KMS Encrypted]
    end
```

---

## 2. Component Deep-Dive

### 2.1 The "Vault" Storage Strategy (PII Isolation)
We utilize **Envelope Encryption** for all financial documents.
*   **Encrypted Storage:** Documents in S3 are encrypted with a unique Data Key (DEK). The DEK is encrypted using a Master Key (MK) managed by **AWS KMS**.
*   **Zero-Persistence on Server:** Files never touch the local disk of the API server.
    *   *Upload:* Frontend requests a **Pre-signed Post URL** from the API. The browser uploads directly to a "Quarantine" bucket.
    *   *Download:* API generates a **Timed Signed URL** (expires in 60s) for the buyer after verifying the NDA state.

### 2.2 The Identity & Governance Layer (RBAC + PBAC)
We combine **Role-Based** and **Policy-Based** Access Control.
*   **Role:** `Buyer`, `Seller`, `CA`, `Admin`.
*   **Policy:** `can_view_unmasked_data(buyer_id, listing_id)`.
    *   Logic: `IF exists(NDA where status=SIGNED AND buyer_id=X AND listing_id=Y) -> TRUE`.
*   **JWT Claims:** We inject the `verified_status` and `active_deals` list into the user's JWT to minimize database lookups for every request.

### 2.3 The AI Extraction & Human-in-the-Loop (HITL) Pipeline
1.  **Ingestion:** PDF/Image arrives in S3.
2.  **OCR/Parsing:** Text and Table structures extracted via **Google Document AI** (specialized for financial forms).
3.  **Entity Mapping:** An LLM (Claude) maps raw text to our **Standardized Financial Schema** (Revenue, EBITDA, Gross Margin).
4.  **Verification Gate:** 
    *   If Confidence Score > 0.92: Auto-fill fields in the "Deal Cockpit."
    *   If Confidence Score < 0.92: Flag for "Manual CA Review."
    *   **The Discrepancy Check:** System cross-references "Turnover" in P&L against "Aggregate Sales" in the 12-month GST Return. If mismatch > 5%, trigger a high-priority alert.

### 2.4 The External Integration Service (India Stack)
A unified adapter service handles the complexity of Indian government APIs:
*   **GSTN/MCA:** Via a provider like **Sandbox** or **Karza**.
*   **e-Sign:** **Digio** or **Leegality** webhook handlers.
*   **Circuit Breakers:** If the GSTN portal is down, the system moves the deal into a `DEFERRED_VERIFICATION` state instead of failing.

---

## 3. Data Integrity & Schema

### 3.1 Auditable Event Log (The "Black Box")
Every sensitive action is recorded in an immutable `audit_logs` table. This is the "Proof of Trust" for the CA.
*   `event_id`, `actor_id`, `action_type` (e.g., `VIEW_UNMASKED_REVENUE`), `resource_id`, `ip_address`, `user_agent`, `checksum`.

### 3.2 The State Machine (The Life of a Deal)
The `current_stage` in the `deals` table is updated via a strict service-layer function:
1.  `move_to_stage(deal_id, new_stage)`
2.  Verify prerequisites (e.g., Cannot move to `VDR_ACTIVE` if `NDA_SIGNED` is false).
3.  Log transition + Start SLA timer.

---

## 4. Scalability & Resilience

*   **Concurrency:** FastAPI’s async nature allows the system to handle high-volume buyer browsing while the background workers handle the heavy AI lifting.
*   **Database:** PostgreSQL with **Row-Level Security (RLS)** enabled to ensure no buyer can ever "accidentally" query another listing's private data.
*   **Monitoring:** **Sentry** for error tracking and **Prometheus/Grafana** for monitoring SLA latencies (how long does a CA take to review?).

---

## 5. Security Summary for CA Partner
*   **Data at Rest:** AES-256 Encryption (KMS).
*   **Data in Transit:** TLS 1.3.
*   **Access:** MFA Mandatory for all CA/Admin accounts.
*   **Traceability:** Watermarked downloads + IP-locked signed URLs.

**Next Action:** This architecture is now finalized. I've saved it as `tradehub/TradeHub_System_Architecture_v2.md`. 

**Do you want me to generate a "Sequence Diagram" for a specific complex flow (like the Aadhaar-NDA to Unmasking transition) to show the team exactly how the data moves?** 🧠📊🚀
