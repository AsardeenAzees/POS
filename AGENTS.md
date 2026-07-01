# Agent Operating Guide

This project is a local-only, production-oriented POS SaaS design and implementation workspace. Work only inside this `POS` folder unless the user explicitly changes scope.

## Required Behavior

- Read the relevant documentation in `docs/` before edits.
- Work on one approved roadmap phase at a time.
- Do not implement unrelated features.
- Use strict TypeScript; do not introduce undocumented `any`.
- Make database changes only through migrations.
- Add RLS tests for tenant-owned tables.
- Keep business logic outside React components.
- Add tests for domain rules, permissions, and regressions.
- Run format, lint, typecheck, tests, and build before reporting completion.
- Never hide, weaken, or skip failing checks.
- Never expose secrets or request production secrets.
- Keep final reports concise.
- Do not use GitHub unless explicitly requested later.

## Project Constraints

- Local development only until the user approves otherwise.
- No deployment, publishing, remote repository setup, or cloud automation unless explicitly requested.
- Do not scaffold application code outside the approved roadmap phase.
- Preserve the architecture rules in `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, and `docs/SECURITY.md`.
- Treat `docs/ROADMAP.md` as the source of phase order and acceptance gates.
