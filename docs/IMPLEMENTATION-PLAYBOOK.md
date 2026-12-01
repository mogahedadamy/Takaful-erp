# Implementation playbook
Status: build instructions, not running app. Start from E0 in DELIVERY-QA. Work feature-by-feature with a runnable vertical slice.
## Bootstrap (E0)
Create Next.js App Router project with TypeScript strict, Tailwind, ESLint, pinned Node LTS and package manager; verify current supported releases and platform compatibility before committing versions. Add .env.example with placeholders only; actual secrets in managed environment. Configure local Supabase/PostgreSQL, synthetic seed, migrations, test DB reset only in local/test. Add package scripts dev, lint, typecheck, test:unit, test:integration, test:e2e, build, check:loc (node scripts/check-loc.mjs). Do not point tests at production.
## Feature ticket sequence
| Ticket | Implementation | Proof |
|---|---|---|
| E1.1 | AppShell, tokens, BrandLogo surface prop, ThemeProvider | RTL and light/dark screenshots, 320px and desktop |
| E1.2 | BottomNav, StationSwitcher, HeroMetric, services tiles, accessible dialogs | keyboard + route focus tests |
| E2.1 | verified sign-in, owner onboarding transaction | duplicate retry creates one workspace |
| E2.2 | membership permissions, station assignments, invitation redemption | two tenant RLS and forbidden role tests |
| E3.1 | station CRUD (archive only), fuel types, tanks, nozzles | composite foreign keys, capacity validation |
| E3.2 | price history, snapshot policy, initial balance approval | price immutability |
| E4.1 | Money/Liters value objects, posting orchestrator, journals, outbox | exact decimal and transaction rollback |
| E4.2 | open shift, read-only opening meter, drafts and payment split | stale-version/negative meter rejection |
| E4.3 | submit all readings and final review, approve & close | one atomic sale posting per nozzle; no partial commit |
| E5.1 | receipt draft and approve, tank measurement/history | stock overfill/variance/concurrency tests |
| E6.1 | expense draft/approval, cash deposit and verification | no false revenue, balanced ledger |
| E6.2 | reconciliation and audited reversals | variance reasoning, closed shift immutable |
| E7.1 | dashboard projections, transactions filters, reports/export | ledger totals, correct station scope |
| E7.2 | stock alerts, notification inbox, accessibility | dedupe, stale data, clear severity |
| E8.1 | PWA static shell and explicit offline draft | no false success, retry and purge |
| E8.2 | deployment, backup and authorized staging red-team | evidence and signoff |
## Vertical slice example: shift close
1. Create domain value objects and Shift aggregate; define OPEN/SUBMITTED/CLOSED state changes. Unit test price freeze and invalid deltas.
2. Create application command ApproveShift with actor and idempotency key; validate manager scope and separation of duties.
3. Begin one DB transaction; lock shift, meter, tank and account rows in stable order; check expected version and all drafts; derive opening readings/price server-side; verify exact payment splits and available stock.
4. Write sales, inventory movements, balanced journals, close record, audit and outbox together; commit or roll back everything. Return confirmed IDs; repeated key returns existing result.
5. Present shift stepper and approval review; distinguish pending/committed/conflict. Do not mutate posted data. Correction via audited reversal policy.
6. Add DB tests for concurrent close, race with delivery, stale version, insufficient stock, duplicate key and forced rollback; E2E owner and assigned supervisor.
## Clarification of posting order
Readings are drafts until final shift approval in MVP. Shift approval is the atomic posting boundary for all sales, meter progression, stock and financial journals; no second sale posting at closure. Separately approved expenses, deliveries and deposits can post during the shift. Cash reconciliation incorporates their committed state and the proposed sales. Reversals post to current open accounting period with reference to original shift. If operational need requires incremental sale posting, create ADR and redesign reconciliation before changing.
## Suggested file boundaries (per feature)
domain/entities/shift.ts, domain/value-objects/meter-reading.ts, domain/policies/shift-close-policy.ts, domain/ports/shift-repository.ts, application/commands/approve-shift.ts, application/dto/approve-shift.dto.ts, infrastructure/postgres-shift-repository.ts, presentation/components/ShiftStepper.tsx, presentation/components/PaymentSplit.tsx, presentation/hooks/useShiftDraft.ts. Keep domain UI-independent; do not split a single behavior solely to meet LOC.
## Review record
For each ticket: implementation commit, tests actually run and results, screenshots if UI, migration compatibility, threat tests, reviewer names, unresolved risks. No claim of completed security or production readiness without evidence.
