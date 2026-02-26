# TradeHub PRD v2.0

- Product: TradeHub (MSME Acquisition Marketplace, India)
- Version: 2.0 (expanded from v1 draft)
- Date: February 13, 2026
- Stage: Pre-design / pre-production planning
- Owner: Product

## 1. Executive Summary
TradeHub is an AI-assisted marketplace for buying and selling Indian MSMEs, initially focused on deals in the INR 10 Cr to INR 100 Cr enterprise value range. The platform combines automation agents for intake, document extraction, valuation support, diligence readiness, and matching, with a team of 5 Chartered Accountants (CAs) as verification and exception handlers.

The strategic thesis is to build trust and speed simultaneously:
- Trust through verified data, CA review, controlled disclosure, and audit trails
- Speed through AI-driven preparation and buyer-seller workflow orchestration

## 2. Vision, Mission, and Product Principles
### Vision
Become the most trusted and efficient platform for MSME exits and acquisitions in India.

### Mission (next 18 months)
Standardize and digitize lower-mid-market SME M&A workflows to reduce transaction friction, improve discovery quality, and increase closure rates.

### Product Principles
1. Trust before growth: verification and confidentiality are mandatory, not optional.
2. AI with accountability: AI proposes, humans approve for risk-bearing outputs.
3. Time-to-value: users should see progress within hours, not weeks.
4. Structured data moat: every flow should improve data quality and matching quality.
5. Operational leverage: 5 CAs should supervise many transactions via triaged workflows.

## 3. Problem Statement
Current MSME deal-making in India is fragmented and broker-dependent:
- Sellers struggle with valuation credibility, confidentiality, and long sale cycles.
- Buyers face poor-quality deal flow, inconsistent data, and hidden risks.
- Advisors rely on manual document chasing, slowing throughput and raising costs.

Result: high drop-off between initial interest and closed deals.

## 4. Goals and Non-Goals
### 4.1 6-Month Product Goals
1. Launch with 15 verified listings (stretch: 25).
2. Achieve 100 registered buyers (stretch: 200).
3. Close 2 transactions (stretch: 5).
4. Achieve AI-CA agreement rate of >=85% on core analyses.
5. Reduce seller onboarding-to-live time to <=7 days (stretch: <=3 days).

### 4.2 12-Month Business Goals
1. 100+ verified listings cumulative.
2. 15+ completed transactions cumulative.
3. Sustainable revenue from success fees + premium services.
4. SOC 2 Type II readiness program in place (if enterprise expansion starts).

### 4.3 Non-Goals (MVP)
1. Cross-border M&A flows.
2. Full legal automation of SPA/SSA drafting.
3. Full escrow stack built in-house.
4. Financing underwriting as principal lender.

## 5. Target Market and Segmentation
### 5.1 Initial Market Segment
- Geography: India (with launch concentration in Tier-1 and key industrial clusters).
- Deal size: INR 10 Cr to INR 100 Cr EV.
- Business profile: profitable or near-profitable MSMEs with basic financial records.

### 5.2 Priority Sectors (initial recommendation)
1. Light manufacturing
2. Industrial services/B2B distribution
3. Food processing (regulated but tractable)

Rationale: document-heavy operations with clearer cash flow histories and active buyer appetite.

## 6. Personas
### 6.1 Seller: Retiring/Transitioning Founder
- Revenue: INR 15 Cr to INR 75 Cr
- Jobs to be done:
1. Exit at fair price
2. Maintain confidentiality
3. Minimize distraction from running business

### 6.2 Buyer: Strategic/Entrepreneurial Acquirer
- Profile: operator-led acquirer, strategic SMB, small PE/search style buyer
- Jobs to be done:
1. Find quality targets quickly
2. Validate risks with less diligence cost
3. Execute deal in 6 to 12 weeks post-LOI

### 6.3 Internal User: CA Verifier
- Profile: in-house CA reviewer
- Jobs to be done:
1. Validate AI outputs
2. Resolve edge cases/flags
3. Maintain compliance quality and decision auditability

## 7. Value Proposition
### 7.1 For Sellers
1. Faster market readiness and listing publication.
2. Better buyer quality via matching and qualification.
3. Controlled disclosure through phased data room access.
4. Credibility via CA-reviewed financial summaries.

### 7.2 For Buyers
1. Verified listings with standardized data packages.
2. Faster initial diligence through AI summaries and structured checklists.
3. Better fit discovery and alerting.
4. Transparent engagement pipeline.

