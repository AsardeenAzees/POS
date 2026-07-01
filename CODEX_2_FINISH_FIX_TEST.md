# Codex Task 2 — Finish, Test, and Repair the POS

Read `AGENTS.md`, relevant `docs/`, and the current implementation.

Do not only review. Run the application, reproduce issues, edit code, migrations, tests, and configuration, and finish the MVP. Do not stop after a plan. Do not use GitHub or deploy. Ask only for credentials that cannot safely be mocked.

Verify and repair these end-to-end workflows:
1. Start local Supabase and web app
2. Sign in as owner, manager, cashier
3. Switch authorized branch/register
4. Create/edit/search product and scan barcode
5. Receive supplier stock
6. Adjust stock
7. Transfer stock and receive it
8. Open cashier shift
9. Complete cash sale and print/reprint invoice
10. Record manual bank transfer
11. Create and approve COD
12. Park/resume cart
13. Return/exchange
14. Close shift and view variance
15. Customer, reservation, availability request
16. Expire/cancel/collect reservation
17. Update delivery statuses
18. Record expense
19. View real dashboard/reports
20. Queue mock SMS without blocking checkout
21. Desktop/mobile responsiveness
22. Refresh protected routes without losing valid session
23. Prove Tenant A cannot access Tenant B

Required work:
- Run install, format, lint, typecheck, tests, database reset, RLS tests, build, and relevant Playwright tests.
- Inspect browser console, server logs, DB errors, and failed requests.
- Fix compile, runtime, migration, seed, RLS, session, routing, state, UX, accessibility, and data-integrity defects.
- Replace unfinished MVP placeholders with working implementations.
- Remove dead code and unnecessary dependencies when safe.
- Ensure loading, empty, error, success, and unauthorized states.
- Preserve form data after recoverable errors.
- Never show raw stack traces to users.
- Require confirmation and audit reason for high-risk actions.
- Verify totals and stock after voids/returns.
- Verify atomic/idempotent checkout.
- Verify SMS outbox is asynchronous.
- Make seed repeatable.
- Remove deprecated Turborepo warnings.
- Add regression tests for defects.

UI quality:
- Professional visual hierarchy
- Compact cashier layout
- Consistent spacing, typography, controls, statuses
- Responsive navigation
- Polished light/dark themes
- Keyboard-friendly POS
- Useful real dashboard
- Print-friendly invoices
- No fake report totals

Use local Supabase when available and mock SMS by default. Keep Text.lk production disabled without verified credentials/details.

Run and report actual results:
- `corepack pnpm format`
- `corepack pnpm lint`
- `corepack pnpm typecheck`
- `corepack pnpm test`
- Supabase reset/migrations/seeds
- database/RLS tests
- relevant Playwright tests
- `corepack pnpm build`

Final response:
1. Major defects fixed
2. Workflows verified
3. Exact start commands
4. Dev credentials
5. Tests/results
6. Remaining external config
7. Known limitations
