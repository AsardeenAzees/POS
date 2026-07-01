# Database Design

## Data Principles

- Every tenant-owned row has `tenant_id`.
- Branch-scoped rows have `branch_id` where applicable.
- Use UUID primary keys.
- Use timezone-aware timestamps.
- Store money as integer minor units plus ISO currency code.
- Database changes must be made through migrations.
- Tenant isolation must be enforced with PostgreSQL RLS and tested.

## Core Entity Groups

- Tenancy: tenants, tenant settings, memberships, roles, permissions.
- Organization: branches, registers, register devices, branch assignments.
- Catalog: products, categories, brands, units, variants, barcodes.
- Inventory: branch inventory balances, stock movements, stock counts, adjustments, transfers.
- Purchasing: suppliers, purchase orders, purchase order lines, goods receipts.
- Sales: shifts, sales, sale lines, payments, discounts, voids, returns, exchanges, receipts.
- Customers: customers, consent preferences, unsubscribe preferences, purchase history.
- Delivery and COD: delivery assignments, delivery statuses, delivery fees, COD payment state.
- Reservations and requests: reservations, expiry policy, product-availability requests.
- Finance: expenses and expense categories.
- Notifications: outbox messages, SMS settings, SMS attempts, provider message metadata.
- Audit: append-only audit events.
- Exports and backup: export jobs, emergency export metadata, backup metadata.

## Relationships

Tenant is the root ownership boundary. Branches, staff assignments, products, customers, sales, inventory, purchasing, notifications, and audit records are tenant-owned. Registers belong to branches. Sales belong to branches, registers, shifts, and optionally customers. Inventory movements reference products, branches, source documents, and movement reasons.

## Constraints and Indexes

- Unique tenant-scoped natural identifiers, such as SKU, barcode, register code, and branch code, should include `tenant_id`.
- Foreign keys must preserve tenant ownership and branch consistency.
- Stock movements are append-only after creation.
- Finalized sale records are immutable except for system-controlled status transitions that do not rewrite financial truth.
- High-use queries need indexes by `tenant_id`, `branch_id`, status, timestamps, SKU/barcode, and source document identifiers.
- Retryable operations must store idempotency keys with a uniqueness constraint scoped to tenant and operation type.

## Transaction Boundaries

Single database transactions are required for:

- Checkout, payment recording, stock movement creation, audit event creation, and notification outbox insertion.
- Goods receiving and inventory movement creation.
- Stock transfer issue/receive state transitions.
- Returns, refunds, exchanges, and void compensations.
- Manager-approved discounts and audit records.

## RLS Overview

RLS policies must check authenticated user membership in the tenant and required branch access where applicable. Browser-supplied `tenant_id` is not trusted as proof of access. Service-role access is reserved for server-controlled operations and must not be exposed to browser code.

RLS tests are required for each tenant-owned table before the table is considered complete.
