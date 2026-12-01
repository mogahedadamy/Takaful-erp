# تكافل ERP | Takaful ERP
نظام SaaS لإدارة محطات الوقود، Arabic-first / RTL / Mobile-first.
**Status: planning baseline; not a production implementation.**
## Start here
- [Product requirements](docs/PRD.md)
- [Architecture and engineering](docs/ARCHITECTURE.md)
- [Design system](docs/UI-UX-DESIGN-SYSTEM.md)
- [Data and accounting](docs/DATA-ACCOUNTING.md)
- [Security and red team](docs/SECURITY.md)
- [API contracts](docs/API.md)
- [Delivery plan and QA](docs/DELIVERY-QA.md)
- [Operations and continuity](docs/OPERATIONS.md)
- [Application policies](docs/POLICIES.md)
- [Engineering agent instructions](AGENTS.md)
- [Prototype review](docs/PROTOTYPE-REVIEW.md)
## Principles
Tenant isolation, station-level authorization, immutable posted journals, atomic fuel movements, auditability, Arabic RTL, light/dark themes, simple workflows. Keep authored source files normally under 300 lines and never above 450 without approved exception. Never upload real customer data or secrets. This public repository contains design specifications only.
## Proposed stack
Next.js/TypeScript, PostgreSQL, Supabase Auth and managed Postgres, Tailwind CSS, PWA, Vercel (subject to hosting and cost verification). No payment processing or external bank integration in MVP.
## Governance
Product owner and CTO approve requirements and architecture. Accounting, security, UX and QA sign off before release; named staff and actual tests remain pending. Zero downtime is a deployment objective, not a guarantee.

## Implementation handoff
- [Implementation playbook and tickets](docs/IMPLEMENTATION-PLAYBOOK.md)
- [Pending decisions](docs/DECISIONS.md)
- [Theme tokens](design/tokens.css) and [brand assets](public/brand/README.md)
- Run `node scripts/check-loc.mjs` for the source size guard (300 target, 450 hard max). Full application CI is planned for E0.

## Card-first UI reference
- [Visual prototype](design/preview/index.html) — open locally after cloning; synthetic data, theme/station/tab switching. [Mandatory card design rules](docs/UI-UX-DESIGN-SYSTEM.md#card-first-visual-contract--mandatory-owner-feedback).
