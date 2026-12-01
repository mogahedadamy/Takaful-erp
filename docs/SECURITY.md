# Security, RBAC, defensive red team
## Trust model
Browser untrusted. Derive actor from verified session; tenant membership and station assignment server + RLS on every request. Never trust client tenant_id, role, price, calculated amounts or author. Public repo: no secrets, actual customers, wallet IDs, tokens or screenshots with PII. Managed auth + MFA for owner/managers; verified email, rate limits, password reset and session revoke. HttpOnly Secure SameSite cookies, CSRF/origin validation for writes, strict CSP, TLS, safe redirects, no raw HTML.
## RBAC
| Capability | Owner | Manager assigned | Supervisor/accountant assigned |
|---|---|---|---|
| Company all stations read | yes | no | no |
| Manage stations/prices/team | yes | no | no |
| Read station | yes | yes | yes |
| Draft readings/delivery/expense/deposit | yes | yes | yes |
| Approve/post/reverse | yes* | yes* | no |
| Close shift | yes* | yes* | submit only |
| Export station | yes | yes scoped | restricted |
| Billing/tenant deletion | owner reauth | no | no |
* Maker/checker separation for material movements; owner-only company needs documented second approver or explicit audited exception policy before pilot. Never allow ordinary manager to grant owner. Platform support separate from tenant owner; no standing cross-tenant access; break-glass with consent, time limit, audit.
## RLS
Enable and FORCE where appropriate on every tenant-owned table, deny by default. Policies check active membership and station scope with indexed helpers. Explicit WITH CHECK for INSERT/UPDATE. Ledger deny direct writes; controlled narrowly granted posting routines, fixed search_path, schema-qualified tables, validate identity from auth context; no service-role key on browser. Protect membership/invite mutations and storage paths equivalently. Test actual authenticated DB roles, not only admin. Composite foreign keys enforce tenant boundaries.
## Invites & attachments
High entropy random token, store hash only, single-use expiry (24h proposed), role/station/email binding, transactional redemption, revocation. No invite token in logs or referrer. Private bucket, scoped keys, authorized short-lived signed URLs, file size/type/content verification, malware scanning/quarantine, no executable uploads.
## Red team verification matrix (authorized staging only)
| Risk | Test | Pass |
|---|---|---|
| BOLA/IDOR | Tenant B tries A UUID via API, RLS, export, receipt | no data or mutation |
| Privilege escalation | Staff changes role, station, price, invites self | denied |
| Replay/double click | Repeat same key, parallel approval | one journal/movement |
| Race stock | Two sales consume same remaining stock | no negative, conflict |
| Fraud | Negative liters, retro price, altered DTO amount, forged ref | reject/audit |
| XSS/CSV injection | HTML in name and formula-like export cells | escaped/safe export |
| Invite abuse | expired, revoked, reused, wrong email, concurrent | reject |
| Session abuse | revoked membership, CSRF, stale token | denied |
| Storage | direct object access, wrong tenant, disguised file | deny/quarantine |
| Availability | slow network/retries/connection pool saturation | bounded failure and recovery |
| Backup | restore to isolated environment | invariants and RPO/RTO evidenced |
## Blue team
Structured redacted logs correlation_id, auth failures, RLS denials, repeated conflict, outbox lag, cash/stock variance; alert on abnormal patterns. Secret scanning, dependency/SAST, code review, SBOM, least privilege CI, no production data in test. Threat model update each feature. P0 critical/isolation/ledger defects block release; high severity fixed or formal exception; independent retest. Security contact must be configured before launch; private vulnerability disclosure, no secrets in public issues. No assertion of completed penetration test.
