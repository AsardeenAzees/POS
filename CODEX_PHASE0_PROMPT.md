# Codex Phase 0 — POS Architecture Bootstrap

Act as the principal software architect for this local project.

## Operating rules

- Work only inside the currently selected `POS` folder.
- Local development only: no GitHub, remote repository, cloud task, deployment, or publishing.
- Do not install dependencies or scaffold application code in this task.
- Do not request or create production secrets.
- Inspect only relevant files.
- Keep documents concise and avoid repeating the same information.
- Ask questions only when a decision genuinely blocks the architecture.
- Stop after completing Phase 0.

## Product goal

Design a production-oriented, multi-tenant cloud retail POS SaaS that can later
be sold to multiple Sri Lankan businesses.

Initial use case: bookshop. The design must also remain configurable for
stationery, textile, electronics, jewellery, and similar retail businesses.

Expected initial scale per business:

- Dynamic branches and registers
- Under 10,000 products
- About 100–200 sales per day
- Usually one cashier per branch, while supporting more
- About 1–20+ staff
- Initial market: Sri Lanka
- Initial currency: LKR
- English first; architecture ready for Tamil and Sinhala

## Approved technical direction

- pnpm workspace and Turborepo
- Next.js App Router, React, strict TypeScript
- Tailwind CSS and shadcn/ui
- React Hook Form, Zod, TanStack Query
- next-intl-ready localization
- Supabase PostgreSQL and Authentication
- PostgreSQL Row Level Security
- Supabase Storage and Edge Functions where appropriate
- Vitest, React Testing Library, Playwright
- Installable PWA
- IndexedDB for restricted offline support

## MVP capabilities

1. Multi-tenant business onboarding
2. Dynamic branches, registers, and cashier shifts
3. Staff, roles, permissions, and branch assignments
4. Products, categories, brands, units, optional variants, and barcodes
5. Branch-level inventory and immutable stock ledger
6. Stock adjustments, counts, low-stock alerts, and branch transfers
7. Suppliers, purchase orders, and goods receiving
8. Customers and purchase history
9. POS sales, cash, manual bank transfer, and COD
10. Returns, exchanges, controlled voids, and manager-approved discounts
11. Expenses
12. Reservations with configurable expiry, default 48 hours
13. Product-availability requests
14. Internal delivery assignment and manually updated statuses
15. Manual or distance-informed delivery fee with authorized override
16. Reports and exports
17. Append-only audit logs
18. Text.lk SMS through a provider adapter
19. Tenant-wide and event-level SMS enable/disable settings
20. Consent and unsubscribe preferences
21. Browser receipt printing
22. Keyboard-mode barcode scanners
23. Installable PWA and restricted offline sale queue
24. Automated database backup plus Google Drive/Sheets emergency exports

## Future-only capabilities

Do not implement now, but preserve extension points for:

- Customer catalogue and ordering website
- WhatsApp Business bot
- Tamil/Sinhala/English OCR
- AI chatbot and voice assistant
- Live driver tracking
- Weather/fuel-based delivery pricing
- Card-terminal integration
- Advanced fraud scoring
- Demand forecasting
- Electron desktop packaging
- ESC/POS and cash-drawer local bridge

## Mandatory architecture rules

- Every tenant-owned row has `tenant_id`.
- Branch-scoped rows have `branch_id` where applicable.
- Enforce tenant isolation with tested PostgreSQL RLS.
- Never trust a browser-supplied tenant ID without server validation.
- Never expose service-role or provider secrets to browser code.
- Use UUID primary keys and timezone-aware timestamps.
- Store money as integer minor units plus ISO currency code.
- Maintain inventory through immutable stock movements.
- Do not directly edit finalized sales.
- Voids, refunds, and returns create compensating records.
- Checkout, payment, and inventory updates must be atomic.
- Retryable operations use idempotency keys.
- External notifications use an outbox.
- Text.lk stays behind an SMS provider interface.
- SMS delivery must not block checkout.
- Business logic stays outside React components.
- UI code never changes stock directly.
- Every protected operation requires server-side authorization.
- Sensitive actions create audit records.
- Future customer and Electron clients reuse the same domain/API boundaries.

