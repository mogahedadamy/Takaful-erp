# PRD — تكافل ERP
Status: proposed implementation baseline | Owner: Product + CTO.
## Product
Arabic-first, mobile-first SaaS for fuel companies with one or many stations. Goal: close shifts accurately, know cash, bank and book vs measured fuel, and review all movements. Not a consumer wallet, bank or pump controller.
## Scope
MVP: owner onboarding (company + first station atomically), memberships/invites, station switcher, tank/nozzle setup, opening balances, fuel prices, shift opening/closing, readings, payment allocation, tanker deliveries, physical stock readings, expenses, bank deposits, reconciliation, immutable audit, reports, alerts, exports, light/dark PWA.
Out of scope: real bank transfers, automatic pump hardware, payroll, tax filing, full procurement/accounts payable, native apps, subscription payments; design extension seams.
## Personas and acceptance
| ID | Requirement | Acceptance |
|---|---|---|
| P01 | Owner creates company | Exactly one company/station/membership on retry; incomplete setup cannot post |
| P02 | Station scope | Owner sees all own stations; assigned staff see only assigned stations; all view read-only for posting |
| P03 | Shift | Open per station, one active shift MVP; opening from prior approved nozzle reading; all active nozzles accounted for before submit |
| P04 | Meter sale | Delta and price snapshot server-calculated; collection breakdown equals total; approval posts stock + finance atomically |
| P05 | Tanker | Select tank and fuel, received volume, supplier and unique document ref; reject excess capacity; manager approves |
| P06 | Tank stock | Book vs measured, capacity, safe threshold and freshness; discrepancy recorded not hidden |
| P07 | Expense | Amount/category/receipt/shift; approval required; no negative cash without recorded exception policy |
| P08 | Deposit | Cash to bank clearing, verify against statement; no revenue change; reference and attachment |
| P09 | Close shift | Expected vs actual cash, variance and reason; manager approval and immutable close |
| P10 | Prices | Owner sets effective dated per station/fuel (company defaults optional); no retroactive edits; changes next shift |
| P11 | Staff | Expiring single-use invitation with station + role; revoke and audit |
| P12 | Transactions | Filter date, type, station, status; detail includes author, approver, quantities and reversals |
| P13 | Reports | Gross sales, payment splits, expense, cash, deposits, variance, liters per fuel; distinguish profit unavailable without COGS |
| P14 | Accessibility | RTL, 320px+, light/dark/system; 44px targets, zoom and screen reader |
| P15 | Connectivity | Draft while interrupted without posting; retry with idempotency; never claim success until server confirms |
## Plans
Phrase “bein sport” ambiguous: do not assume sports branding, subscription rules or provider plan. Use entitlement interface; MVP one configurable internal plan, no arbitrary limits/billing until owner approves pricing, station/user limits and provider. Existing hosting claim not verified.
## Product metrics
Pilot targets: >95% shift submissions complete without assistance, zero unexplained ledger imbalances, p95 online task response <2s on defined test conditions; measure before claims. Release gates in DELIVERY-QA.md.
## Decisions to approve
Shift topology (one vs concurrent), price changes midshift (MVP freeze), cash/digital split, permitted variance/approval thresholds, retention, local taxes, offline devices, initial balances, subscription model, support contacts. No actual customer identifiers in examples.
