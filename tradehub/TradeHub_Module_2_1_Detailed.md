# TradeHub Module 2.1: Seller Onboarding Design & Specs

## 1. Frame-by-Frame UI Flow (The "Wizard" approach)

### Frame 1: The Gateway (Initial Interest)
*   **Headline:** "List Your Business with CA-Backed Trust."
*   **Input:** Work Email / Phone (OTP Verified).
*   **Visual:** Side panel showing "Steps to Live Teaser" (Identity -> Financials -> Teaser -> CA Approval).

### Frame 2: Identity & Existence (Auto-Pull)
*   **Input:** Enter Business PAN or GSTIN.
*   **System Action:** Real-time API call to MCA/GSTN.
*   **Display:** Auto-populated fields: "Legal Name," "Registration Date," "Entity Type" (Private Ltd, LLP, etc.).
*   **Validation:** User clicks "Confirm & Continue." (Builds trust: "They already know who I am").

### Frame 3: Financial Vault (The Upload)
*   **Headline:** "Secure Document Upload."
*   **Mechanism:** Three distinct "Drop Zones" for:
    1.  **Audited P&L/Balance Sheet** (Multi-year selection).
    2.  **GST Returns** (Last 12 months).
    3.  **Incorporation Certificate**.
*   **Visual:** "Encrypted" shield icon next to each upload. Progress bars showing "Scanning for PII" (Privacy-First).

### Frame 4: Teaser Preview (The Masking)
*   **System Action:** AI generates a draft "Investment Teaser" based on pulled data.
*   **UI Feature:** **The Masking Slider.** The user sees what the public sees. 
    *   *Real Data:* "ABC Pharma, Dehradun."
    *   *Masked Data:* "Leading Pharma Distributor in Northern India."
*   **Action:** Seller submits for "CA Review."

---

## 2. Technical System Architecture (Deep Dive)

### 2.1 The Document Ingestion Pipeline
To maintain the "Vault" promise, we don't just "save" files.
1.  **Upload:** Frontend gets a **Signed S3 URL** (Direct upload to AWS S3, bypassing our server for security).
2.  **Trigger:** S3 Bucket Event triggers a **Lambda Worker**.
3.  **Processing:** 
    *   **Virus Scan:** ClamAV scan.
    *   **Classification:** OpenAI/Claude classifies the doc (Is it a P&L? Is it a GST return?).
    *   **Normalization:** Extract Key Metrics (Revenue, EBITDA, Debt) into the `listing_financials` table with a confidence score.
4.  **Notification:** Ping the CA via the "Deal Cockpit" to approve the extraction.

### 2.2 The Identity Verification Layer
*   **Service:** A dedicated `VerificationService` adapter.
*   **Providers:** Integration with **Sandbox API** or **Karza** for GST/MCA/PAN verification.
*   **State Machine:** Listing moves from `DRAFT` -> `PENDING_IDENTITY` -> `PENDING_FINANCIALS` -> `CA_REVIEW` -> `LIVE`.

### 2.3 The "Masking" Engine (Privacy Logic)
*   **Logic:** We store two versions of the listing data.
    *   `Raw_Data` (Encrypted, only CA/Admin can see).
    *   `Teaser_Data` (Cleaned, public-facing).
*   **Access Control:** The system generates a `Teaser_ID` and a `Deal_ID`. The `Deal_ID` (with real names) is only mapped to a Buyer ID *after* the `NDA_Verified` flag is `TRUE`.

---

## 3. Data Schema: Seller Core

```sql
TABLE listings {
  id: uuid_v7 [primary key],
  seller_id: uuid,
  legal_name: string [encrypted], -- Only for CA
  display_name: string, -- "Leading Pharma Distributor"
  gstin: string [encrypted],
  valuation_ask: decimal,
  status: enum (draft, verifying, ca_review, live, under_nda, closed),
  ca_id: uuid [ref: > ca_users.id],
  created_at: timestamp
}

TABLE document_vault {
  id: uuid,
  listing_id: uuid [ref: > listings.id],
  file_type: enum (pnl, bs, gst, inc_cert),
  s3_key: string,
  is_verified: boolean,
  confidence_score: float,
  extracted_data: jsonb -- Revenue, EBITDA, etc.
}
```

---
**Next Move:** Shall I draft the **Frame-by-Frame UI Flow for Module 2.2 (Buyer Gating)**, including the Aadhaar-NDA logic?
