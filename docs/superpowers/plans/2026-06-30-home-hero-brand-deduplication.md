# Home Hero Brand Deduplication Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the repeated AGI Flow label above the home hero heading while retaining the header brand and existing hero layout.

**Architecture:** Delete the redundant paragraph from the existing `HomePage` component and remove CSS declarations used only by that element. Protect the behavior with a focused component assertion and run the existing responsive browser suite.

**Tech Stack:** React, TypeScript, CSS, Vitest, Playwright, Vite

---

### Task 1: Remove the Duplicate Hero Brand

**Files:**
- Modify: `tests/marketing-pages.test.tsx`
- Modify: `src/pages/HomePage.tsx`
- Modify: `src/app/styles.css`

- [ ] **Step 1: Write the failing assertion**

Update the home-page marketing test to require no `.hero-product` element while continuing to assert that the `AGI Flow` header link is visible.

- [ ] **Step 2: Verify the test fails**

Run: `npx vitest run tests/marketing-pages.test.tsx`

Expected: FAIL because `.hero-product` still exists.

- [ ] **Step 3: Implement the minimal change**

Remove `<p className="hero-product">AGI Flow</p>` from `HomePage`. Remove `.hero-product` from the shared selector, delete its standalone font-size rule, and remove its mobile-only rule.

- [ ] **Step 4: Verify focused tests**

Run: `npx vitest run tests/marketing-pages.test.tsx tests/app-smoke.test.tsx`

Expected: all tests PASS and the site header still exposes the brand.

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

- [ ] **Step 2: Inspect `/zh`**

Confirm the desktop and mobile hero start with the heading, retain balanced spacing, show the header brand, and have no horizontal overflow.

- [ ] **Step 3: Commit and push**

```bash
git add tests/marketing-pages.test.tsx src/pages/HomePage.tsx src/app/styles.css
git commit -m "refactor: remove duplicate hero brand"
git push origin HEAD:main
```
