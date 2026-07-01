# Codex Task 1 — Build the Complete POS MVP

Read `AGENTS.md` and the relevant files under `docs/`, then implement the complete production-oriented MVP in the existing monorepo.

## Execution rules
- Do not stop after a plan. Make a short internal plan, then execute it.
- Work autonomously until the MVP is runnable and tested.
- Ask only for a truly external blocker such as a missing account credential.
- Do not ask for approval module by module.
- Do not use GitHub, deploy, or publish.
- Do not add real secrets.
- Keep the final response concise.
- Prefer a working vertical slice over unfinished abstractions.

## Build now

### Foundation and security
- Local Supabase configuration, migrations, seed data, generated types
- Authentication, protected routes, session handling
- Multi-tenant isolation with tested RLS
- Dynamic branches and registers
- Roles: owner, administrator, manager, cashier, inventory officer, accountant, delivery staff
- Branch assignments and server-side permission checks
- Append-only audit logs
- Safe environment validation

### Professional UI
- Responsive desktop/tablet/mobile shell
- Sidebar, mobile drawer, header, branch/register/user/theme controls
- Light/dark themes
- Database-backed dashboard
- Reusable tables, filters, pagination, forms, dialogs, badges, skeletons, toasts
- English UI with Tamil/Sinhala translation structure
- Accessible keyboard navigation
- Friendly loading, empty, permission, and error states

### Products and inventory
- Categories, brands, units, products, optional variants, multiple barcodes
- Tenant-scoped SKU/barcode uniqueness
- Branch inventory and locations
- Immutable stock movement ledger and reconciled balances
- Adjustments, counts, damage/loss, low-stock thresholds
- Search, filters, pagination, create/edit
- Keyboard barcode scanning
- Branch transfers: draft, dispatched, received, partial, cancelled
- Prevent negative stock by default; permission-controlled override

### Suppliers and purchasing
- Suppliers and contacts
- Purchase orders and lines
- Draft, approved, partially received, received, cancelled
- Goods receiving with atomic inventory movements
- Duplicate supplier reference detection
- Printable purchase order and goods receipt

### POS and shifts
- Register setup
- Shift opening/closing, opening cash, cash movements, closing count, variance
- Fast POS for 1366×768 and tablets
- Product search, barcode capture, cart, quantity, discounts, customer/walk-in
- Park/resume cart
- Cash, manual bank transfer, COD
- Atomic idempotent checkout
- Persisted invoices and 58/80 mm print styles
- Sale history and reprint
- Controlled voids, returns, exchanges
- Manager authorization for configured limits

### Customers, reservations, COD, delivery
- Customers, Sri Lankan phone normalization, history, notes
- Notification consent/unsubscribe
- Availability requests
- Reservations with configurable expiry, default 48 hours
- Reserved stock protection, collection, cancellation, expiry, override
- COD statuses: pending_review, awaiting_customer_confirmation, approved, preparing, ready_for_dispatch, out_for_delivery, delivered, rejected, cancelled, failed_delivery
- Delivery address, distance estimate, editable delivery fee
- Internal delivery assignment and manual status history
- No live tracking

### Expenses and reports
- Expense categories and entries
- Reports: daily sales, branch, cashier, payment method, discounts, returns, voids, expenses, shift variance, top products, low stock, stock valuation/movements, purchasing, customers, reservations, COD
- CSV export and print-friendly views

### SMS architecture
- Notification model and outbox
- SMS provider interface and mock provider
- Text.lk adapter skeleton based only on verified docs
- Global, tenant, and event enable/disable
- Templates, variable validation, consent
- queued, processing, sent, delivered, failed, cancelled
- bounded retry, idempotency, duplicate prevention
- sanitized provider logs and budget settings
- Never block checkout
- Keep production sending disabled when verified Text.lk details are incomplete

### PWA, offline, hardware
- Installable PWA
- Safe static caching
- Online/offline indicator
- IndexedDB queue for restricted offline sales
- Device/register ID, idempotency, unsynced count, retry, conflict UI
- No silent loss
- Last-sync timestamp
- Browser printing
- Keyboard-wedge scanners
- Interfaces for future Electron, ESC/POS, cash drawer

### Backup/export
- PostgreSQL backup/restore documentation
- Tenant CSV/JSON emergency export
- Future Google Drive/Sheets adapter boundaries
- Google Sheets must not be the operational database

## Local environment
- Detect Docker and Supabase CLI.
- When available: start local Supabase, apply migrations, seed data, create dev users, run RLS tests.
- When unavailable: complete all code/migrations/tests/setup scripts, document exact commands, and do not pretend DB tests ran.

## Demo tenant
Seed a fictional Sri Lankan bookshop with 3 branches, registers, role-based users, realistic products, suppliers, customers, stock, purchases, expenses, reservations, COD orders, and sales. Use fictional data only. Document dev-only credentials.

## Engineering rules
- Strict TypeScript; no undocumented `any`
- Zod at trust boundaries
- Domain logic outside React components
- Money as integer minor units plus ISO currency
- UUIDs and timezone-aware timestamps
- Migrations only
- Atomic operations and idempotency
- RLS on every tenant-owned table
- Useful indexes
- No browser-exposed service-role/provider secrets
- Tests for permissions, RLS, totals, stock, checkout, returns, reservations, status transitions, idempotency, and outbox
- Playwright tests for owner, manager, and cashier journeys

## Validate
Run and fix:
- `corepack pnpm format`
- `corepack pnpm lint`
- `corepack pnpm typecheck`
- `corepack pnpm test`
- database/RLS tests
- relevant Playwright tests
- `corepack pnpm build`

Start the app and inspect core workflows for runtime errors.

## Done only when
- App builds
- Auth and role-based routes work
- Seeded products appear
- Stock can be received, adjusted, transferred, sold, returned, reserved
- Cashier can open shift and complete sale
- Invoices view/print
- Reports use persisted data
- COD/delivery works
- Notifications enter outbox
- UI is responsive and professional
- Setup and dev credentials are documented

Final response:
1. Implemented
2. Start commands
3. Dev credentials
4. Tests actually run
5. Remaining external setup
6. Known limitations
