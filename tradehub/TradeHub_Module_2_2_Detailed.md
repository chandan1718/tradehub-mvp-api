# TradeHub Module 2.2: Buyer Gating & e-NDA Design & Specs

## 1. Frame-by-Frame UI Flow (The "Frictionless Gating")

### Frame 1: The Teaser Discovery
*   **Visual:** Clean, professional grid of cards. 
*   **Card Content:** Industry, Region (e.g., North India), Key Financials (Revenue/EBITDA bands), and the "CA-Verified" badge.
*   **Action:** Buyer clicks "Request Detailed Information."

### Frame 2: The Trust Barrier (Identity)
*   **Headline:** "Confidentiality Agreement Required."
*   **Input:** Link LinkedIn Profile / Upload Business Card.
*   **Secondary Input:** Acquisition Rationale (Short text box: "Why are you interested in this sector?").
*   **Logic:** Filter out non-strategic or unqualified buyers before they even reach the NDA.

### Frame 3: The e-NDA (The Aadhaar Hook)
*   **Headline:** "Digitally Sign NDA via Aadhaar."
*   **Visual:** Legal text on the left, "Sign with Aadhaar/OTP" button on the right.
*   **Mechanism:** User clicks button -> Redirect to e-Sign Provider (Digio/Leegality) -> Enter Aadhaar -> OTP -> **Signed.**
*   **System Action:** Generate a timestamped, watermarked PDF of the NDA and store it in `buyer_ndas`.

### Frame 4: The Unmasking (Access Granted)
*   **Visual:** The previously blurred Teaser unblurs.
*   **New Content:** Precise location, Brand details, and "Download Information Memorandum" button.
*   **System Action:** Notify Seller and CA: *"New Buyer Verified: [Name] has signed NDA for Listing #[ID]."*

---

## 2. Technical System Architecture (The Gating Logic)

### 2.1 The NDA & Access State Machine
We use a **Policy-Based Access Control (PBAC)** system.
1.  **Request:** Buyer requests access to `Listing_X`.
2.  **Challenge:** System checks `ndas` table for `(buyer_id, listing_id)` where `status = 'SIGNED'`.
3.  **e-Sign Webhook:**
    *   Once the Aadhaar sign is complete, the e-Sign provider hits our `/api/v1/webhooks/esign` endpoint.
    *   We verify the digital signature and update the NDA record to `SIGNED`.
4.  **Grant:** The `ListingService` now allows the `unmasked_data` to be returned in the API response for that specific `buyer_id`.

### 2.2 Document Watermarking (Security Traceability)
For the Information Memorandum (IM) or VDR files:
1.  **On-the-fly Rendering:** When a Buyer clicks "Download," a worker process takes the original PDF.
2.  **Overlay:** It injects a semi-transparent watermark: *"CONFIDENTIAL - PROPERTY OF TRADEHUB - ACCESSED BY [BUYER_NAME] ON [DATE] - IP: [IP_ADDRESS]."*
3.  **Log:** Record the download event in `audit_logs`.

---

## 3. Data Schema: Buyer & NDA

```sql
TABLE buyers {
  id: uuid_v7 [primary key],
  name: string,
  linkedin_url: string,
  buyer_type: enum (strategic, financial, individual),
  verified_status: boolean,
  proof_of_funds_url: string [optional]
}

TABLE ndas {
  id: uuid,
  buyer_id: uuid [ref: > buyers.id],
  listing_id: uuid [ref: > listings.id],
  signed_at: timestamp,
  document_url: string, -- Path to signed PDF
  provider_ref_id: string, -- Digio/Leegality ID
  status: enum (pending, signed, expired)
}
```

---
**Next Move:** Ready for the final piece of Phase 1? Shall I draft **Module 2.3: The Deal Cockpit (The CA’s Dashboard)**? This is where the CA manages the "SLA Tracking" and "Pipeline Triage."
