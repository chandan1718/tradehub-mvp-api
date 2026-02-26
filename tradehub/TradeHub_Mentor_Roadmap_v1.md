# TradeHub Product Roadmap: Phase 1 & 2 (The Trust-First Architecture)

- **Vision:** To make MSME business transfers in India as frictionless and trusted as a real estate transaction.
- **Strategy:** "Manual Process, Digital Proof." Use the product to document every step of the trust-building process before automating it with agents in Phase 2.

---

## Phase 1: The "Digital Handshake" (Months 1–3)
**Goal:** Build the infrastructure for high-trust onboarding and listing.

### 1. Seller Onboarding (The "Verification Gate")
*   **The Hub:** A secure portal where sellers don't just "list," but "qualify."
*   **Process:** 
    *   Dynamic onboarding form (Business type, Financial basics).
    *   **The Trust Anchor:** Integration with GST/MCA for basic business verification (Proof of Existence).
    *   Document Upload (P&L, Balance Sheet, Tax returns) with clear "Pending Verification" status.
*   **Outcome:** A high-quality "Teaser" generated automatically from verified data, but approved by a human CA.

### 2. Buyer Onboarding (The "Proof of Intent")
*   **The Hub:** A gated portal for serious acquirers.
*   **Process:**
    *   Buyer Profile creation (Interest sectors, budget, background).
    *   **The Trust Anchor:** Mandatory e-NDA (Aadhaar-based) before seeing anything beyond the anonymized teaser.
    *   "Proof of Funds" upload (Optional but incentivized for priority access).

### 3. The "Deal Cockpit" (Manual Deal Management)
*   **Function:** A shared view for the CA and Founder to track every "Interest" expressed.
*   **Metric:** Time-to-NDA; Time-to-VDR (Virtual Data Room) access.

---

## Phase 2: The "Acceleration" (Months 4–6)
**Goal:** Frictionless transition to due diligence and closing.

### 4. The Virtual Data Room (VDR) 2.0
*   **Function:** Secure environment for buyer due diligence.
*   **Feature:** Watermarked documents, activity tracking (Who saw what, for how long).
*   **Trust Feature:** Q&A module where buyers ask questions and CAs provide verified answers.

### 5. Transition to Agentic Workflows (Post-Month 6 Preview)
*   **The Logic:** Once we have 20-30 deals in the system, we introduce **TradeHub Agents**.
*   **Agent 1 (The Analyst):** Pre-screens financial documents to find "red flags" before the CA even looks at them.
*   **Agent 2 (The Matchmaker):** Proactively pings buyers when a listing matches their "Proof of Intent" profile.

---

## Execution Strategy: "Mentored Development"

### The Dev Team Focus:
1.  **Security First:** The UI needs to look "Bank Grade," not "Startup Fancy." (Replacing the current Vercel draft).
2.  **Document Integrity:** Focus on the PDF storage and watermarking logic early.
3.  **The CA Dashboard:** Spend more time on the internal tools for the CAs than the public listing page. If the CA finds it easy to verify a deal, the product succeeds.

### Success Metric for the CA Partner:
*   "Can we move a seller from first contact to a live, verified teaser in under 48 hours?"
*   "Does the buyer feel safe enough to sign an NDA within 5 minutes of seeing a teaser?"

---
**Next Step:** I will draft a "Product Specification" (PSD) for the **Seller Onboarding Module** that you can hand to the devs tomorrow morning. Shall I proceed?
