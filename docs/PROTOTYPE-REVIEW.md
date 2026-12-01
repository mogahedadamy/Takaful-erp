# Uploaded prototype review (HTML, 1,559 lines)
Source: user-provided Arabic RTL HTML and visual references; not committed due to real-looking personal data. This is a visual/interaction reference, not production code.
| Observation | Risk / required replacement |
|---|---|
| Tailwind CDN and remote Cairo | production build pinned, self-host font, CSP |
| Monolithic HTML, inline event handlers | split routes, typed components/use cases, <=450 lines |
| localStorage loadState/saveState | server-authoritative DB; offline draft only |
| hardcoded station/company/profile and example transactions | synthetic fixtures, onboarding and actual RBAC |
| viewport maximum-scale and user-scalable=no | accessible zoom |
| dynamic innerHTML including station/pump data | React escaping, no untrusted HTML; sanitize if truly needed |
| Date.now IDs | UUID + unique source/idempotency |
| Math.max(0, closing-opening / tank decrement / expense) | reject invalid readings, never clamp stock or cash; surface variance |
| revenue and treasury mixed | separate gross sales, cash, bank, expenses and settlement |
| no transactional database or real audit | immutable ledger, atomic approval, RLS |
| limited payment method UI | exact split cash/digital clearing |
| custom modals | focus trap, restore, keyboard, mobile safe areas |
| demo reset | remove from production entirely |
## Preserve
Curved emerald hero, station switcher, eye control, quick pills, three-column grid, five nav tabs, tank cards, transaction filter chips, bottom sheets and onboarding pattern. Rebuild with responsive desktop shell and explicit data states. Logo source screenshot must be cleaned/re-exported from master for fidelity. No actual identifiers or raw reference screens in public repo.
