# Roadmap

Each phase requires approval before implementation. Work on one phase at a time.

## Phase 0: Architecture and Documentation

- Entry: Empty or documentation-only local project folder.
- Deliverables: Architecture, requirements, database, security, UI/UX, testing, integrations, roadmap, and decision records.
- Tests: Verify requested documentation files exist and are internally consistent.
- Exit: User approves Phase 0 documentation.

## Phase 1: Local Monorepo Foundation

- Entry: Approved Phase 0.
- Deliverables: pnpm workspace, Turborepo, base app/package structure, strict TypeScript, lint/format/test/build scripts.
- Tests: Format, lint, typecheck, unit test command, build command.
- Exit: Local foundation runs without application features.

## Phase 2: Supabase Database, Authentication, Tenancy, and RLS

- Entry: Phase 1 checks pass.
- Deliverables: Supabase local setup, migrations for tenancy/auth mapping, membership, roles, permissions, RLS test harness.
- Tests: RLS isolation tests and permission tests.
- Exit: Tenant-owned data is protected by tested RLS.

## Phase 3: Design System and Application Shell

- Entry: Phase 2 complete.
- Deliverables: Responsive shell, navigation, auth screens, tenant/branch/register context, localization scaffold.
- Tests: Component and basic E2E shell tests.
- Exit: Protected shell works with permission-aware navigation.

## Phase 4: Products and Inventory

- Entry: Shell and RLS ready.
- Deliverables: Product catalog, categories, brands, units, variants, barcodes, branch inventory, stock ledger.
- Tests: Domain, RLS, and inventory movement tests.
- Exit: Stock changes occur only through immutable movements.

## Phase 5: Suppliers and Purchasing

- Entry: Inventory foundation complete.
- Deliverables: Suppliers, purchase orders, receiving, inventory updates.
- Tests: Receiving transaction and permission tests.
- Exit: Received goods update inventory through ledger records.

## Phase 6: Cashier Shifts and POS

- Entry: Products and inventory ready.
- Deliverables: Shifts, cart, checkout, cash/manual bank transfer/COD, receipts, barcode scanner support.
- Tests: Checkout atomicity, payment, stock, receipt, and E2E POS tests.
- Exit: Authorized cashier can complete sales safely.

## Phase 7: Returns, Exchanges, and Expenses

- Entry: POS sales complete.
- Deliverables: Returns, exchanges, controlled voids, refunds, manager discounts, expenses.
- Tests: Compensating record and authorization tests.
- Exit: Finalized sales remain immutable.

## Phase 8: Customers, Reservations, COD, and Delivery

- Entry: POS and returns stable.
- Deliverables: Customers, purchase history, reservations, product requests, COD, delivery assignment and status.
- Tests: Reservation expiry, delivery permission, and customer privacy tests.
- Exit: Customer and delivery workflows are operational.

## Phase 9: Text.lk SMS

- Entry: Notification outbox design implemented.
- Deliverables: SMS provider adapter, settings, consent checks, retry, budgets, sanitized logs.
- Tests: Mock provider, outbox state, duplicate prevention, and budget tests.
- Exit: SMS is asynchronous and cannot block checkout.

## Phase 10: Reports and Exports

- Entry: Core operational data complete.
- Deliverables: Reports, CSV/Sheets-oriented exports, emergency export paths.
- Tests: Report accuracy and authorization tests.
- Exit: Authorized users can export tenant-scoped data.

## Phase 11: PWA and Restricted Offline Support

- Entry: Checkout and sync boundaries stable.
- Deliverables: Installable PWA, IndexedDB queue, online/offline indicator, retry, conflict handling.
- Tests: Offline queue, idempotency, conflict, and no-loss scenarios.
- Exit: Restricted offline sale queue is explicit and recoverable.

## Phase 12: Hardware Preparation and Production Hardening

- Entry: MVP workflows complete.
- Deliverables: Hardware abstraction preparation, backup verification, rate limits, performance hardening.
- Tests: Performance, recovery, security, and regression checks.
- Exit: MVP is production-ready pending deployment decisions.

## Phase 13: Future Customer Website

- Entry: MVP approved for extension.
- Deliverables: Customer catalogue and ordering website design and implementation.
- Tests: Customer ordering, tenancy, catalog, and order flow tests.
- Exit: Customer website works without weakening POS boundaries.

## Phase 14: Future WhatsApp and OCR

- Entry: Integration roadmap approved.
- Deliverables: WhatsApp bot and OCR extension designs, then implementation if approved.
- Tests: Provider, consent, parsing, and review workflow tests.
- Exit: Future integrations operate through approved adapters.
