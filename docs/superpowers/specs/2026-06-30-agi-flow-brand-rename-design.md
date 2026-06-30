# AGI Flow Brand Rename Design

## Goal

Rename the public product brand from `Agent Flow` to `AGI Flow` across the bilingual website without changing deployment or persisted-data compatibility.

## Public Surface

Replace the displayed brand in:

- Site header, footer, home hero, capability visuals, and demo labels.
- Simplified Chinese and English marketing copy.
- Page titles, descriptions, accessibility labels, and image alternative text.
- README product-facing text and server startup output.
- Unit, component, and end-to-end expectations that verify the public brand.

## Compatibility Boundary

Keep internal compatibility identifiers unchanged:

- `AIFLOW_*` environment variables.
- `aiflow-demo` and `agent-flow-locale` browser storage keys.
- The `aiflow-product-website` package name.
- Existing file names, route paths, repository name, and Vercel project configuration.
- Historical design specifications and implementation plans.

These identifiers are implementation contracts rather than public branding. Renaming them would introduce unnecessary migration and deployment risk.

## Verification

- Add or update a focused brand assertion and first verify that it fails against the old public name.
- Confirm no current runtime source or active documentation still displays `Agent Flow`.
- Run type checking, all unit and component tests, end-to-end tests, and the production build.
- Verify both `/zh` and `/en` show `AGI Flow` in visible branding and document metadata.
