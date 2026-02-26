# Master Design Prompt: TradeHub "Trust Vault" UI

**Context:**
You are a Lead Product Designer specializing in High-Trust FinTech and M&A platforms. You are designing "TradeHub," a CA-backed MSME acquisition marketplace. The aesthetic must be "Bank-Grade" (Dark Navy, Slate, Sharp Edges, White) to communicate security, confidentiality, and professional gravity.

**Objective:**
Generate a comprehensive, high-fidelity UI design and prototype for TradeHub Phase 1. The design must emphasize "Masking" as a core feature and "Progressive Disclosure" to prevent cognitive overload.

**Key Design Principles:**
1. **Bank-Grade Aesthetics:** No rounded "startup" buttons. Use sharp lines, high contrast, and a professional typography scale.
2. **Privacy-First (The Masking Engine):** Implement blurred data previews for listings that only "unmask" (unblur) once an NDA is signed and verified.
3. **The "Wizard" Flow:** Break complex onboarding into logical, step-by-step frames.

---

**REQUIRED MODULES TO DESIGN:**

### 1. The "Verified Seller" Wizard (Module 2.1)
- **Frame 1 (Gateway):** Work Email/OTP landing.
- **Frame 2 (Identity):** PAN/GSTIN entry with a "Verifying..." animation that pulls legal name/address.
- **Frame 3 (The Vault):** A secure drag-and-drop zone for P&L, Balance Sheet, and GST Returns. Include "Encryption" visual cues.
- **Frame 4 (The Masking Preview):** A side-by-side view showing the "Internal Real Data" vs. the "Public Anonymized Teaser." Include a toggle for the seller to approve the masking.

### 2. The Buyer Discovery & NDA Gating (Module 2.2)
- **Frame 1 (Listing Feed):** A grid of professional "Teaser Cards" showing Industry, Region, and Revenue Bands. All cards feature a "CA-Verified" badge.
- **Frame 2 (The Gate):** When a user clicks a card, show a "Confidentiality Barrier." A blurred view of the deal details with a prominent "Sign Aadhaar NDA to Access" button.
- **Frame 3 (The e-NDA):** A split-screen showing the legal NDA text and an integrated Aadhaar-OTP signature widget.
- **Frame 4 (Access Granted):** The "Unmasked" listing view now showing the full Information Memorandum, precise location, and "Download Watermarked PDF" button.

### 3. The Deal Cockpit: CA Dashboard (Module 2.3)
- **Frame 1 (Command Center):** A high-level view of "Pending Reviews," "Live Deals," and "SLA Alerts" (deals stuck in a stage for >24h).
- **Frame 2 (Verification Workspace):** A split-screen view for the CA to compare AI-extracted financial data on the left against the original PDF on the right for final approval.
- **Frame 3 (Buyer Pipeline):** A horizontal pipeline (NDA -> Interest -> DD) with one-click actions to "Grant Access" or "Flag Buyer."

---

**TECHNICAL REQUIREMENTS FOR GENERATION:**
- Use **Next.js** and **Tailwind CSS**.
- Use **Lucide-React** for icons (Shield, Lock, FileCheck, Activity).
- Ensure a responsive, desktop-first design (Primary use case is professional office work).
- Implement a global "State Machine" logic to handle the transition from `Anonymized` to `Unmasked` states.

---

**FILES TO REFERENCE (Attached Context):**
1. `TradeHub_Module_2_1_Detailed.md` (Seller Logic)
2. `TradeHub_Module_2_2_Detailed.md` (Buyer & NDA Logic)
3. `TradeHub_Module_2_3_Detailed.md` (CA Admin Logic)
4. `TradeHub_Final_PRD_v4.md` (Overall Vision & Design Principles)
