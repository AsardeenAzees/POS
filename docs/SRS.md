# Software Requirements Specification

## Product Goal

Build a production-oriented, multi-tenant cloud retail POS SaaS for Sri Lankan businesses. The first use case is a bookshop, while the product must remain configurable for stationery, textile, electronics, jewellery, and similar retail businesses.

Initial tenant scale:

- Dynamic branches and registers
- Under 10,000 products
- About 100-200 sales per day
- Usually one cashier per branch, while supporting more
- About 1-20+ staff
- Initial currency: LKR
- English first, with architecture ready for Tamil and Sinhala

## Actors

- Business owner: configures tenant settings, branches, staff, reports, and policies.
- Manager: approves sensitive actions, manages inventory and purchasing, reviews reports.
- Cashier: operates POS, shifts, sales, returns, reservations, and receipts.
- Inventory staff: handles stock counts, transfers, adjustments, receiving, and low-stock follow-up.
- Delivery staff: receives internal delivery assignments and updates statuses.
- Customer: purchases, reserves items, requests product availability, receives SMS where consent allows.
- System administrator: maintains platform operations without bypassing tenant isolation.

## Functional Requirements

The MVP must support:

1. Multi-tenant business onboarding.
2. Dynamic branches, registers, and cashier shifts.
3. Staff, roles, permissions, and branch assignments.
4. Products, categories, brands, units, optional variants, and barcodes.
5. Branch-level inventory and immutable stock ledger.
6. Stock adjustments, counts, low-stock alerts, and branch transfers.
7. Suppliers, purchase orders, and goods receiving.
8. Customers and purchase history.
9. POS sales with cash, manual bank transfer, and COD.
10. Returns, exchanges, controlled voids, and manager-approved discounts.
11. Expenses.
12. Reservations with configurable expiry, defaulting to 48 hours.
13. Product-availability requests.
14. Internal delivery assignment and manually updated statuses.
15. Manual or distance-informed delivery fee with authorized override.
16. Reports and exports.
17. Append-only audit logs.
18. Text.lk SMS through a provider adapter.
19. Tenant-wide and event-level SMS enable/disable settings.
20. Consent and unsubscribe preferences.
21. Browser receipt printing.
22. Keyboard-mode barcode scanners.
23. Installable PWA and restricted offline sale queue.
24. Automated database backup plus Google Drive/Sheets emergency exports.

## Non-Functional Requirements

- Tenant isolation must be enforced with tested PostgreSQL RLS.
- Protected operations require server-side authorization.
- Checkout, payment recording, and inventory movements must be atomic.
- Finalized sales are immutable; corrections use voids, returns, refunds, or compensating records.
- Retryable operations must use idempotency keys.
- External notifications must use an outbox and must not block checkout.
- Money must be stored as integer minor units plus ISO currency code.
- UUID primary keys and timezone-aware timestamps are required.
- Browser code must never receive service-role or provider secrets.
- The application must be responsive, installable as a PWA, and usable on common POS desktop/tablet layouts.
- Offline support is restricted to queued sales with explicit conflict handling, not a fully distributed offline system.

## Core Workflows

- Tenant onboarding: create business, initial owner, default settings, first branch, and first register.
- POS sale: open shift, scan/search products, apply authorized discounts, accept supported payment, commit sale and stock movements atomically, print receipt, queue SMS if enabled.
- Returns and voids: validate permission, reference original sale, create compensating records, update inventory through stock movements, audit the action.
- Purchasing: create supplier, create purchase order, receive goods, update branch inventory through stock movements.
- Reservations: reserve stock or mark pending policy outcome, apply expiry, notify customer if enabled.
- Offline sale queue: capture sale with device/register/idempotency metadata, show unsynced count, retry manually, resolve conflicts explicitly.

## Acceptance Criteria

- A tenant cannot read or mutate another tenant's data through any protected path.
- Inventory quantities can be explained from immutable stock movements.
- Finalized sales are never edited directly.
- Checkout remains successful even if SMS dispatch is delayed or unavailable.
- Sensitive actions produce audit records.
- Sri Lankan LKR defaults are present while preserving future currency and localization paths.

## Exclusions

Future-only capabilities are excluded from MVP implementation but must have extension points: customer catalogue website, WhatsApp Business bot, Tamil/Sinhala/English OCR, AI chatbot and voice assistant, live driver tracking, weather/fuel-based delivery pricing, card-terminal integration, advanced fraud scoring, demand forecasting, Electron packaging, ESC/POS, and cash-drawer local bridge.
