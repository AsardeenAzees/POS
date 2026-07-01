# Local MVP Setup

This repository is local-only. Do not add production secrets.

## Start the web app

```powershell
corepack pnpm install
corepack pnpm dev
```

Open `http://localhost:3000`.

## Dev-only credentials

These accounts are fictional seed users for local testing:

- `owner@lankabooks.demo` / `DevOnly!Owner123`
- `manager@lankabooks.demo` / `DevOnly!Manager123`
- `cashier@lankabooks.demo` / `DevOnly!Cashier123`

The current app renders seeded local data. Supabase Auth user creation is prepared for local setup but was not executed because the Supabase CLI is not installed in this environment.

## Supabase commands

Install the Supabase CLI, then run:

```powershell
supabase start
supabase db reset
supabase test db
```

Docker is required for local Supabase. The SQL migration enables RLS on tenant-owned tables and includes starter tenant/branch policies.

## Backup and emergency export

Local PostgreSQL backup:

```powershell
supabase db dump --local --file backups/local-backup.sql
```

Emergency tenant exports should be generated from tenant-scoped SQL queries into CSV/JSON. Google Sheets is only an export target and must not become the operational database.

## External setup remaining

- Supabase CLI installation.
- Verified Text.lk production API details.
- Production SMS credentials, kept server-side only.
