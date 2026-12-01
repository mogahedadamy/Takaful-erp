# Architecture — long-term growth and safe evolution
## ADR-001: modular monolith (proposed)
Next.js App Router + strict TypeScript, Tailwind and semantic tokens, Zod, managed PostgreSQL + Supabase Auth, Vercel initially. Pin supported compatible versions and commit lockfile during bootstrap; validate limits, region, latency, pricing and backup capability before commitment. Avoid distributed transactions and microservices until load/ownership demands extraction.
## Dependency direction
Presentation -> application use cases -> domain; infrastructure implements domain ports; composition root wires implementations. Server-only auth/database modules never imported into client. Features expose explicit public interfaces; no deep cross-feature imports. Cross-module posting via application transaction orchestrator.
```
src/
  app/(auth)/, (workspace)/, api/v1/
  modules/{identity,tenancy,stations,shifts,sales,inventory,finance,reporting,notifications}/
    domain/{entities,value-objects,policies,ports}/
    application/{commands,queries,dto}/
    infrastructure/{repositories,mappers}/
    presentation/{components,hooks,schemas}/
  shared/{ui,design-tokens,errors,observability}
  server/{auth,db,composition}
supabase/migrations/
tests/{unit,integration,e2e,security}
public/brand/
```
## OOP and SOLID
Use value objects Money, Liters, MeterReading; immutable domain entities with explicit state transitions; domain services for pricing/closing; repository interfaces at boundaries; inject dependencies via constructors, no global singleton mutable state; composition over inheritance. Pure functions for arithmetic and reducers; React components functional, not forced classes. Avoid generic BaseRepository and god services. Application transaction owns unit of work; repositories do not independently commit. DTOs validate at boundary; separate persistence from presentation.
## Rules
300 LOC target, 450 hard ceiling for authored source (including comments/blank lines), split by behavior not arbitrary chunks. Generated types/lockfiles and migrations requiring atomicity exempt via documented review. Functions target <=40 lines; complexity target <=10. No giant page or mega hook. Strict no implicit any, no unsafe casts, no circular dependency, no unreviewed new dependency.
## Runtime
Browser -> same-origin authenticated API -> application -> DB transaction under least-privileged role + RLS -> commit -> outbox -> notification/report workers. Use direct DB connection pool transaction or a single hardened RPC, never multiple REST calls for atomic writes. Use read-only paginated projections and indexes; no tenant shared caches; key by tenant/station/permission; invalidate after posting.
## Evolution
Version API and events; expand/backfill/contract migrations; compatible old/new deployments; feature flags server evaluated; outbox retry dedupe; no breaking schema rollout with app rollback. Start single primary, pool connections, scale stateless web horizontally, introduce read replicas only for stale-tolerant reports. Partition heavy audit tables after measurement. No automatic sharding.
## ADR decision log
001 modular monolith; 002 PostgreSQL authoritative immutable ledger; 003 PWA online posting, offline drafts; 004 auth managed, authorization DB+server; 005 decimal strings across JSON; 006 plan entitlements independent of RBAC; 007 deployment expand-contract. All proposed until CTO signs; document alternatives, consequences, rollback and owner per ADR.
