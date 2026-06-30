# Home Hero Visual Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the table-like visual treatment from the home hero while preserving its content, workflow preview, responsive flow, and next-section visibility.

**Architecture:** Keep the existing React markup and implement the approved option entirely in the home hero CSS. Add a source-level regression test for the visual contract, then verify rendered desktop and mobile behavior with Playwright and browser inspection.

**Tech Stack:** React, CSS, Vitest, Playwright, Vite

---

### Task 1: Lock the Minimal Hero Contract

**Files:**
- Create: `tests/home-hero-styles.test.ts`
- Modify: `src/app/styles.css`

- [ ] **Step 1: Write the failing style regression test**

Read `src/app/styles.css`, isolate the `.home-hero` and `.hero-facts div` rule blocks, and assert that the hero has `background: var(--background);` while fact items do not contain `border-right`.

- [ ] **Step 2: Run the focused test**

Run: `npx vitest run tests/home-hero-styles.test.ts`

Expected: FAIL because the hero currently uses two linear gradients and fact items use a right border.

- [ ] **Step 3: Implement the approved CSS**

Set `.home-hero` to the normal page background, remove fact-item borders and cell padding, add a controlled `column-gap`, and retain the existing responsive grid behavior.

- [ ] **Step 4: Run the focused and existing mobile tests**

Run: `npx vitest run tests/home-hero-styles.test.ts tests/marketing-pages.test.tsx`

Expected: all tests PASS.

### Task 2: Verify the Responsive Result

**Files:**
- Modify: `e2e/home-mobile.spec.ts` only if a regression assertion is needed.

- [ ] **Step 1: Run complete automated verification**

Run: `npm run check`

Expected: type checking and all Vitest tests PASS.

Run: `npm run e2e`

Expected: all Playwright tests PASS, including mobile hero and overflow checks.

Run: `npm run build`

Expected: production build succeeds.

- [ ] **Step 2: Inspect desktop and mobile rendering**

Open `/zh` at desktop and mobile widths. Confirm the hero has no full-page grid, the fact row reads as three unboxed labels, there is no horizontal overflow, and the mobile viewport still reveals the next section.

- [ ] **Step 3: Commit and push**

```bash
git add src/app/styles.css tests/home-hero-styles.test.ts
git commit -m "refactor: simplify home hero visual hierarchy"
git push origin HEAD:main
```
