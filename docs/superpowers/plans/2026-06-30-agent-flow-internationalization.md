# Agent Flow Internationalization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add complete Simplified Chinese and English localization with locale-prefixed routes, persistent language selection, translated content and demos, localized metadata, and bilingual acceptance tests.

**Architecture:** Configure `i18next` and `react-i18next` as the translation runtime. A locale route boundary validates `zh|en`, performs root detection and redirects, updates metadata, and exposes a language switcher that preserves route state. Marketing content and deterministic demo fixtures are selected through locale-aware data modules while demo progression remains shared.

**Tech Stack:** React, TypeScript, React Router, i18next, react-i18next, Vitest, Testing Library, Playwright.

---

### Task 1: Install And Configure Translation Runtime

**Files:**
- Modify: `package.json`
- Create: `src/i18n/i18n.ts`
- Create: `src/i18n/locales/en/*.json`
- Create: `src/i18n/locales/zh/*.json`
- Test: `tests/i18n-resources.test.ts`

- [ ] Write a failing test that both locales contain identical key sets for `common`, `marketing`, `demo`, and `errors`.
- [ ] Run `npm test -- tests/i18n-resources.test.ts` and verify missing runtime/resources fail.
- [ ] Install `i18next` and `react-i18next`.
- [ ] Configure fallback locale `en`, interpolation escaping, and missing-key reporting.
- [ ] Add complete initial resource files.
- [ ] Run the resource test and commit.

### Task 2: Add Locale Routing And Metadata

**Files:**
- Create: `src/i18n/locale.ts`
- Create: `src/i18n/LocaleBoundary.tsx`
- Modify: `src/app/App.tsx`
- Modify: `src/main.tsx`
- Test: `tests/locale-routing.test.tsx`

- [ ] Write failing tests for `/` detection, saved preference, `/zh/*`, `/en/*`, and unsupported locale redirect.
- [ ] Implement locale parsing and localStorage preference.
- [ ] Prefix every content route with `/:locale`.
- [ ] Preserve query and hash during redirects.
- [ ] Set `html.lang`, localized title, description, canonical, and hreflang links.
- [ ] Run routing tests and commit.

### Task 3: Localize Shared Shell And Marketing Pages

**Files:**
- Create: `src/i18n/LanguageSwitcher.tsx`
- Modify: `src/shared/SiteShell.tsx`
- Modify: `src/content/site-content.ts`
- Modify: `src/pages/HomePage.tsx`
- Modify: `src/pages/CapabilitiesPage.tsx`
- Modify: `src/pages/CapabilityVisual.tsx`
- Modify: `src/pages/SolutionsPage.tsx`
- Modify: `src/pages/TechnologyPage.tsx`
- Modify: `src/pages/DocsPage.tsx`
- Test: `tests/marketing-i18n.test.tsx`

- [ ] Write failing Chinese and English rendering tests.
- [ ] Add desktop/mobile language switcher with accessible selected state.
- [ ] Move shared and page text into translation resources.
- [ ] Expose localized structured marketing content.
- [ ] Ensure internal links retain locale.
- [ ] Run marketing tests and commit.

### Task 4: Localize The Complete Demo

**Files:**
- Modify: `src/demo/demo-scenarios.ts`
- Modify: `src/demo/DemoCenterPage.tsx`
- Modify: `src/demo/knowledge/KnowledgeDemo.tsx`
- Modify: `src/demo/workflow/WorkflowDemo.tsx`
- Modify: `src/demo/workflow/WorkflowCanvas.tsx`
- Modify: `src/demo/workflow/RunTrace.tsx`
- Modify: `src/demo/agent/AgentDemo.tsx`
- Modify: `src/demo/agent/CitationList.tsx`
- Modify: `src/demo/agent/ExecutionTrace.tsx`
- Modify: `src/product-bridge/ProductLaunchButton.tsx`
- Test: `tests/demo-i18n.test.tsx`

- [ ] Write failing tests for English fixtures, labels, errors, citations, traces, and bridge status.
- [ ] Author independent English demo fixtures.
- [ ] Translate all demo controls and status text.
- [ ] Cancel active async work when locale changes while retaining valid stage progress.
- [ ] Ensure no stale-language response survives switching.
- [ ] Run demo localization tests and commit.

### Task 5: Add Bilingual End-To-End Coverage

**Files:**
- Modify: `e2e/navigation.spec.ts`
- Create: `e2e/i18n.spec.ts`
- Modify: `src/app/styles.css`

- [ ] Test language detection and manual switching.
- [ ] Test route, query, and hash preservation.
- [ ] Complete the three-stage demo under `/zh/demo` and `/en/demo`.
- [ ] Check English layouts at `1440×900`, `1280×720`, and `390×844`.
- [ ] Fix overflow, clipping, or stale-language issues.
- [ ] Run `npm run e2e` and commit.

### Task 6: Final Verification And Deployment Readiness

**Files:**
- Modify: `README.md`

- [ ] Document locale routes, fallback behavior, and translation maintenance.
- [ ] Run `npm run check`.
- [ ] Run `npm run e2e`.
- [ ] Run `npm run build`.
- [ ] Search for untranslated user-facing Chinese strings in English routes.
- [ ] Verify the production server serves localized deep links.
- [ ] Commit final verification changes and push the feature branch.
