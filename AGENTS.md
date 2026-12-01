# Takaful ERP engineering instructions
Read README and docs before changing code. PRD is scope; DATA-ACCOUNTING and SECURITY are non-negotiable invariants; UI-UX-DESIGN-SYSTEM owns visuals. If conflict, stop and document decision; do not invent requirements or change financial semantics.
## Workflow
1. Select story/acceptance from DELIVERY-QA; outline files, risks and tests.
2. Write focused failing test for critical invariant; implement smallest vertical slice.
3. Use domain/application/infrastructure/presentation boundaries, TypeScript strict, typed validation, no secrets or real data.
4. 300 lines target, hard max 450 authored source; split components, hooks, use cases, schemas, tests; no arbitrary line padding/minification; exceptions reviewed. Generated artifacts excluded.
5. Server computes all money and permissions. RLS + composite FKs, atomic ledger+inventory, idempotency, immutable postings/reversals. No client-side only auth, no browser service key.
6. Arabic RTL, semantic tokens, all states and accessibility; no inline random colors; use reusable UI.
7. Run lint/typecheck/test/build plus relevant DB/E2E. Never claim tests not run. Report limitations, migration/rollback and security evidence.
8. PR review by applicable human owners; do not self-approve or directly deploy production. Keep documentation and ADRs current.
## Prohibited
Hardcoded users, live data, hidden demo behavior, fake success, Math.max clamping financial values, JS floats for money, destructive migrations without staged plan, broad access policies, bypassing failing checks. No real banking integration without explicit approval.
