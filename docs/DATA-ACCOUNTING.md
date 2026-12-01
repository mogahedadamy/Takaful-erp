# Data model and accounting invariants
## Conventions
UUID PK; every tenant-owned table tenant_id NOT NULL; station-scoped tables station_id NOT NULL. Unique (tenant_id,id) and (tenant_id,station_id,id) enable composite FKs; prevent cross-tenant/station relationships at DB, not merely UI. UTC timestamptz, report Africa/Khartoum business day with explicit shift date. SDG numeric(20,2), volume numeric(20,3), unit price numeric(20,4); JSON decimal strings; Decimal arithmetic, round half-up to 2 decimals at sale line, accounting owner approves currency precision. No JS float for postings.
## Tables (logical)
companies(id,name,status,plan_id); profiles(user_id,display_name); memberships(tenant_id,user_id,role,status); station_assignments(tenant_id,station_id,user_id); stations(id,tenant_id,code,name,timezone,status); invites(token_hash,tenant_id,email,role,expires_at,used_at,revoked_at); invite_stations; fuel_products(code,name); tanks(station_id,fuel_id,capacity,safe_min,status); nozzles(station_id,tank_id,code,status,meter_max); price_versions(station_id,fuel_id,unit_price,effective_at,created_by); shifts(station_id,business_date,state,opened_by,closed_by,version); shift_price_snapshots(shift_id,fuel_id,price_version_id,unit_price); meter_readings(shift_id,nozzle_id,opening,closing,delta,version,state); sales(reading_id,liters,price,amount,journal_id); sale_payments(sale_id,method,amount,account_id); deliveries(tank_id,supplier,doc_ref,volume,state); measurements(tank_id,measured_liters,measured_at,method); inventory_movements(tank_id,source_type,source_id,signed_liters,posted_at,reversal_of); expenses(shift_id,category,amount,state,receipt_id); deposits(station_id,shift_id,bank_account_id,amount,ref,state); reconciliations(shift_id,expected_cash,counted_cash,variance,reason,state); accounts(tenant_id,station_id nullable,code,type,currency); journals(source_type,source_id,state,posted_at,reversal_of); journal_lines(journal_id,account_id,debit,credit); attachments(object_key,scan_state,sha256); audit_events(actor,action,target,correlation_id,occurred_at,redacted_diff); idempotency_keys(actor,operation,key,request_hash,result_ref); outbox(event_id,type,payload,state,attempts).
## State and constraints
Shift OPEN -> SUBMITTED -> APPROVED/CLOSED; reject returns OPEN with reason; reopen posted forbidden, corrections by reversal and replacement. Draft readings can update with version; posted reading immutable, unique approved reading per shift/nozzle; prior meter end must match opening. One active shift per station via partial unique index; freeze prices at open; no duplicate source posting. Lock shift/nozzles/tanks/accounts consistently in transaction; validate version/state, capacity and balances under lock; serialize and retry safely. Disable nozzles and tanks rather than delete historical entities.
## Formulas
Sold liters = closing - opening (reject negative; rollover/reset separate approved maintenance with old/new meter evidence).
Sale = liters * snapshot unit price; sum payment amounts = sale amount. Cash vs digital collection separate.
Book tank = opening + deliveries - sales + approved signed adjustments; no clamp to zero. Reject impossible negative or overfill pending manager investigation. Measured stock independently logged; variance = measured - book. Stock ratio = book/capacity, aggregate = sum book / sum capacity by fuel.
Expected cash = opening cash + cash sales + approved cash receipts - cash expenses - cash deposits +/- approved adjustments. Variance = counted - expected. Gross revenue = sales - sales reversals; operating expenses separate; net operating result before fuel cost/tax is NOT net profit. Bank deposit is asset movement, not income/expense.
## Double entry
| Event | Debit | Credit |
|---|---|---|
| Cash sale | cash | sales revenue |
| Digital sale | bank clearing | sales revenue |
| Confirmed digital settlement | bank | bank clearing |
| Expense cash | expense | cash |
| Cash deposit submitted/approved | deposit clearing | cash |
| Deposit verified | bank | deposit clearing |
| Opening balance | asset account | opening equity |
| Reversal | original credit accounts | original debit accounts |
Fuel receipts quantity ledger independent; cost valuation/COGS and payable policy not in MVP until accountant defines. Do not report gross margin. Every posted journal sum(debit)=sum(credit), each line one positive side, >=2 lines, currency same. Posting via privileged controlled function only; deferred constraint/transaction validation prevents partial journal. Posting and inventory atomic with audit/outbox. Immutable historical records, no DELETE/UPDATE posted; reversal references original and unique reversal guard. Opening balances require signed approval. Reconcile materialized summaries to ledger.
## Worked synthetic fixture
Opening tank 10,000 L; cash 100,000 SDG; 100.125 L × 2,000 = 200,250 SDG split 100,250 cash/100,000 digital. Tank 9,899.875 L. Expense 10,000 cash; deposit 50,000 -> cash 140,250; gross revenue still 200,250; bank/clearing 150,000 total. Actual cash 140,000 -> -250 variance. Physical measurement 9,895 -> -4.875 L variance. No silent adjustment.
## Migrations
001 identity & tenant; 002 station/inventory metadata; 003 shift/prices; 004 quantity movements & finance; 005 audit/outbox/idempotency; 006 RLS/functions/indexes; 007 reporting. Integration tests with two tenants and concurrent posting required before seed/pilot. Seed synthetic only.
