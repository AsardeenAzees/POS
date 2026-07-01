# Text.lk Integration

## Purpose

Text.lk SMS is used for tenant-approved customer and operational notifications. It must remain behind a provider adapter so the application can use a development mock and change providers later if needed.

## Boundaries

- Credentials stay server-side.
- Browser code never calls Text.lk directly.
- SMS delivery must not block checkout.
- Notification requests are written to an outbox and processed asynchronously.
- Tenant-wide and event-level enable/disable settings must be checked before dispatch.
- Consent and unsubscribe preferences must be checked before customer SMS.

## Message Lifecycle

Supported internal states:

- Queued
- Processing
- Sent
- Delivered
- Failed
- Cancelled

Retries must use bounded exponential backoff and duplicate prevention. Provider message IDs may be stored after dispatch. Logs must be sanitized.

## Budget Controls

Support monthly budget warnings and optional hard limits per tenant. Budget checks should prevent uncontrolled provider spend without affecting checkout completion.

## Development Mock

Phase implementation should include a mock provider that simulates success, failure, duplicate prevention, and retryable errors without contacting Text.lk.

## Unresolved Provider Details

Do not invent undocumented Text.lk behavior. The following must be confirmed from official Text.lk documentation or account materials before production integration:

- Authentication method
- Send-message endpoint
- Required request fields
- Response fields
- Delivery callback support and shape
- Provider error codes
- Rate limits
- Sender ID requirements
- Pricing and balance APIs, if available
