# Master Design Update Prompt: TradeHub "First Principles" Optimization

**Context:**
You are updating the "TradeHub" design. Following a "First Principles" review, we are shifting the UI from a standard marketplace to a "High-Trust Intelligence Vault." The design must move beyond simple blurring and focus on **Strategic Discovery** and **Verified Data Sourcing.**

**Core Objective:**
Redesign the Discovery and Onboarding flows to reflect three new principles: **Synthetic Financials** (Ratio-based discovery), **Verification at Source** (Direct Sync), and **Actionable Urgency** (Agentic Nudging).

---

**REQUIRED DESIGN UPDATES:**

### 1. The "Truth at Source" Onboarding (Update to Module 2.1)
- **New Frame: The Sync Hub.** Instead of just file uploads, show a prominent "Verified Data Sync" section.
- **Visuals:** Large, high-trust buttons for "Sync with Tally," "Sync with Zoho/QuickBooks," and "Link Account Aggregator (GST/Bank)."
- **UX:** Use "Verified" checkmarks and "Source-Linked" badges to distinguish synced data from manual uploads.

### 2. The "Ratio-Based" Discovery Feed (Update to Module 2.2)
- **The Shift:** Replace blurred raw numbers in the public teaser with **Synthetic Performance Metrics.**
- **UI Elements:** Use "Metric Shields" or "Performance Gauges" showing:
    - **EBITDA Margin Index:** (e.g., "Top 5% for Sector")
    - **Growth Velocity:** (e.g., "3.2x Industry Avg")
    - **Debt Health:** (e.g., "Zero-Debt Verified")
- **The Gate UI:** The "Unmasking" transition should now feel like a high-security clearance event. When the NDA is signed, the "Gauges" expand into the raw, unmasked financial tables.

### 3. The "Agentic Pulse" & Intent Gating (New Feature)
- **The Intent Barrier:** Add a "Commitment Step" before VDR access—a clean, professional UI for a refundable "Intent Deposit."
- **Agentic Nudges:** In both Seller and CA dashboards, implement "Pulse Notifications." 
- **Visuals:** A small, non-intrusive "Agent Status" bar that shows real-time actions: *"Agent is verifying GST consistency..."* or *"Agent detected a stall in Listing #402; nudge sent."*

### 4. Refined Aesthetics (The "Bank-Grade" Polish)
- **Typography:** Use a strictly monospaced or highly structured sans-serif for numbers to emphasize precision.
- **Color Logic:** Use "Safe Green" for source-verified data and "Neutral Slate" for manually uploaded data.
- **Interactions:** Every click that reveals sensitive data should have a subtle "Audit Log" animation (e.g., a tiny "Logged" toast) to remind users of the system's traceability.

---

**TECHNICAL CONTEXT FOR STITCH:**
- **Framework:** Next.js + Tailwind.
- **Philosophy:** Progressive Disclosure. Hide complexity until it is earned through trust (NDA/Deposit).
- **Files to Reference:** Use `TradeHub_Final_PRD_v4.md` and `TradeHub_System_Architecture_v2.md` for the logic of source-sync and audit-hashing.
