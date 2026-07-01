# Architecture

## System Context

The POS is a multi-tenant SaaS built as a pnpm workspace with Turborepo. The primary application is a Next.js App Router web app using strict TypeScript, React, Tailwind CSS, shadcn/ui, React Hook Form, Zod, TanStack Query, and next-intl-ready localization.

Supabase provides PostgreSQL, Authentication, Storage, and Edge Functions where appropriate. PostgreSQL Row Level Security is the mandatory tenant isolation boundary.

## Module Boundaries

- Web UI: route layouts, forms, tables, POS interaction screens, and browser receipt printing.
- Domain layer: sales, inventory, purchasing, reservations, delivery, SMS decisions, permissions, and audit rules.
- API/server layer: validates identity, tenant membership, branch access, permissions, idempotency, and transactions.
- Database layer: tenant-owned tables, RLS policies, constraints, indexes, immutable ledgers, and migrations.
- Integration layer: Text.lk provider adapter, future WhatsApp adapter, export adapters, and backup/export jobs.
- Offline layer: IndexedDB queue, device metadata, local sale snapshots, sync state, retry, and conflict handling.

Business logic must stay outside React components. UI code must never directly change stock.

## Data Flows

- Checkout: UI submits sale intent to server; server validates authorization, idempotency, prices, payment state, and stock rules; database transaction writes sale, payment, stock movements, audit events, and notification outbox entries atomically.
- Inventory: all stock changes are represented as immutable stock movements. Current stock is derived or maintained only from controlled transaction paths.
- Notifications: events write to an outbox. Workers or Edge Functions process messages asynchronously through provider adapters.
- Offline sales: register stores queued sale intents in IndexedDB with device ID, register ID, idempotency key, unsynced counter, and last-sync timestamp.

## Deployment Concept

Phase 0 does not deploy anything. The intended production shape is a hosted Next.js app connected to Supabase services, with server-side secrets stored outside browser code. Backups and emergency exports must be designed before production launch.

## Extension Points

- Customer website reuses tenant/product/customer/order boundaries.
- WhatsApp, OCR, AI assistants, and voice assistants reuse integration and domain APIs.
- Card terminals, ESC/POS, cash drawers, and Electron packaging reuse checkout and hardware abstraction boundaries.
- Delivery pricing and live tracking extend the delivery module without changing finalized sales.

## Non-Negotiable Rules

- Never trust a browser-supplied tenant ID without server validation.
- Every protected operation requires server-side authorization.
- External provider secrets stay server-side.
- SMS delivery must not block checkout.
- Future clients must reuse the same domain/API boundaries.
