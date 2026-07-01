# Testing Strategy

## Unit Tests

Use Vitest for domain rules, utility functions, validation schemas, permission decisions, idempotency behavior, price calculations, stock movement rules, reservation expiry, and SMS dispatch decisions.

## Component Tests

Use React Testing Library for forms, tables, dialogs, POS controls, permission-aware UI states, validation feedback, and localization boundaries.

## Database and RLS Tests

Every tenant-owned table requires RLS tests covering:

- Same-tenant access allowed when authorized.
- Cross-tenant access denied.
- Branch-scoped access denied without assignment or permission.
- Service-controlled operations do not bypass business rules accidentally.

Database tests must cover constraints, indexes where behavior depends on uniqueness, idempotency keys, immutable ledger behavior, and transaction boundaries.

## Integration Tests

Integration tests should cover checkout transaction flow, purchase receiving, returns and voids, notification outbox processing, SMS mock provider behavior, export jobs, and offline sync retry paths.

## End-to-End Tests

Use Playwright for critical workflows:

- Login and tenant context selection.
- Open shift and complete sale.
- Return or void with manager approval.
- Receive purchase order into inventory.
- Create reservation and process expiry behavior.
- Queue offline sale and sync it.

## Performance and Reliability

Test common tenant scale: under 10,000 products, 100-200 sales per day, dynamic branches/registers, and 1-20+ staff. Checkout and product search should remain responsive under expected data volume.

## Required Checks

Before completion reports, run format, lint, typecheck, tests, and build. Failing checks must be reported and fixed or explicitly left as blockers; they must not be hidden, weakened, or skipped.
