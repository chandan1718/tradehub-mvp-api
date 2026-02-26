# TradeHub Technical Architecture v1.0

- Product: TradeHub
- Date: February 13, 2026
- Status: Draft for Architecture Review
- Scope: MVP + near-term scale (0 -> 500 live listings)

## 1. Architecture Goals
1. Build a trustworthy marketplace stack for MSME acquisitions with strong security and auditability.
2. Automate high-volume analysis tasks via AI while preserving CA approval gates.
3. Keep architecture simple for MVP but modular enough to scale feature depth and throughput.
4. Support fast iteration on AI workflows without destabilizing core marketplace operations.

## 2. High-Level System Design
TradeHub uses a modular monolith + worker model for MVP:
- Web app frontend for sellers, buyers, CAs, admins
- Core API application for transactional workflows
- Async AI/processing workers for document and scoring jobs
- Object storage + relational DB as system of record
- Integrations service for external verification providers

```mermaid
flowchart LR
  U1[Seller Web App] --> FE[Next.js Frontend]
  U2[Buyer Web App] --> FE
  U3[CA/Admin Console] --> FE

  FE --> API[Core API Gateway]
  API --> SVC1[Identity & RBAC]
  API --> SVC2[Listings & Deals]
  API --> SVC3[VDR & Documents]
  API --> SVC4[Workflow/SLA Engine]
  API --> SVC5[Audit & Events]

  SVC2 --> DB[(PostgreSQL)]
  SVC3 --> OBJ[(S3/GCS Object Storage)]
  SVC5 --> DB

  API --> MQ[(Job Queue)]
  MQ --> W1[Doc Extraction Worker]
  MQ --> W2[Valuation Worker]
  MQ --> W3[Matching Worker]
  MQ --> W4[Compliance Worker]

  W1 --> AI[LLM/OCR Providers]
  W2 --> AI
  W3 --> AI
  W4 --> EXT[GSTN/MCA/eCourts/IP India]

  W1 --> DB
  W2 --> DB
  W3 --> DB
  W4 --> DB

  API --> OBS[Observability Stack]
  W1 --> OBS
  W2 --> OBS
  W3 --> OBS
  W4 --> OBS
```

## 3. Proposed Stack (MVP)
## 3.1 Frontend
1. Next.js 14+ (App Router), TypeScript
2. Tailwind CSS + component primitives
3. React Query for API state and cache
4. Zod + React Hook Form for onboarding and validation

## 3.2 Backend
1. Python FastAPI for core API + AI orchestration services
2. Background workers with Celery or Dramatiq
3. Redis for queue broker and short-lived caching
4. PostgreSQL as primary system of record

Reasoning:
- Python simplifies AI/OCR/model integrations and data processing.
- FastAPI provides strong typed APIs and async-friendly IO.
- Queue workers isolate long-running tasks from user-facing latency.

## 3.3 Storage and Search
1. PostgreSQL 16
2. Object storage (AWS S3 preferred) for VDR documents
3. Optional OpenSearch for listing full-text/filter acceleration at scale
4. Optional vector index for semantic search over document corpus (P1)

## 3.4 Identity and Access
1. Auth provider: Clerk/Auth0 (MVP speed) with JWT/OIDC
2. Role-based access control in app layer
3. Roles: Seller, Buyer, CA, Admin
4. Org-level and deal-level permissions

## 3.5 AI/ML Providers
1. OCR: Google Document AI (primary), Tesseract fallback
2. LLM analysis: Claude Sonnet class model (primary), GPT fallback
3. Rule engines for deterministic checks (numeric consistency, threshold flags)

## 4. Logical Service Boundaries
## 4.1 Identity Service
- User registration/login, MFA hooks, session validation
- KYC/KYB workflow state and verification status
- RBAC policies and permission checks

## 4.2 Listing Service
- Seller onboarding state machine
- Listing draft/live/archive lifecycle
- Listing quality scoring and publish eligibility rules

## 4.3 Document/VDR Service
- Signed upload URLs
- Document metadata and classification
- VDR folder structure and access grants
- Watermarking policy and download/view logs

## 4.4 Analysis Service
- Normalized financial extraction outputs
- Valuation scenarios and assumptions
- Diligence checklist generation and completion tracking
- Confidence scoring and exception routing

## 4.5 Matching Service
- Buyer preference profile
- Fit-score computation
- Recommendation list generation and alert triggers

