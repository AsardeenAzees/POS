# ADR 0004: Notification Outbox

## Decision

Use a notification outbox for SMS and future external notifications. Checkout and other business workflows write notification intents inside the main transaction; asynchronous workers process provider delivery separately.

## Rationale

External providers can be slow, unavailable, duplicated, or rate-limited. An outbox keeps core workflows reliable and provides retry, audit, budget control, and provider abstraction.

## Alternatives Considered

- Send SMS directly during checkout: risks blocking or failing checkout because of provider issues.
- Fire-and-forget provider calls: loses retry, status tracking, and auditability.

## Consequences

Notification states, retry limits, idempotency, provider message IDs, sanitized logs, and tenant/event settings must be modeled explicitly. SMS delivery failures must never invalidate completed checkout transactions.