## Offline boundary

The MVP is not a fully distributed offline system.

Plan for:

- IndexedDB queue
- Online/offline indicator
- Unsynchronized transaction counter
- Device ID, register ID, and idempotency key
- Manual retry and explicit conflict handling
- No silent loss of queued sales
- Optional restriction to one offline-enabled register per branch
- Clear last-sync timestamp for local snapshots

## Text.lk boundary

- Provider adapter interface and development mock
- Credentials kept server-side
- Tenant and event-level enable/disable controls
- Queued, processing, sent, delivered, failed, and cancelled states
- Duplicate prevention and bounded exponential retry
- Provider message ID and sanitized logs
- Monthly budget warnings and optional hard limits
- Do not invent undocumented Text.lk endpoints, fields, callbacks, or errors
- Record missing API information as unresolved

## Create only these files

- `AGENTS.md`
- `docs/SRS.md`
- `docs/ARCHITECTURE.md`
- `docs/DATABASE.md`
- `docs/SECURITY.md`
- `docs/UI_UX.md`
- `docs/ROADMAP.md`
- `docs/TESTING.md`
- `docs/integrations/textlk.md`
- `docs/integrations/whatsapp-future.md`
- `docs/decisions/0001-stack.md`
- `docs/decisions/0002-multi-tenancy.md`
- `docs/decisions/0003-inventory-ledger.md`
- `docs/decisions/0004-notification-outbox.md`

Do not create placeholder application source files.

## Documentation ownership

- `SRS.md`: scope, actors, functional requirements, non-functional
  requirements, workflows, acceptance criteria, exclusions
- `ARCHITECTURE.md`: system context, modules, boundaries, data flows,
  deployment concept, future extension points
- `DATABASE.md`: entities, relationships, tenancy fields, indexes,
  constraints, transaction boundaries, RLS overview
- `SECURITY.md`: authentication, authorization, threat summary, audit,
  secrets, rate limits, privacy
- `UI_UX.md`: responsive shell, POS interaction principles, accessibility,
  themes, localization readiness
- `ROADMAP.md`: phases and acceptance gates
- `TESTING.md`: unit, component, database/RLS, integration, E2E, performance
- Integration docs: provider contracts and unresolved details
- Decision records: concise decision, rationale, alternatives, consequences

Avoid duplicating requirements between documents; link to the owning document.

## AGENTS.md must require

- Read relevant documentation before edits.
- Work on one approved roadmap phase at a time.
- Do not implement unrelated features.
- Strict TypeScript; no undocumented `any`.
- Database changes only through migrations.
- RLS tests for tenant-owned tables.
- Business logic outside React components.
- Tests for domain rules, permissions, and regressions.
- Run format, lint, typecheck, tests, and build.
- Never hide, weaken, or skip failing checks.
- Never expose secrets.
- Keep final reports concise.
- Do not use GitHub unless explicitly requested later.

## Required roadmap

0. Architecture and documentation
1. Local monorepo foundation
2. Supabase database, authentication, tenancy, and RLS
3. Design system and application shell
4. Products and inventory
5. Suppliers and purchasing
6. Cashier shifts and POS
7. Returns, exchanges, and expenses
8. Customers, reservations, COD, and delivery
9. Text.lk SMS
10. Reports and exports
11. PWA and restricted offline support
12. Hardware preparation and production hardening
13. Future customer website
14. Future WhatsApp and OCR

Each phase must have entry conditions, deliverables, tests, and exit criteria.

## Process

1. Inspect the current folder.
2. Do not overwrite unrelated existing files.
3. Present a short plan.
4. If there is no conflict, create the requested documentation.
5. Verify that all requested files exist and are internally consistent.
6. Do not scaffold or install anything.
7. Stop and wait for approval.

## Final response

Keep it under 400 words and include only:

1. Files created
2. Key decisions
3. Unresolved blockers, maximum five
4. Recommended Phase 1 prompt
