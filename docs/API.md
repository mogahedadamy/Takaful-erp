# API v1 contract
Same-origin /api/v1, JSON, authenticated session. Route scope /companies/{companyId}/stations/{stationId}; verified server membership required. All writes Idempotency-Key UUID (scoped actor+tenant+operation), request hash mismatch 409; retry identical key returns original result, not duplicate. Optimistic version field, stale=409. DB transaction for posting. Client never submits authoritative calculated total.
## Endpoints
| Method/path (relative station scope unless noted) | Request | Result |
|---|---|---|
| POST /onboarding (global) | companyName,stationName | companyId,stationId |
| GET /companies/{id}/stations | cursor | scoped list |
| POST /companies/{id}/stations | name,code | stationId |
| GET /dashboard | dateFrom,dateTo | grossSales,cash,bank,liters,asOf |
| POST /shifts | businessDate,openingCash | shiftId,version |
| POST /shifts/{id}/readings | nozzleId,closingReading,payments[],version | readingId,computed preview |
| POST /shifts/{id}/submit | version | SUBMITTED |
| POST /shifts/{id}/approve | version,countedCash,varianceReason | CLOSED,journalRefs |
| POST /deliveries | tankId,receivedLiters,supplier,documentRef | draftId |
| POST /measurements | tankId,measuredLiters,measuredAt | measurementId,variance |
| POST /expenses | shiftId,category,amount,attachmentId | draftId |
| POST /deposits | shiftId,accountId,amount,reference,attachmentId | draftId |
| POST /{kind}/{id}/approve | version | postedId |
| POST /deposits/{id}/verify | statementRef,version | journalId |
| POST /transactions/{id}/reverse | reason,version | reversalId |
| GET /transactions | from,to,type,status,cursor,limit | items,nextCursor |
| POST /prices | fuelId,unitPrice,effectiveAt | versionId |
| POST /companies/{id}/invites | email,role,stationIds | inviteId (deliver securely) |
| POST /invites/redeem (global) | token | membershipId |
## Contract examples
Decimal strings in API: {"closingReading":"100125.125","payments":[{"method":"cash","amount":"200250.00"}],"version":3}. Server derives opening/price and validates exact split.
Success 201 {"data":{"id":"uuid","status":"DRAFT","version":1},"requestId":"uuid"}.
Error {"error":{"code":"STALE_VERSION","message":"تم تعديل السجل، حدّث البيانات","fields":{}},"requestId":"uuid"}.
HTTP 400 malformed, 401 unauthenticated, 403 forbidden (404 for inaccessible object), 409 conflict/replay mismatch, 422 validation, 429 rate limit, 503 retryable. No stack traces or cross-tenant existence leakage.
## Contract governance
Create executable OpenAPI 3.1 and Zod schemas before implementation; schema tests, typed generated client, versioned enums, pagination bounded 100, stable order by occurred_at/id. No silent breaking changes. All-view dashboard read-only, aggregate only authorized stations. Receipt upload uses short-lived scoped URL then finalize/scan. Async operations expose status; unknown result recovered by idempotency key. No real bank API in MVP.