### 7.3 For TradeHub Operations
1. AI automates high-volume repetitive tasks.
2. CAs focus on high-risk/high-value judgement.
3. Data flywheel improves valuation and matching accuracy over time.

## 8. Product Scope
## 8.1 MVP Scope (P0)
1. Seller onboarding wizard (profile, docs, questionnaire).
2. AI-assisted financial extraction and standardization.
3. Valuation draft (range + assumptions) with CA override.
4. Listing creation and publication workflow with verification badges.
5. Buyer marketplace (search, filters, watchlist, express interest).
6. NDA gating and controlled VDR access.
7. CA review dashboard with queue, decisions, and annotations.
8. Deal pipeline stages and activity timeline.
9. Basic admin analytics and operational reporting.

## 8.2 P1 Scope (post-MVP)
1. Automated compliance connectors (GSTN/MCA and litigation checks).
2. ML-based recommendation ranking.
3. Q&A workflow in VDR with tracked responses.
4. Buyer financing readiness verification modules.

## 8.3 P2 Scope
1. Legal workflow integrations for advanced transaction docs.
2. Broker/advisor partner portal.
3. Multi-language UX for regional adoption.

## 9. End-to-End User Journeys
## 9.1 Seller Journey
1. Register and complete KYC/KYB.
2. Fill onboarding wizard and upload documents.
3. Receive AI-completed draft profile and valuation band.
4. CA review and clarification loop.
5. Listing goes live (teaser view public to qualified buyers).
6. Receive buyer interest and approve deeper access.
7. Manage diligence, LOI, negotiation status.

Exit criteria for listing live:
- Mandatory docs uploaded
- Minimum quality score threshold met
- CA approval state = Approved/Approved with Notes

## 9.2 Buyer Journey
1. Register and complete profile + KYC.
2. Browse and filter listings.
3. Express interest and sign NDA.
4. Access VDR and AI investment summary.
5. Ask questions, review diligence material.
6. Submit LOI and proceed to managed deal stage.

## 9.3 CA/Ops Journey
1. Review queue prioritized by risk and buyer demand.
2. Validate AI extraction, valuation assumptions, compliance flags.
3. Approve/reject/request-more-info.
4. Monitor pipeline SLAs and intervention alerts.

## 10. Functional Requirements
## 10.1 Seller Onboarding Wizard
- FR-ONB-1: Support multi-step guided onboarding with save/resume.
- FR-ONB-2: Mandatory fields by business type and sector.
- FR-ONB-3: Document upload support (PDF, XLSX, CSV, images where applicable).
- FR-ONB-4: Show completion score and missing critical items.

Acceptance criteria:
1. Seller can complete onboarding across multiple sessions.
2. Validation errors are field-level and actionable.
3. Uploads >100MB are handled with resumable upload.

## 10.2 AI Financial Analyzer
- FR-AI-1: Extract structured line items from last 3 years statements.
- FR-AI-2: Normalize to TradeHub chart-of-accounts taxonomy.
- FR-AI-3: Flag discrepancies across P&L/ITR/GST summaries.
- FR-AI-4: Generate confidence score and extraction trace.

Acceptance criteria:
1. >=90% key-field extraction success on benchmark dataset.
2. Every extracted value includes source-document reference.

## 10.3 Valuation Engine
- FR-VAL-1: Compute DCF, multiples, and asset-based ranges.
- FR-VAL-2: Provide conservative/base/optimistic outputs.
- FR-VAL-3: Expose assumptions editable by CA.
- FR-VAL-4: Generate explainable narrative for seller and buyer views.

Acceptance criteria:
1. CA can override assumptions with audit history retained.
2. Output includes sensitivity table (+/- revenue and discount rate).

## 10.4 Marketplace and Matching
- FR-MKT-1: Buyer filters by sector, geography, revenue/EBITDA bands.
- FR-MKT-2: Save search and alerts.
- FR-MKT-3: Fit score and rationale visible post-profile completion.

Acceptance criteria:
1. Response time <=2 seconds for listing search on MVP scale.
2. Fit-score rationale references user criteria, not opaque score only.

## 10.5 Virtual Data Room and NDA
- FR-VDR-1: NDA acceptance required before full-doc access.
- FR-VDR-2: Role-based permissions per folder/document.
- FR-VDR-3: Watermarking and access logs for every document event.
- FR-VDR-4: Q&A thread linked to diligence categories.

