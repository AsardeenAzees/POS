# ADR 0001: Approved Application Stack

## Decision

Use pnpm workspace and Turborepo with Next.js App Router, React, strict TypeScript, Tailwind CSS, shadcn/ui, React Hook Form, Zod, TanStack Query, next-intl-ready localization, Supabase PostgreSQL/Auth/Storage/Edge Functions, Vitest, React Testing Library, Playwright, installable PWA support, and IndexedDB for restricted offline support.

## Rationale

This stack supports a production-oriented web POS with strong typing, modular workspace boundaries, server-side validation, tenant-aware data access, tested UI workflows, and local-first development.

## Alternatives Considered

- Single-package app: simpler initially but weaker for long-term domain and package boundaries.
- Custom backend from the start: more control but slower for authentication, database, and RLS delivery.
- Native desktop first: not aligned with the approved cloud SaaS direction.

## Consequences

The project must enforce strict TypeScript, clear package boundaries, server-side authorization, and consistent test commands from the beginning. Supabase RLS becomes a central security dependency.
