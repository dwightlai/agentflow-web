# Visitor Analytics Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Install Umami Cloud and Microsoft Clarity as two independent, one-time tracking scripts.

**Architecture:** Keep analytics at the static HTML entry point so both trackers load once for the React SPA. Protect the integration with a source-level test that verifies provider URLs and public project identifiers occur exactly once.

**Tech Stack:** Vite, React, Vitest, Umami Cloud, Microsoft Clarity

---

### Task 1: Define the Analytics Contract

**Files:**
- Create: `tests/analytics-scripts.test.ts`
- Modify: `index.html`

- [ ] **Step 1: Write the failing test**

Read `index.html` and assert exactly one occurrence of the Umami script URL, Umami website ID, Clarity script URL, and Clarity project ID.

- [ ] **Step 2: Verify the test fails**

Run: `npx vitest run tests/analytics-scripts.test.ts`

Expected: FAIL because neither tracker is installed.

- [ ] **Step 3: Add the two official scripts**

Add the deferred Umami Cloud script and asynchronous Clarity loader to the document `<head>` using the supplied identifiers.

- [ ] **Step 4: Verify the focused test passes**

Run: `npx vitest run tests/analytics-scripts.test.ts`

Expected: PASS with each provider and identifier present once.

### Task 2: Verify and Publish

**Files:**
- No additional source files.

- [ ] **Step 1: Run full verification**

Run: `npm run check`

Expected: type checking and all Vitest tests PASS.

Run: `npm run e2e`

Expected: all Playwright tests PASS.

Run: `npm run build`

Expected: production build succeeds.

- [ ] **Step 2: Verify the production artifact**

Inspect `dist/index.html` and confirm both provider URLs and both identifiers occur exactly once.

- [ ] **Step 3: Commit, push, and confirm Vercel**

```bash
git add index.html tests/analytics-scripts.test.ts
git commit -m "feat: add visitor analytics"
git push origin HEAD:main
```

Use the GitHub deployment status for the commit to confirm Vercel Production reports success.
