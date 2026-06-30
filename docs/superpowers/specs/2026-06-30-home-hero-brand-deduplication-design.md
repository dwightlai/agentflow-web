# Home Hero Brand Deduplication Design

## Goal

Remove the repeated `AGI Flow` label above the home-page hero heading because the persistent site header already establishes the product brand.

## Change

- Remove the `.hero-product` paragraph from `HomePage`.
- Keep the header brand, hero heading, supporting copy, actions, facts, and workflow preview unchanged.
- Remove CSS declarations that exist only for `.hero-product`.
- Preserve the shared `.eyebrow` styling used by other sections.

## Verification

- Update the home-page test to assert that the hero no longer contains `.hero-product`.
- Confirm the header still exposes the `AGI Flow` brand link.
- Run unit tests, end-to-end tests, and the production build.
- Inspect desktop and mobile hero spacing.
