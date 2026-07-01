# ADR 0003: Immutable Inventory Ledger

## Decision

Maintain inventory through immutable stock movements. Stock adjustments, counts, purchases, transfers, sales, returns, voids, and exchanges create ledger records instead of directly editing finalized inventory history.

## Rationale

Retail inventory needs explainable stock history, auditability, and safe correction paths. Immutable movements make discrepancies traceable and support reports, approvals, and future integrations.

## Alternatives Considered

- Direct quantity updates only: simpler but loses history and makes fraud or mistakes hard to investigate.
- Editable stock history: flexible but weakens auditability.

## Consequences

All stock-changing workflows must go through controlled domain/server operations. UI code cannot update stock directly. Tests must prove stock-affecting workflows create correct movements and preserve finalized records.
