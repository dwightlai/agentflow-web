# AGI Flow Brand Rename Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rename every active public website reference from `Agent Flow` to `AGI Flow` while preserving internal compatibility identifiers.

**Architecture:** Update the existing React shell, page visuals, i18n resources, metadata, server message, README, and their assertions in place. Do not rename environment variables, storage keys, package metadata, routes, repository configuration, or historical specifications.

**Tech Stack:** React, TypeScript, i18next, Vitest, Playwright, Vite

---

### Task 1: Establish the New Brand Contract

**Files:**
- Modify: `tests/app-smoke.test.tsx`
- Modify: `tests/locale-routing.test.tsx`
- Modify: `e2e/i18n.spec.ts`

- [ ] **Step 1: Change focused assertions to the new public brand**

Update the shell link expectation to `AGI Flow`, the English metadata expectation to `Capabilities | AGI Flow`, and the browser assertion to verify the visible brand and title.

- [ ] **Step 2: Run focused tests to verify they fail**

Run: `npx vitest run tests/app-smoke.test.tsx tests/locale-routing.test.tsx`

Expected: FAIL because the current UI and metadata still render `Agent Flow`.

### Task 2: Rename Active Public Surfaces

**Files:**
- Modify: `index.html`
- Modify: `src/shared/SiteShell.tsx`
- Modify: `src/pages/HomePage.tsx`
- Modify: `src/pages/CapabilityVisual.tsx`
- Modify: `src/i18n/locales/en/common.json`
- Modify: `src/i18n/locales/en/marketing.json`
- Modify: `src/i18n/locales/en/demo.json`
- Modify: `src/i18n/locales/zh/common.json`
- Modify: `src/i18n/locales/zh/marketing.json`
- Modify: `src/i18n/locales/zh/demo.json`
- Modify: `server/index.ts`
- Modify: `README.md`
- Modify: active tests and E2E title assertions

- [ ] **Step 1: Replace public `Agent Flow` strings with `AGI Flow`**

Apply the replacement only to active runtime, test, E2E, and README files. Preserve `AIFLOW_*`, `aiflow-demo`, `agent-flow-locale`, the package name, and historical documents.

- [ ] **Step 2: Run focused tests to verify they pass**

Run: `npx vitest run tests/app-smoke.test.tsx tests/locale-routing.test.tsx tests/site-shell.test.tsx tests/marketing-pages.test.tsx`

Expected: all focused tests PASS.

- [ ] **Step 3: Scan active files for stale branding**

Run: `rg -n "Agent Flow" src server tests e2e index.html README.md`

Expected: no matches.

### Task 3: Verify and Publish

**Files:**
- No additional source files.

- [ ] **Step 1: Run full verification**

Run: `npm run check`

Expected: type checking and all Vitest tests PASS.

Run: `npm run e2e`

Expected: all Playwright tests PASS.

Run: `npm run build`

Expected: production build succeeds.

- [ ] **Step 2: Commit and push**

```bash
git add .
git commit -m "feat: rename product to AGI Flow"
git push origin HEAD:main
```
