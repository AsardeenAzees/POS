# UI and UX

## Product Experience

The POS should feel fast, clear, and operational. It is a retail work tool first, optimized for repeated cashier, manager, and inventory workflows rather than marketing presentation.

## Responsive Shell

- Desktop/tablet-first POS layout with responsive support for smaller screens.
- Clear tenant, branch, register, shift, and online/offline state indicators.
- Navigation grouped by operational areas: POS, inventory, purchasing, customers, reports, settings.
- Permission-aware navigation and actions.

## POS Interaction Principles

- Barcode scanner input must support keyboard-mode scanners.
- Product search, cart edits, discounts, payment, and receipt printing must minimize cashier steps.
- Critical actions such as voids, refunds, and manager discounts must show clear authorization flows.
- Offline state must show unsynchronized transaction count and last-sync timestamp.
- SMS status must not interrupt checkout.

## Accessibility

- Use semantic controls, visible focus states, keyboard navigation, and sufficient contrast.
- Tables, dialogs, forms, and POS controls must be usable without a mouse where practical.
- Error messages should be specific and tied to fields or actions.

## Theme and Localization Readiness

- English is the first UI language.
- Architecture must be ready for Tamil and Sinhala through next-intl-compatible message boundaries.
- Currency display defaults to LKR and must be formatting-aware.
- Avoid hard-coded copy inside domain logic.

## Component Direction

Use Tailwind CSS and shadcn/ui components. Forms should use React Hook Form with Zod validation. Shared UI patterns should be extracted only when they reduce real duplication across approved phases.
