# WhatsApp Future Integration

## Status

WhatsApp Business bot support is future-only and excluded from the MVP. Current phases should preserve extension points without implementing WhatsApp behavior.

## Intended Boundary

Future WhatsApp support should use the same integration principles as SMS:

- Provider adapter interface.
- Server-side credentials.
- Consent-aware messaging.
- Outbox-based asynchronous dispatch.
- Sanitized logs.
- Tenant-level settings.
- No checkout blocking.

## Candidate Use Cases

- Customer order status messages.
- Reservation notifications.
- Product availability replies.
- Customer catalogue assistance.
- Future bot-based ordering.

## Constraints for Current MVP

Do not add WhatsApp provider dependencies, credentials, callbacks, webhook routes, bot logic, or message templates during MVP phases unless a later approved phase explicitly includes them.
