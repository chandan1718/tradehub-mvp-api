# TradeHub Sprint-Ready Backlog

## 1. Backlog Control
- Product: TradeHub
- Backlog Version: 1.0
- Date: February 15, 2026
- Source: `/Users/hahaha/Desktop/dealkart/docs/TradeHub_PSD_Detailed_v3.md`
- Planning Horizon: 6 sprints (2 weeks each)
- Sprint Capacity Assumption: 40 points per sprint

## 2. Delivery Rules
- Definition of Ready:
  - Business value is stated.
  - Acceptance tests are clear and testable.
  - Dependencies are identified.
  - UX/API contracts are available where needed.
- Definition of Done:
  - Acceptance tests pass.
  - Security and permission checks pass.
  - Logging/monitoring added for critical flows.
  - QA sign-off completed.

## 3. Epic List (Prioritized)
- E1: Identity, Verification, and Access Control
- E2: Seller Smart Onboarding
- E3: Listing and Asset Catalog
- E4: Buyer Discovery and Search
- E5: Auction Engine
- E6: Virtual Data Room
- E7: Escrow Settlement and Payments
- E8: Logistics Quotes and Shipment Milestones
- E9: Admin, Risk, and Dispute Operations
- E10: Analytics and KPI Instrumentation

## 4. Sprint Plan Overview
- Sprint 1: E1 foundation + E3 basic listing
- Sprint 2: E2 onboarding + E4 search baseline
- Sprint 3: E5 auction MVP (English only) + E10 baseline analytics
- Sprint 4: E6 VDR + E9 moderation/risk v1
- Sprint 5: E7 settlement + E8 logistics
- Sprint 6: E5 Dutch/Sealed + E4 recommendations + hardening

## 5. Detailed Backlog

### E1: Identity, Verification, and Access Control

#### TH-101 - User Registration and Email Verification
- Priority: P0
- Sprint: 1
- Points: 5
- User Story: As a new user, I want to register with email and verify my account so that I can access marketplace features safely.
- Acceptance Tests:
  - Given a valid email and password, when registration is submitted, then account is created in `pending_verification` state.
  - Given a verification email token, when token is used within expiry, then account status becomes `active`.
  - Given an expired token, when user tries to verify, then system rejects and offers resend flow.

#### TH-102 - Role-Based Access Control (RBAC)
- Priority: P0
- Sprint: 1
- Points: 8
- User Story: As platform operations, I want role-based permissions so that sensitive actions are restricted by role.
- Acceptance Tests:
  - Given a buyer role, when trying to access admin endpoint, then request is denied with 403.
  - Given an admin role, when opening moderation queue, then access is granted.
  - Given any privileged endpoint call, when completed, then access decision is logged.

#### TH-103 - MFA for Sensitive Actions
- Priority: P1
- Sprint: 1
- Points: 5
- User Story: As a verified user, I want MFA for sensitive actions so that my account and data room access are protected.
- Acceptance Tests:
  - Given MFA enabled, when user signs into sensitive section, then second factor is required.
  - Given invalid OTP, when submitted, then access is denied and retry limit enforced.
  - Given admin user without MFA, when attempting admin login, then setup is required first.

#### TH-104 - KYB Integration Skeleton
- Priority: P0
- Sprint: 2
- Points: 8
- User Story: As a seller organization, I want business verification checks so that buyers trust listing quality.
- Acceptance Tests:
  - Given company name and country, when KYB check is run, then status is returned as pass/review/fail.
  - Given review/fail response, when seller proceeds, then listing publish remains blocked.
  - Given KYB webhook callback, when received, then org verification state updates idempotently.

### E2: Seller Smart Onboarding

#### TH-201 - Intent-Based Onboarding Entry
- Priority: P0
- Sprint: 2
- Points: 5
- User Story: As a seller, I want onboarding paths by sale intent so that I only see relevant steps.
- Acceptance Tests:
  - Given intent `single_asset`, when onboarding starts, then single-asset fields are shown.
  - Given intent `business_sale`, when onboarding starts, then financial and legal sections are included.
  - Given intent change mid-flow, when confirmed, then incompatible fields reset with warning.

#### TH-202 - Manifest Upload and Mapping
- Priority: P0
- Sprint: 2
- Points: 8
- User Story: As a seller, I want to upload CSV/Excel/PDF manifests so that I can create listings faster.
- Acceptance Tests:
  - Given valid CSV, when uploaded, then parsed rows appear in review grid.
  - Given unmapped columns, when mapping UI is used, then required fields must be resolved before save.
  - Given parse failure, when shown to user, then actionable error message includes row/column hints.

#### TH-203 - Onboarding Draft Save/Resume
- Priority: P0
- Sprint: 2
- Points: 3
- User Story: As a seller, I want autosave and resume so that I can complete onboarding over multiple sessions.
- Acceptance Tests:
  - Given in-progress onboarding, when user exits, then latest draft is persisted.
  - Given a saved draft, when user returns, then flow resumes at last incomplete step.