Acceptance criteria:
1. No full-doc access without NDA completion event.
2. Seller and admin can view immutable access logs.

## 10.6 CA Dashboard
- FR-CA-1: Queue sorted by risk score, stage urgency, SLA breaches.
- FR-CA-2: Side-by-side source docs and AI outputs.
- FR-CA-3: Decision states: Approve, Approve with Notes, Clarification, Reject.
- FR-CA-4: Feedback labels for model improvement.

Acceptance criteria:
1. Decision changes are versioned and attributable.
2. SLA breach alerts trigger in-app and email notifications.

## 10.7 Deal Pipeline Management
- FR-PIPE-1: Standard stages: Lead, Qualified, NDA Signed, VDR Active, LOI, Diligence, Negotiation, Closed Won/Lost.
- FR-PIPE-2: Activity timeline and stage aging.
- FR-PIPE-3: Owner assignment and task tracking.

Acceptance criteria:
1. Every stage transition is timestamped and actor-tagged.
2. Aging reports available for sellers and internal ops.

## 11. Non-Functional Requirements
1. Security: AES-256 at rest, TLS 1.3 in transit, secrets management.
2. Privacy: DPDP 2023 consent and data minimization controls.
3. Reliability: 99.9% monthly uptime target for core workflows.
4. Performance: p95 API response <500ms for non-AI requests.
5. Auditability: immutable logs for sensitive actions.
6. Explainability: AI outputs require confidence + traceability metadata.

## 12. Data Model (Core Entities)
1. User (seller/buyer/CA/admin)
2. Organization (business entity)
3. Listing
4. Document
5. VerificationReport
6. ValuationReport
7. MatchScore
8. NDARecord
9. Deal
10. ActivityLog
11. Task/SLA

## 13. AI Architecture and Human-in-the-Loop
## 13.1 Agent Roles
1. Intake Agent: document parsing and field completion prompts.
2. Financial Agent: normalization, trend analysis, discrepancy detection.
3. Valuation Agent: multi-method range and assumption generation.
4. Diligence Agent: checklist generation and gap tracking.
5. Matching Agent: buyer-seller prioritization.
6. Compliance Agent (P1): external registry checks and compliance flags.

## 13.2 Human Control Gates
Mandatory CA sign-off for:
1. Listing verification badge issuance
2. Published valuation range
3. High-severity compliance/risk flags
4. LOI-stage risk summary

## 13.3 Model Quality Loop
1. Capture CA corrections as labeled feedback.
2. Weekly evaluation against holdout review set.
3. Promote model updates only after threshold pass.

## 14. Trust, Compliance, and Legal Guardrails
1. Platform positioning: technology marketplace with advisory workflows, not unlicensed securities intermediation.
2. Mandatory legal review for fee structure and broking language in T&Cs.
3. Clear disclosure: AI outputs are decision-support, not final professional opinion.
4. Data retention policy by stage and consent state.
5. Incident response runbook for data/security events.

## 15. Business Model and Pricing (Draft)
## 15.1 Revenue Streams
1. Success fee (recommended baseline: 1.5% to 3% depending on deal size).
2. Seller prep package (valuation + readiness support).
3. Buyer premium subscription (advanced filters, alerts, shortlist support).
4. Value-added CA services (deep-dive QoE-lite, tax readiness, structuring support).

## 15.2 Suggested MVP Commercial Policy
1. First 10 seller listings: discounted or free onboarding support.
2. Success fee charged only on closed transactions.
3. Add-on paid verification tiers to test willingness to pay.

## 16. Metrics Framework
## 16.1 North Star
Monthly Closed GMV.

## 16.2 Funnel Metrics
1. Seller signup -> onboarding complete
2. Onboarding complete -> listing live
3. Listing live -> first qualified interest
4. NDA signed -> LOI
5. LOI -> closed deal

## 16.3 Operational Metrics
1. CA reviews/day
2. AI processing turnaround
3. SLA breach rate
4. AI-CA agreement rate
5. Listing quality score distribution

## 16.4 Experience Metrics
1. Seller NPS
2. Buyer NPS
3. Time-to-first-value (seller and buyer)
4. Support ticket resolution time

## 17. Analytics and Instrumentation
1. Event taxonomy for each funnel step.
2. Cohort tracking by sector/deal-size/geography.
3. Dashboard cadence: daily ops, weekly product, monthly leadership.
4. Alerting: drops in conversion, SLA breaches, anomaly spikes.

