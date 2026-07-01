# Security

## Authentication

Supabase Authentication is the approved identity provider. Application authorization must be based on verified user identity, tenant membership, branch assignment, and role/permission checks.

## Authorization

- Every protected operation requires server-side authorization.
- PostgreSQL RLS is mandatory for tenant-owned data.
- Branch-scoped operations must check branch assignment or permission.
- Manager-only actions include controlled voids, restricted refunds, sensitive discounts, delivery fee overrides, and high-risk inventory adjustments.
- Browser-supplied tenant or branch IDs must be validated against server-side membership and assignment data.

## Threat Summary

Primary risks:

- Cross-tenant data access
- Unauthorized staff actions
- Direct stock manipulation
- Sale tampering after finalization
- Secret leakage to browser code
- SMS abuse or uncontrolled provider spend
- Duplicate checkout or notification retries
- Offline queue replay or conflict errors

Controls include RLS, server-side authorization, immutable ledgers, append-only audit events, idempotency keys, notification outbox state, budget controls, and explicit offline conflict handling.

## Audit

Sensitive actions must create append-only audit records, including actor, tenant, branch where applicable, action type, target reference, timestamp, and sanitized metadata. Audit records must not store provider secrets or sensitive raw payloads.

## Secrets

Service-role keys, provider credentials, and production secrets must never be exposed to browser code or committed to source. Phase 0 does not request or create production secrets.

## Rate Limits and Abuse Controls

Protected endpoints should have rate limits appropriate to action risk. SMS dispatch must support tenant-wide and event-level enable/disable settings, duplicate prevention, monthly budget warnings, and optional hard limits.

## Privacy

Customer data must be tenant-isolated. SMS consent and unsubscribe preferences must be respected before notification dispatch. Logs must be sanitized and should avoid unnecessary personal data.
