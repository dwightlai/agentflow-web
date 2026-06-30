# Home Hero Visual Cleanup Design

## Goal

Reduce visual clutter in the AGI Flow home hero by replacing the table-like background and segmented fact row with a calm, whitespace-led composition.

## Selected Direction

Implement visual option A, "Minimal whitespace":

- Remove the full-width horizontal grid lines and center vertical divider from the hero background.
- Keep the existing two-column layout, copy, actions, and workflow product preview.
- Preserve the white page surface so the product preview remains the strongest visual object.
- Retain the three deployment, integration, and governance facts as semantic definition-list content.
- Remove the vertical separators and table-like cell padding from the fact row.
- Use spacing between fact items to establish grouping without boxes or borders.

## Responsive Behavior

- Keep the existing desktop two-column composition.
- Preserve the current tablet and mobile single-column flow.
- Ensure fact items remain readable without horizontal overflow at narrow widths.
- Preserve the mobile hint of the following section and the existing hero height behavior.

## Scope

Only the home hero styles in `src/app/styles.css` change. The React structure, localized content, workflow preview, navigation, and subsequent home sections remain unchanged.

## Verification

- Add a focused style test that rejects the old hero grid background and fact separators.
- Run the complete type-check and Vitest suite.
- Run Playwright desktop and mobile home-page checks.
- Build the production bundle.
- Inspect `/zh` at desktop and mobile widths for hierarchy, overflow, and next-section visibility.
