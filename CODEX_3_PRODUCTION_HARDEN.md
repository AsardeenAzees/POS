# Codex Task 3 — Production Readiness

Bring the completed POS MVP to release-candidate quality without adding major new scope.

Read `AGENTS.md`, relevant `docs/`, and inspect the current implementation. Execute the work; do not return only a checklist. Do not deploy or use production secrets.

Security:
- Recheck RLS and authorization
- Test tenant/branch isolation
- Ensure no service-role/SMS secret reaches client bundles
- Add practical security headers and CSP
- Rate-limit sensitive/public/integration endpoints
- Validate/sanitize input and uploads
- Mask sensitive customer details by permission
- Audit financial and security actions
- Ensure logs contain no tokens/passwords/OTPs
- Safe session timeout/sign-out

Reliability:
- Verify atomic checkout, goods receipt, transfer, return, reservation, void
- Verify idempotency/retries
- Verify compensating records and immutable finalized transactions
- Verify stock reconciliation and negative-stock rules
- Add outbox/background recovery
- Prevent demo seed in production
- Add health/readiness endpoint
- Structured logging and error boundaries

Performance:
- Review indexes and common queries
- Server-side pagination
- Remove N+1 queries
- Bound dashboard/report queries
- Debounce searches where useful
- Review production bundle
- Document a smoke test for under 10,000 products and 100–200 daily sales per tenant

UX/accessibility:
- Final desktop/tablet/mobile review
- Keyboard-only cashier workflow
- Accessible forms/dialogs/focus
- Clear offline/sync states
- Professional empty/loading/error/permission states
- Verify 58/80 mm receipt printing
- Verify themes

Operations:
- Complete `.env.example`
- Add local setup, hosted Supabase setup, migration, seed, backup, restore, release instructions
- Add deployment-ready config without deploying
- Add production checklist and rollback procedure
- Document Supabase redirect URLs
- Document Text.lk config; keep disabled until configured
- Document backup/export schedule and restore test
- Add CI-compatible scripts

Quality:
- Run full validation
- Fix flaky tests
- Add missing critical E2E coverage
- Verify clean production build
- Start release build locally where supported
- Review files for secrets and generated junk

Run and report:
- `corepack pnpm format`
- `corepack pnpm lint`
- `corepack pnpm typecheck`
- `corepack pnpm test`
- database/RLS tests
- Playwright critical paths
- `corepack pnpm build`

Final response:
1. Release-readiness summary
2. Local/production setup
3. Tests/results
4. Security/data checks
5. Required environment variables
6. Deployment blockers
7. Known limitations