## 4.6 Deal Workflow Service
- Stage transitions and SLA timers
- Task assignment and reminders
- LOI/diligence/negotiation status timeline

## 4.7 Compliance Integrations Service
- GSTN, MCA, litigation and registry checks
- Sync jobs with retry/backoff and incident reporting
- Provider adapter pattern for replaceability

## 4.8 Audit and Event Service
- Append-only activity trail for sensitive actions
- Domain events for analytics and automation
- Data export APIs for BI

## 5. Core Data Model
## 5.1 Primary Tables
1. `users`
2. `organizations`
3. `organization_members`
4. `listings`
5. `listing_financials`
6. `documents`
7. `document_extractions`
8. `verification_reports`
9. `valuation_reports`
10. `diligence_checklists`
11. `buyer_profiles`
12. `match_scores`
13. `ndas`
14. `deals`
15. `deal_stage_history`
16. `tasks`
17. `activity_logs`
18. `integration_checks`
19. `webhook_events`

## 5.2 Data Design Rules
1. Use UUIDv7 IDs.
2. Soft delete for business entities; hard delete only for legal/privacy workflows.
3. Every mutable record includes `created_by`, `updated_by`, timestamps.
4. High-risk fields (PAN/GSTIN, financial values) store source references and confidence scores.

## 6. API Architecture
## 6.1 API Style
1. REST JSON for transactional APIs
2. Webhooks for async status callbacks
3. Optional GraphQL gateway later for BI/external partner use cases

## 6.2 Versioning
1. URI versioning: `/api/v1/...`
2. Backward-compatible additive changes in minor releases
3. Breaking changes only with deprecation window and migration notes

## 6.3 Key API Domains
1. `/auth`
2. `/seller/onboarding`
3. `/listings`
4. `/documents`
5. `/analysis`
6. `/valuation`
7. `/matching`
8. `/deals`
9. `/vdr`
10. `/ca/reviews`
11. `/admin/reports`

## 7. Async Workflow Architecture
All heavy processing is queue-driven to protect UX latency.

## 7.1 Job Types
1. `parse_document_job`
2. `normalize_financials_job`
3. `valuation_generate_job`
4. `diligence_generate_job`
5. `match_recompute_job`
6. `compliance_check_job`
7. `watermark_render_job`

## 7.2 Queue Semantics
1. At-least-once delivery
2. Idempotency key on each job payload
3. Exponential backoff retries + dead-letter queue
4. Per-job timeout and circuit breaker for unstable providers

## 7.3 State Tracking
1. `job_runs` table for lifecycle and error states
2. `analysis_status` fields on listing/deal records for UI status
3. SLA watchdog service for stuck jobs

## 8. AI Pipeline Design
## 8.1 Document Extraction Pipeline
1. Ingestion
2. OCR/text/table extraction
3. Classification (P&L, Balance Sheet, GST return, etc.)
4. Schema mapping to normalized financial model
5. Consistency checks and anomaly flags
6. Human-review routing based on confidence thresholds

## 8.2 Valuation Pipeline
1. Build clean financial series
2. Compute DCF/multiple/asset methods
3. Apply risk adjustment factors
4. Generate explainability report
5. CA review gate and publication

## 8.3 Human-in-the-Loop Thresholds (Initial)
1. Extraction confidence <0.85 -> mandatory CA review
2. Inter-statement discrepancy >5% -> mandatory CA review
3. Compliance check failure -> block listing publication
4. Valuation band spread >40% -> CA deep-dive required

## 8.4 Model Evaluation and Governance
1. Gold dataset curated from CA-reviewed historical docs
2. Weekly batch evaluation with drift checks
3. Versioned prompts/models and output schema contracts
4. Rollback path for degraded model performance

## 9. Security Architecture
## 9.1 Identity and Session Security
1. MFA for CA/admin mandatory
2. Short-lived access tokens + refresh token rotation
3. Device/session management in user settings

## 9.2 Data Protection
1. AES-256 encryption at rest (DB + object storage)
2. TLS 1.3 for all traffic
3. PII tokenization for analytics paths where possible
4. Signed, time-limited document URLs

## 9.3 Access Control
1. RBAC + ownership checks at service layer
2. VDR ACLs at folder and file levels
3. Just-in-time access for internal support actions

## 9.4 Audit and Forensics
1. Immutable audit trail for access and decisions
2. Security event log ingestion to SIEM-compatible sink
3. Alerting on suspicious download patterns and permission changes