### E3: Listing and Asset Catalog

#### TH-301 - Listing Create/Edit with Status Workflow
- Priority: P0
- Sprint: 1
- Points: 8
- User Story: As a seller, I want listing drafts and review states so that I can publish only when complete.
- Acceptance Tests:
  - Given required fields complete, when seller submits, then status transitions to `review`.
  - Given admin approval, when executed, then listing transitions to `published`.
  - Given missing required fields, when submit is attempted, then validation blocks transition.

#### TH-302 - Flexible Asset Attributes (JSONB)
- Priority: P1
- Sprint: 1
- Points: 5
- User Story: As product, I want category-specific flexible attributes so that different asset types are supported without schema churn.
- Acceptance Tests:
  - Given category template, when listing is edited, then category attributes are captured and stored.
  - Given indexed attribute query, when search runs, then results include matching assets only.

#### TH-303 - Media Gallery and Condition Tags
- Priority: P1
- Sprint: 2
- Points: 5
- User Story: As a seller, I want to upload and tag asset media so that buyers can evaluate condition clearly.
- Acceptance Tests:
  - Given image uploads, when complete, then files are visible in ordered gallery.
  - Given condition tags, when assigned, then tags are searchable in listing details.

### E4: Buyer Discovery and Search

#### TH-401 - Faceted Search v1
- Priority: P0
- Sprint: 2
- Points: 8
- User Story: As a buyer, I want filters by sector, location, and financial range so that I can find relevant opportunities fast.
- Acceptance Tests:
  - Given multiple filters, when applied, then results match all selected constraints.
  - Given no matches, when search executes, then empty-state guidance is shown.

#### TH-402 - Saved Searches and Alerts
- Priority: P1
- Sprint: 3
- Points: 5
- User Story: As a buyer, I want saved searches and alerts so that I do not miss new relevant listings.
- Acceptance Tests:
  - Given a search configuration, when user saves it, then it appears under saved searches.
  - Given new matching listing, when alert job runs, then user receives one notification per alert rule.

#### TH-403 - Recommendations v1
- Priority: P2
- Sprint: 6
- Points: 8
- User Story: As a buyer, I want recommended listings so that I discover options beyond explicit filters.
- Acceptance Tests:
  - Given user engagement history, when recommendation feed loads, then ranked listings are returned.
  - Given no history, when feed loads, then fallback strategy shows trending/new listings.

### E5: Auction Engine

#### TH-501 - English Auction Real-Time Bidding
- Priority: P0
- Sprint: 3
- Points: 13
- User Story: As a buyer, I want to place bids in real time so that auction outcomes are transparent and fair.
- Acceptance Tests:
  - Given auction in `LIVE` state, when valid bid is placed, then high bid updates and broadcasts to all subscribers.
  - Given bid below minimum increment, when submitted, then bid is rejected with reason code.
  - Given simultaneous bids, when processed, then deterministic winner selection is applied.

#### TH-502 - Anti-Sniping Soft Close
- Priority: P0
- Sprint: 3
- Points: 5
- User Story: As an auction participant, I want late bids to extend the timer so that auctions are not decided by latency sniping.
- Acceptance Tests:
  - Given bid in configured final window, when accepted, then auction end time extends by configured duration.
  - Given extension applied, when UI refreshes, then updated end time is visible to all bidders.

#### TH-503 - Dutch Auction Mode
- Priority: P1
- Sprint: 6
- Points: 8
- User Story: As a seller, I want Dutch auction mode so that I can optimize for rapid liquidation.
- Acceptance Tests:
  - Given Dutch auction config, when timer ticks, then current price decrements by rule.
  - Given first valid buy action, when received, then auction closes and winner is recorded.

#### TH-504 - Sealed Bid Mode
- Priority: P1
- Sprint: 6
- Points: 8
- User Story: As a seller, I want sealed bids so that participants cannot anchor on visible price progression.
- Acceptance Tests:
  - Given open sealed-bid window, when bid is submitted, then value is stored encrypted and hidden.
  - Given end time reached, when evaluation runs, then highest valid bid is selected and audit record is written.

### E6: Virtual Data Room (VDR)

#### TH-601 - VDR Workspace and Folder Templates
- Priority: P0
- Sprint: 4
- Points: 8
- User Story: As a seller, I want pre-built folder templates so that diligence materials are structured consistently.
- Acceptance Tests:
  - Given listing type selection, when VDR is provisioned, then template folders are created.
  - Given file upload, when complete, then file appears in correct folder with metadata.

#### TH-602 - Permission and Expiry Controls
- Priority: P0
- Sprint: 4
- Points: 8
- User Story: As a seller, I want granular access controls so that only approved buyers can view sensitive documents.
- Acceptance Tests:
  - Given buyer not approved, when accessing VDR file URL, then access is denied.
  - Given access expiry set, when expiry passes, then all document access requests fail immediately.

