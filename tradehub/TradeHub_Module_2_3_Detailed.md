# TradeHub Module 2.3: The Deal Cockpit (CA Admin) Design & Specs

## 1. Frame-by-Frame UI Flow (The "Executive Control")

### Frame 1: The Command Center (Dashboard)
*   **Visual:** High-level "Traffic Light" system.
*   **Metrics:** 
    *   **Live Deals:** [Number] (Total EV: [Total]).
    *   **Pending Reviews:** [Number] (Sellers awaiting verification).
    *   **SLA Alerts:** [Number] (Red flags for delayed responses).
*   **Action:** Click "Review Queue" to see pending sellers.

### Frame 2: The Verification Workspace (Split Screen)
*   **Left Side:** Extracted Financial Data (Revenue, EBITDA, etc.).
*   **Right Side:** Original PDF (P&L/GST) with the relevant fields highlighted by AI.
*   **Action:** CA reviews, adjusts if necessary, and clicks **"Approve & Go Live."**
*   **Feedback:** If rejected, CA enters a reason (e.g., "GST mismatch"), which triggers a WhatsApp notification to the Seller.

### Frame 3: The Buyer Funnel (Triage)
*   **Visual:** A horizontal pipeline showing: `NDA Signed` -> `Interest Expressed` -> `DD Started`.
*   **Interaction:** CA can see the LinkedIn profile of the buyer and their "Acquisition Rationale."
*   **Action:** One-click **"Grant VDR Access"** or **"Schedule Intro Call."**

### Frame 4: SLA Tracking & Blockers
*   **Visual:** A list of active deals sorted by "Idle Time."
*   **Warning:** "Listing #402 has been in 'NDA Signed' for 72 hours with no follow-up."
*   **Action:** CA can "Nudge" the buyer or seller directly from the cockpit.

---

## 2. Technical System Architecture (The "Operations Brain")

### 2.1 The SLA & Event Engine
To replace spreadsheets, the system must be "Active."
1.  **Event Tracker:** Every stage transition (e.g., `NDA_SIGNED`) creates a record in `deal_stage_history`.
2.  **SLA Monitor:** A cron job runs every hour checking for records where `current_stage_age > 24h`.
3.  **Notifications:** Integrates with **WhatsApp Business API (Interakt/Bitespeed)** to send automated nudges to buyers/sellers when the system detects a stall.

### 2.2 Role-Based Access Control (Internal)
Since CAs have access to sensitive financial data:
1.  **Granularity:** `CA_ADMIN` can see everything; `CA_ANALYST` can only see documents for deals assigned to them.
2.  **Audit Trail:** Every time a CA views a "Legal Name" or an unmasked financial doc, a log is created: `user_id`, `listing_id`, `action_type`, `timestamp`.

---

## 3. Data Schema: Deal & Stage History

```sql
TABLE deals {
  id: uuid_v7 [primary key],
  listing_id: uuid [ref: > listings.id],
  buyer_id: uuid [ref: > buyers.id],
  current_stage: enum (interest, nda_signed, vdr_active, diligence, loi, closed),
  assigned_ca_id: uuid,
  is_stalled: boolean [default: false],
  last_activity_at: timestamp
}

TABLE deal_stage_history {
  id: uuid,
  deal_id: uuid [ref: > deals.id],
  from_stage: string,
  to_stage: string,
  transitioned_at: timestamp,
  transition_time_hours: integer -- For bottleneck analysis
}
```

---
**Shiva's Final Reflection on Phase 1:**
We have now fully designed the **"Trust Vault"** for TradeHub.
*   **Module 2.1:** Verified Seller Onboarding (Identity & Masking).
*   **Module 2.2:** Buyer Gating (e-NDA & Unmasking).
*   **Module 2.3:** The Deal Cockpit (CA Control & SLA Tracking).

**This is a 100% complete technical and design foundation for your team.** You can now take these three files (`TradeHub_Module_2_1_Detailed.md`, `2_2`, and `2_3`) and hand them to your Lead Dev and Designer as their "Bible" for the next 90 days.

**Shall I consolidate these into a final "Phase 1 Execution Pack" for you to share?** 🧠📊🚀