## 9.5 Secure SDLC
1. SAST/DAST in CI pipeline
2. Dependency vulnerability scanning
3. Secret scanning and centralized secret manager
4. Quarterly penetration tests after MVP launch

## 10. Compliance Architecture (India)
1. DPDP-aligned consent records and purpose limitation
2. Data retention by workflow stage and legal basis
3. Data subject request workflow (export/delete/correct)
4. Legal hold process for ongoing disputes/deals

## 11. Reliability and Scalability
## 11.1 Availability Targets
1. Core API availability: 99.9%
2. Background processing SLO: 95% jobs complete within 30 minutes

## 11.2 Capacity Assumptions (MVP)
1. 500 live listings
2. 10,000 registered buyers
3. 50,000 stored documents
4. Peak concurrent users: 300

## 11.3 Scaling Plan
1. Vertical scaling first (cost-efficient MVP)
2. Split workers by domain queue as volume grows
3. Introduce read replicas for analytics-heavy paths
4. Add search index once filter latency degrades

## 12. Observability and Operations
## 12.1 Telemetry
1. Structured logs with correlation IDs
2. Metrics: API latency/error rate, queue lag, job failures, integration success
3. Traces for user request to async completion path

## 12.2 Tooling
1. OpenTelemetry instrumentation
2. Prometheus/Grafana or managed cloud equivalents
3. Error tracking via Sentry
4. Incident management runbooks and on-call rotation

## 12.3 Product/Business Events
Track events for:
1. Onboarding funnel
2. Listing quality and publish conversion
3. NDA to LOI conversion
4. Deal stage aging and drop-off points

## 13. DevEx and Environments
## 13.1 Environment Strategy
1. Local
2. Dev
3. Staging
4. Production

## 13.2 Deployment Strategy
1. Containerized backend services
2. Blue/green or rolling deployments
3. DB migrations with backward-compatible strategy
4. Feature flags for risky rollouts (AI and integrations)

## 13.3 CI/CD
1. PR checks: lint, unit tests, type checks, security scan
2. Staging deploy on merge to main
3. Production deploy via approval gate
4. Automated rollback on health check failure

## 14. Integration Architecture
## 14.1 External Integrations (Planned)
1. GSTN verification
2. MCA filings
3. eCourts litigation checks
4. IP India trademark checks
5. Aadhaar e-sign provider for NDA signing

## 14.2 Integration Pattern
1. Adapter layer per provider
2. Unified internal response schema
3. Retry, timeout, and fallback behaviors standardized
4. Persistent record of provider responses and timestamps

## 15. Failure Modes and Safeguards
1. OCR failure -> request alternative document + manual upload correction
2. LLM malformed output -> schema validation + auto-retry with constrained prompt
3. Provider outage -> deferred verification state and CA fallback process
4. Queue backlog spike -> autoscale workers + degrade non-critical jobs
5. Unauthorized document access attempt -> immediate block + security alert

## 16. Cost Architecture (MVP Guidance)
Major cost drivers:
1. LLM and OCR tokens/pages
2. Object storage and egress
3. Worker compute
4. Auth and notification services

Cost controls:
1. Cache extraction outputs and avoid duplicate runs
2. Tiered processing (light vs deep analysis)
3. Model routing by task complexity
4. Daily spend guardrails and alerts

## 17. Build Sequence (Technical)
## Phase A (Weeks 1-4)
1. Core auth/RBAC, listings, onboarding APIs
2. Document upload + metadata pipeline
3. Basic CA dashboard and manual review flow

## Phase B (Weeks 5-8)
1. Async processing framework
2. OCR + extraction worker v1
3. Valuation engine v1 + review gates

## Phase C (Weeks 9-12)
1. VDR ACLs, watermarking, audit logs
2. Matching service v1
3. Deal workflow/SLA engine

## Phase D (Weeks 13-16)
1. Compliance integration adapters
2. Observability hardening + SLO dashboards
3. Security and performance hardening for launch

## 18. Architecture Decisions to Confirm
1. Cloud provider preference: AWS vs GCP.
2. Backend language split: pure Python vs Python + Node edge API.
3. Auth vendor selection.
4. Search stack: Postgres-only initially vs early OpenSearch.
5. E-sign and compliance API vendors for India.

## 19. Appendix: Initial Service Ownership
1. Core API + workflows: Backend team
2. AI workers + evaluation: AI/Data team
3. Frontend apps: Frontend team
4. Platform/infra + observability: DevOps/platform owner
5. Security/compliance controls: Shared engineering + compliance owner