#### TH-603 - Watermark and Audit Logs
- Priority: P1
- Sprint: 4
- Points: 5
- User Story: As operations, I want watermarking and immutable access logs so that leaks are deterred and traceable.
- Acceptance Tests:
  - Given file view request, when served, then watermark includes user identity and timestamp.
  - Given any document access, when completed, then immutable audit log event is recorded.

### E7: Escrow Settlement and Payments

#### TH-701 - Invoice and Escrow Funding Workflow
- Priority: P0
- Sprint: 5
- Points: 8
- User Story: As a winning buyer, I want clear payment instructions and funding status so that settlement starts immediately.
- Acceptance Tests:
  - Given auction winner, when process finalizes, then pro-forma invoice is generated with fee breakdown.
  - Given escrow funding webhook, when validated, then transaction state moves to `FUNDED`.

#### TH-702 - Milestone-Based Release and Split Payout
- Priority: P0
- Sprint: 5
- Points: 8
- User Story: As platform finance, I want payouts released by milestones so that payment risk is controlled.
- Acceptance Tests:
  - Given transaction funded but not delivered, when payout job runs, then payout is blocked.
  - Given delivery confirmed and inspection window completed, when payout executes, then split payout applies correctly.

#### TH-703 - Multi-Currency Display and Capture
- Priority: P1
- Sprint: 5
- Points: 5
- User Story: As an international buyer/seller, I want local currency visibility so that I can plan transaction costs confidently.
- Acceptance Tests:
  - Given supported currency pair, when listing loads, then converted price and FX timestamp are displayed.
  - Given provider outage, when conversion requested, then fallback messaging is shown and transaction remains operational in base currency.

### E8: Logistics Quotes and Shipment Milestones

#### TH-801 - Freight Quote API Integration
- Priority: P1
- Sprint: 5
- Points: 5
- User Story: As a buyer, I want shipping estimates before commitment so that total landed cost is clear.
- Acceptance Tests:
  - Given valid origin/destination/weight data, when quote is requested, then at least one carrier option or manual quote path is returned.
  - Given API error, when response fails, then user sees retry and fallback flow.

#### TH-802 - Shipment Tracking to Settlement Trigger
- Priority: P1
- Sprint: 5
- Points: 5
- User Story: As operations, I want shipment milestones linked to settlement so that release conditions are automated.
- Acceptance Tests:
  - Given tracking event `DELIVERED`, when ingested, then transaction milestone updates automatically.
  - Given milestone update, when rules evaluate, then payout eligibility is recalculated.

### E9: Admin, Risk, and Dispute Operations

#### TH-901 - Admin Moderation Queue
- Priority: P0
- Sprint: 4
- Points: 5
- User Story: As an admin, I want centralized review queues so that approvals are consistent and traceable.
- Acceptance Tests:
  - Given pending seller/listing items, when admin opens queue, then sortable/filterable list appears.
  - Given approve/reject action, when submitted, then status changes and reason code is saved.

#### TH-902 - Suspicious Bidding Detection v1
- Priority: P1
- Sprint: 4
- Points: 8
- User Story: As risk operations, I want suspicious bidding alerts so that shill or abusive behavior is detected early.
- Acceptance Tests:
  - Given configured risk rules, when risky pattern occurs, then alert is generated with evidence.
  - Given high-risk event, when triggered, then bid can be auto-held for review.

#### TH-903 - Dispute Workflow
- Priority: P1
- Sprint: 5
- Points: 5
- User Story: As a buyer/seller, I want a formal dispute path so that unresolved delivery/condition issues are handled fairly.
- Acceptance Tests:
  - Given eligible transaction, when dispute is filed, then case is created with SLA timer.
  - Given case closure decision, when finalized, then settlement state updates per decision.

### E10: Analytics and KPI Instrumentation

#### TH-1001 - Event Tracking Foundation
- Priority: P0
- Sprint: 3
- Points: 5
- User Story: As product leadership, I want standardized event instrumentation so that funnel and operational metrics are measurable.
- Acceptance Tests:
  - Given key user actions, when performed, then analytics events emit with required properties.
  - Given event schema validation, when pipeline runs, then malformed events are rejected and logged.

#### TH-1002 - KPI Dashboard v1
- Priority: P1
- Sprint: 6
- Points: 5
- User Story: As leadership, I want KPI dashboards so that execution quality and marketplace health are visible weekly.
- Acceptance Tests:
  - Given configured KPI definitions, when dashboard loads, then current and trend values are shown.
  - Given date range update, when applied, then charts refresh correctly.

## 6. Dependency Highlights
- TH-102 before TH-901, TH-602
- TH-301 before TH-401, TH-501, TH-601
- TH-701 before TH-702
- TH-802 before automated payout eligibility in TH-702

## 7. Release Exit Criteria (MVP)
- Verified users can onboard, publish, discover, bid (English), and transact via escrow.
- VDR controls and audit logs are active.
- Admin moderation and dispute workflow are operational.
- Core KPI dashboard and monitoring are live.