## 18. Tech Stack and System Design (Recommended)
1. Frontend: Next.js + TypeScript + Tailwind.
2. Backend: FastAPI or Node service split (AI workloads in Python).
3. Data: PostgreSQL primary; object storage for documents; optional vector store for semantic retrieval.
4. AI orchestration: async job queue + worker architecture.
5. Identity: Auth provider with role-based controls; enterprise-ready MFA.
6. Infra: Vercel frontend + cloud backend (AWS/GCP), IaC recommended.

## 19. Delivery Plan and Timeline
## 19.1 Phase 0 (Weeks 1-2): Definition and Foundations
1. Finalize scope, data model, event schema.
2. Security baseline and legal review kickoff.
3. Design system and UX flows freeze for MVP.

## 19.2 Phase 1 (Weeks 3-8): Core Marketplace + CA Operations
1. Seller onboarding + document ingestion.
2. Buyer listing discovery + interest flow.
3. CA dashboard and verification decisions.
4. Basic VDR and NDA gating.

## 19.3 Phase 2 (Weeks 9-14): AI Core
1. Financial extraction agent.
2. Valuation draft engine.
3. Diligence checklist automation.
4. Risk scoring and queue prioritization.

## 19.4 Phase 3 (Weeks 15-20): Conversion Optimization
1. Matching improvements.
2. Seller and buyer analytics.
3. Deal pipeline automation and SLA management.
4. Launch GTM experiments by sector and city.

## 20. Team and Operating Model
### 20.1 Current Team
- 5 CAs + product + engineering + design + growth

### 20.2 RACI (MVP)
1. Product: scope, prioritization, KPI governance
2. Engineering: platform build, integrations, reliability
3. Data/AI: model quality, evaluation loop, AI ops
4. CA team: verification SOP, quality control, model feedback
5. Legal/compliance (external): regulatory framing, contracts, disclosures

### 20.3 CA Capacity Model
- Baseline: 25 reviews/day total at 5 reports per CA/day.
- Trigger to hire additional reviewers: when average queue wait >24h for 2 consecutive weeks.

## 21. Risk Register and Mitigation
1. AI misclassification risk
Mitigation: CA gates, confidence thresholds, hard fail states.
2. Supply-side weakness (not enough sellers)
Mitigation: founder network, CA partner channel, free pilot cohort.
3. Demand-side quality mismatch
Mitigation: strict buyer qualification and readiness scoring.
4. Trust deficit as new brand
Mitigation: verification transparency, strong support, case studies.
5. Regulatory interpretation changes
Mitigation: quarterly legal reviews and policy update cadence.

## 22. Open Decisions (Need Founder/CPO Input)
1. Launch sectors: confirm first 2 to 3 sectors.
2. Geographic rollout: national vs staged city-based rollout.
3. Commercial model at launch: success-fee only vs hybrid.
4. Verification badge hierarchy and what each badge guarantees.
5. Minimum docs required for listing publication by sector.

## 23. Design and Production Handoff Artifacts
1. UX flows (seller, buyer, CA, admin) with edge cases.
2. UI information architecture and component inventory.
3. PRD-linked Jira backlog with epics/stories/acceptance criteria.
4. API contracts and schema definitions.
5. AI evaluation benchmark set and QA checklist.

## 24. Initial Backlog (Epic-Level)
1. Epic A: Identity, Roles, and Access Control
2. Epic B: Seller Onboarding and Document Pipeline
3. Epic C: AI Extraction + Valuation Drafts
4. Epic D: Buyer Discovery and Interest Workflow
5. Epic E: VDR, NDA, and Audit Logs
6. Epic F: CA Verification Console
7. Epic G: Deal Pipeline + SLA Engine
8. Epic H: Analytics, Reporting, and Admin Controls

## 25. Appendix A: Definition of Verified Listing
A listing is considered Verified when:
1. Identity and entity checks pass.
2. Required financial and legal document set is uploaded.
3. AI quality threshold is met for extraction completeness.
4. CA reviewer issues approval decision.
5. Mandatory disclosures are accepted by seller.

## 26. Appendix B: MVP Exit Criteria
MVP can be considered successful when all conditions are met for 8 consecutive weeks:
1. >=15 verified live listings.
2. >=100 registered buyers with >=30% profile completion.
3. >=2 closed transactions.
4. AI-CA agreement >=85% on sampled cases.
5. Median time onboarding-to-live <=7 days.
