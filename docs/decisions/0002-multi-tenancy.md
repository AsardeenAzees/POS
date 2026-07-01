# ADR 0002: Multi-Tenancy and RLS

## Decision

Use shared PostgreSQL tables with `tenant_id` on every tenant-owned row and PostgreSQL Row Level Security for tenant isolation. Branch-scoped rows include `branch_id` where applicable.

## Rationale

Shared tables with tested RLS fit the expected tenant scale and allow centralized reporting, migrations, and operations while preserving strict isolation.

## Alternatives Considered

- Database per tenant: strong isolation but operationally heavy for small Sri Lankan retail tenants.
- Schema per tenant: more isolation than shared tables but higher migration and maintenance complexity.
- Application-only tenant filtering: unacceptable because it can fail open and does not protect direct database access paths.

## Consequences

Every tenant-owned table requires RLS tests. Server code must validate tenant membership and must not trust browser-supplied tenant IDs. Indexes and uniqueness rules must be tenant-scoped.
