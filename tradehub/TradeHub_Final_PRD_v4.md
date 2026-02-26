# TradeHub PRD v4.0 (The "Trust Vault" Edition)

- **Focus:** Phase 1: High-Trust Seller & Buyer Onboarding (Months 1-3)
- **Stakeholders:** Founder (Product/Strategy), CA Partner (Operations/Verification), Dev Team (Execution)
- **Objective:** Replace the generic marketplace feel with a "Bank-Grade" deal-closing engine.

---

## 1. Product Vision
TradeHub is not a listing site; it is a **Transaction Environment**. The product must reflect the gravity and confidentiality of MSME M&A. Every interaction must reinforce **Trust** and **Frictionless Movement**.

---

## 2. Core Functional Modules (Phase 1)

### 2.1 The "Verified Seller" Onboarding (The Gate)
**Objective:** Capture clean data and financial proof to generate an anonymized "Investment Teaser."

*   **Step 1: Identity & Proof of Existence**
    *   Integration with **GSTN/MCA APIs** to auto-pull business name, age, and registered address.
    *   Mandatory upload of **PAN (Business)** and **Incorporation Certificate**.
*   **Step 2: Financial Snapshot (The "Vault" Upload)**
    *   Secure upload zone for: P&L (3 Years), Balance Sheet, and GST Returns (Last 12 months).
    *   *System Action:* Classify documents and flag "Ready for CA Review."
*   **Step 3: Teaser Generation (Anonymized)**
    *   The system generates a public "Teaser" that masks the business name and precise location (e.g., "Leading Pharma Distributor in Western UP").
    *   *CA Gate:* Teaser does not go live until the CA clicks **"Verified & Approved."**

### 2.2 The "Proof of Intent" Buyer Gating
**Objective:** Filter out "window shoppers" and ensure confidentiality.

*   **Step 1: Buyer Profile Verification**
    *   LinkedIn/Professional profile sync.
    *   Acquisition criteria: Sector interest, Budget range (INR), and Location preference.
*   **Step 2: Mandatory e-NDA (Aadhaar-Based)**
    *   A buyer cannot see "Listing Details" without signing a digitally binding NDA.
    *   *Tech:* Integration with an e-Sign provider (e.g., Digio/Leegality).
*   **Step 3: "Interested" Signal**
    *   Once NDA is signed, the buyer can "Express Interest," which pings the CA-Admin cockpit for review.

### 2.3 The "Deal Cockpit" (Internal Control)
**Objective:** Allow the CA/Founder to manage the deal pipeline without spreadsheets.

*   **Dashboard View:**
    *   Active Listings (Live vs. Pending Verification).
    *   Buyer Funnel: Registered -> NDA Signed -> Expressed Interest -> VDR Access.
*   **SLA Tracking:** Flag any seller/buyer stuck in "Pending" for >24 hours.

---

## 3. Design Principles (The "Look & Feel")

1.  **Bank-Grade Aesthetics:** Use a high-contrast, professional color palette (Dark Navy, Slate, White). No rounded "startup" buttons; use sharp, clean lines.
2.  **Privacy-First:** "Masking" is a core UI feature. Show blurred data previews that only unblur once an NDA is verified.
3.  **Progressive Disclosure:** Don't ask for 50 fields at once. Use a step-by-step "Wizard" for onboarding to keep the momentum.

---

## 4. Technical Requirements (MVP)

*   **Frontend:** Next.js (SSG for listings, Private Dashboard for deal rooms).
*   **Storage:** Encrypted S3 buckets with time-limited signed URLs for all financial documents.
*   **Security:** 
    *   Role-Based Access Control (RBAC): Seller, Buyer, CA, Admin.
    *   Audit Logs: Track every time a buyer views a document (IP, Timestamp, Duration).
*   **Integration Points:** 
    *   Aadhaar/e-Sign for NDAs.
    *   GST/MCA for Business verification.

---

## 5. Success Metrics for the 6-Month Mark

1.  **Onboarding Speed:** Seller intro to "Live Teaser" in < 48 hours.
2.  **Conversion:** >70% of qualified buyers sign the NDA within 1 hour of seeing a teaser.
3.  **Trust Score:** Zero unauthorized data leaks or unverified listings.

---
**Next Step for Dev Team:** Review the **Aadhaar-NDA Integration** and the **GST/MCA Auto-Pull** logic. These are the priority "Trust Features."
