# Agent Flow Internationalization Design

> Date: 2026-06-30  
> Status: Confirmed in discussion, pending written-spec review

## Goal

Add complete Simplified Chinese and English support to the Agent Flow product website, including marketing pages, documentation, interactive demos, accessibility text, errors, metadata, and product-bridge states.

## Locale Routing

- Supported locales are `zh` and `en`.
- Every content route uses a locale prefix: `/zh/*` and `/en/*`.
- `/` redirects according to the saved preference first, then `navigator.language`.
- Chinese browser languages select `/zh`; all other languages select `/en`.
- Unsupported locale paths such as `/fr/demo` redirect to the saved locale or `/en`.
- Language switching preserves the current route, hash, and query string.

## Technology

Use `i18next` and `react-i18next`.

Translation namespaces:

- `common`: navigation, shared commands, language names, footer.
- `marketing`: homepage, capabilities, solutions, technology, documentation.
- `demo`: all knowledge, workflow, and agent demo text and fixtures.
- `errors`: validation, unavailable states, retry text, and product bridge messages.

English is the technical fallback language. Missing keys must be visible during development and fail automated translation-completeness tests.

## Content Model

Components must not contain locale conditionals or inline bilingual strings.

Static interface text lives in locale JSON resources. Structured content is exposed through locale-aware content modules:

- Capability names, summaries, proof points, and image alternatives.
- Solution names, audiences, descriptions, and outcomes.
- Technology groups and documentation text.
- Demo documents, questions, retrieval chunks, workflow labels, answers, citations, traces, and deterministic failure messages.

English demo fixtures are independently authored rather than machine-translated at runtime.

The brand name `Agent Flow` is identical in both languages.

## Language Switcher

- Desktop navigation includes a language menu showing `简体中文` and `English`.
- Mobile navigation includes the same choices inside the collapsed menu.
- The selected locale has clear visual and accessible state.
- A manual selection is stored in `localStorage`.
- Browser detection only applies when no saved preference exists.
- Switching language preserves the current route, query, and hash.

## Demo Behavior

- Chinese and English use the same stage progression model.
- Demo progress may persist while changing language.
- Active parsing, workflow execution, or streaming output is cancelled before changing locale.
- The current stage is re-rendered with the target-language fixture.
- No completed response remains in the previous language after switching.
- Reset, retry, reduced-motion, and failure scenarios work identically in both locales.

## Metadata And Accessibility

Each localized route sets:

- `<html lang="zh-CN">` or `<html lang="en">`.
- Localized document title.
- Localized meta description.
- Canonical URL.
- Chinese and English `hreflang` alternates.

All image alternatives, form labels, icon-button labels, status announcements, errors, and focus-management text are translated.

## Layout

- Existing visual identity remains unchanged.
- English layouts allow additional horizontal text space where required.
- Navigation, buttons, tabs, demo stages, workflow nodes, citations, and error notices must support longer English text.
- Text must not overflow, overlap, or resize fixed-format controls.
- Locale switching must not cause unstable layout shifts.

## Error Handling

- Invalid locale paths redirect safely.
- Missing translation resources fall back to English.
- Missing keys are reported in development.
- Product bridge unavailable, network failure, validation, and retry states are localized.
- A failed locale load must not leave navigation or demo controls unusable.

## Testing

Unit and component tests cover:

- Root locale detection.
- Saved locale preference.
- Invalid locale redirect.
- Route, hash, and query preservation.
- Translation key completeness across both locales.
- Localized titles, metadata, accessibility labels, and product bridge errors.
- Demo state behavior during language switching.

End-to-end tests complete the full three-stage demo in both Chinese and English.

Visual verification covers both locales at:

- `1440×900`
- `1280×720`
- `390×844`

Acceptance requires no horizontal overflow, clipped text, overlap, stale-language content, broken route, missing key, or console error.

## Out Of Scope

- Additional languages beyond Simplified Chinese and English.
- Runtime machine translation.
- Locale-specific pricing, legal entities, or regional deployments.
- Translating the real Agent Flow management product.
