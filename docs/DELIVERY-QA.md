# Delivery roadmap, ownership and test gates
## Roles (proposed; no staff appointed)
Product owns scope and acceptance; CTO approves ADR; UX owns tokens, flows and accessibility; frontend/backend implement; DBA reviews constraints/RLS/migrations; accounting+fuel ops approve formulas and pilot; QA independently verifies; red team tests misuse in staging; blue team/SRE monitors and responds; compliance approves policies. One named accountable human per role before kickoff; separation of approval from implementer for critical changes.
## Sequenced backlog
| Epic | Deliverable | Dependency | Exit |
|---|---|---|---|
| E0 | bootstrap Next/TS, lockfile, env example, CI, lint, test | ADR | clean build, no secrets |
| E1 | tokens, logos, RTL shell, theme, accessible primitives | E0 | visual tests 320–1440 |
| E2 | Auth, atomic onboarding, memberships, invites, RLS | E0 | two-tenant negative tests |
| E3 | station switcher, tanks/nozzles, price/opening balances | E2 | composite FK tests |
| E4 | shift/readings/payment splits, posting engine | E3 | numeric/concurrency tests |
| E5 | deliveries, measurements, inventory alerts | E4 | capacity and discrepancy tests |
| E6 | expenses, deposits, reconciliation, reversal | E4 | balanced journals |
| E7 | transaction history, reports, exports, alerts | E5/E6 | scope and reconciliation |
| E8 | PWA, offline drafts, backup/restore, staging security | E7 | recovery and device tests |
| E9 | one-station pilot then multi-station rollout | E8 | accounting/ops/security signoff |
## Tests
Unit money/volume/rounding/price states; integration real Postgres transactions, RLS and composite FK, rollback at each write step, idempotency under retry, parallel approvals, bank clearing, inventory constraints. E2E owner onboarding -> configure -> shift sale -> delivery -> expense -> deposit -> close -> report -> reversal; staff cannot approve; owner switches/all; two tenants; dark/RTL/keyboard/mobile. Test offline/timeout, refresh and session expiration. Accessibility axe plus manual; load defined synthetic 50 active operators, p95 <2s baseline target, adjust after benchmark. Do not use production PII.
## Definition of Ready/Done
Ready: story ID, role, scope, acceptance, data/API, error states, threat scenarios, design, dependency. Done: typed source <=450 lines, unit/integration/E2E relevant tests, documented schema/API, review, no unresolved critical/high security, accessibility, observability, rollback, changelog. No merge if lint/type/build/test or tenant/ledger invariant fails. PR template lists evidence. Coverage target domain >=90% branch, overall >=80%; coverage not substitute for scenario tests.
## Release
Protected main, short feature branches, preview per PR, isolated staging DB, synthetic fixtures, approval by CTO/QA and accountant/security for affected modules. Release checklist backups tested, feature flags, migrations compatible, monitoring, support policies, rollback drill, approved logo and terms. Pilot parallel reconcile paper vs ERP daily; expand only after signed reconciliation. No fixed delivery dates without capacity estimates.
