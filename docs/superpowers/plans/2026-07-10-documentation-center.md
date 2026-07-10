# AGI Flow Documentation Center Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current capability-only docs page with a bilingual, searchable documentation center containing detailed user, technical, and Open API guidance verified against the current `aiworkflow` source.

**Architecture:** Store public documentation as typed local content split by locale, expose locale-independent lookup and search helpers, and render the content through focused React documentation components. Keep marketing translations in i18next, keep long-form documentation out of translation JSON, and preserve legacy capability URLs through explicit redirects.

**Tech Stack:** React 18, TypeScript 5.7, React Router 7, i18next, lucide-react, Vitest, Testing Library, Playwright, Vite.

---

## File Structure

### New files

- `src/docs/content/docs-types.ts`: documentation collection, article, section, and content-block contracts.
- `src/docs/content/docs-catalog.ts`: stable collection metadata, article ordering, legacy slug map, and source verification date.
- `src/docs/content/zh.ts`: complete Simplified Chinese article content.
- `src/docs/content/en.ts`: complete English article content with matching IDs and slugs.
- `src/docs/docs-content.ts`: locale lookup, navigation, table-of-contents, and search helpers.
- `src/docs/DocsHomePage.tsx`: documentation landing page and audience entry paths.
- `src/docs/DocsArticlePage.tsx`: article route resolution and three-column document shell.
- `src/docs/DocsSearch.tsx`: client-side documentation search UI.
- `src/docs/DocsSidebar.tsx`: collection and article navigation.
- `src/docs/DocsTableOfContents.tsx`: in-page section navigation.
- `src/docs/DocContentRenderer.tsx`: structured block rendering, callouts, tables, code, and images.
- `tests/docs-content.test.ts`: catalog parity, safety, lookup, navigation, and search tests.
- `tests/docs-pages.test.tsx`: home, article, search, not-found, and legacy-route component tests.
- `e2e/docs.spec.ts`: desktop and mobile documentation journeys.

### Modified files

- `src/app/App.tsx`: install new docs routes and legacy redirects.
- `src/shared/SiteShell.tsx`: mark docs navigation active for nested routes.
- `src/pages/DocsPage.tsx`: retire the old capability-only implementation in favor of a compatibility re-export or remove after imports are migrated.
- `src/app/styles.css`: documentation layout, blocks, search, responsive drawer, and print-safe reading styles.
- `src/i18n/locales/zh/marketing.json`: concise documentation UI labels and updated metadata.
- `src/i18n/locales/en/marketing.json`: matching English UI labels and metadata.
- `tests/marketing-pages.test.tsx`: update old docs assertions.
- `tests/marketing-i18n.test.tsx`: assert bilingual docs navigation.
- `e2e/navigation.spec.ts`: update capability-to-docs compatibility expectations.
- `public/media/docs/*`: selected, optimized product screenshots copied from `aiworkflow/docs/images/manual`.

---

### Task 1: Define the typed documentation catalog

**Files:**
- Create: `src/docs/content/docs-types.ts`
- Create: `src/docs/content/docs-catalog.ts`
- Create: `src/docs/docs-content.ts`
- Test: `tests/docs-content.test.ts`

- [ ] **Step 1: Write failing catalog and helper tests**

Create `tests/docs-content.test.ts` with tests that require three collections, unique slugs, locale parity, article lookup, previous/next navigation, section extraction, keyword search, and secret scanning:

```ts
import {
  getArticle,
  getArticleNavigation,
  getCollections,
  getTableOfContents,
  searchDocs
} from "../src/docs/docs-content";

describe("documentation content", () => {
  it("keeps the Chinese and English catalogs structurally identical", () => {
    const zh = getCollections("zh");
    const en = getCollections("en");
    expect(zh.map((collection) => collection.id)).toEqual(["user-guide", "technical", "api"]);
    expect(en.map((collection) => collection.id)).toEqual(zh.map((collection) => collection.id));
    expect(en.map((collection) => collection.articles.map((article) => article.slug)))
      .toEqual(zh.map((collection) => collection.articles.map((article) => article.slug)));
  });

  it("looks up an article and builds ordered navigation", () => {
    expect(getArticle("zh", "user-guide", "knowledge-base")?.title).toBe("知识库与检索验证");
    const navigation = getArticleNavigation("zh", "user-guide", "knowledge-base");
    expect(navigation.previous?.slug).toBe("model-configuration");
    expect(navigation.next?.slug).toBe("workflow-building");
  });

  it("searches titles, headings, and keywords", () => {
    const results = searchDocs("zh", "pgvector");
    expect(results.some((result) => result.article.slug === "vector-stores")).toBe(true);
  });

  it("extracts stable section anchors", () => {
    expect(getTableOfContents(getArticle("en", "api", "authentication")!))
      .toContainEqual(expect.objectContaining({ id: "required-headers" }));
  });

  it("does not publish local secrets or internal absolute paths", () => {
    const serialized = JSON.stringify([getCollections("zh"), getCollections("en")]);
    expect(serialized).not.toMatch(/admin123|8e49880e|xffvqpx2ms/i);
    expect(serialized).not.toMatch(/[A-Z]:\\openworkspace/i);
  });
});
```

- [ ] **Step 2: Run the test and verify the missing module failure**

Run: `npm test -- --run tests/docs-content.test.ts`

Expected: FAIL because `src/docs/docs-content.ts` does not exist.

- [ ] **Step 3: Add documentation content contracts**

Create `src/docs/content/docs-types.ts` with discriminated blocks and stable public types:

```ts
export type DocsLocale = "zh" | "en";
export type DocsCollectionId = "user-guide" | "technical" | "api";

export type DocBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered?: boolean; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "table"; columns: string[]; rows: string[][] }
  | { type: "code"; language: string; code: string; label?: string }
  | { type: "callout"; tone: "info" | "note" | "warning"; title: string; text: string }
  | { type: "image"; src: string; alt: string; caption: string };

export type DocSection = {
  id: string;
  title: string;
  blocks: DocBlock[];
};

export type DocArticle = {
  collectionId: DocsCollectionId;
  slug: string;
  title: string;
  summary: string;
  audience: string;
  keywords: string[];
  verifiedAt: string;
  sourceLabels: string[];
  sections: DocSection[];
};

export type DocsCollection = {
  id: DocsCollectionId;
  title: string;
  description: string;
  articles: DocArticle[];
};

export type DocsSearchResult = {
  collection: DocsCollection;
  article: DocArticle;
  matchedSection?: DocSection;
};
```

- [ ] **Step 4: Add the stable article catalog**

Create `src/docs/content/docs-catalog.ts` with `VERIFIED_AT = "2026-07-10"`, the following exact article order, and legacy mappings:

```ts
export const ARTICLE_CATALOG = {
  "user-guide": [
    "quick-start", "model-configuration", "knowledge-base", "workflow-building",
    "agents", "operations", "prompts", "identity-and-roles", "governance",
    "knowledge-agent-tutorial", "research-extension"
  ],
  technical: [
    "architecture", "technology-stack", "domain-boundaries", "workflow-engine",
    "workflow-nodes", "knowledge-rag", "vector-stores", "model-adapters",
    "agent-runtime", "security-and-tenancy", "persistence", "deployment",
    "testing-and-extension"
  ],
  api: [
    "getting-started", "authentication", "responses-and-errors", "agent-chat",
    "knowledge-api", "workflow-api", "model-api", "java-client", "chat-embed",
    "integration-security"
  ]
} as const;

export const LEGACY_CAPABILITY_DOCS: Record<string, string> = {
  knowledge: "/docs/user-guide/knowledge-base",
  workflow: "/docs/user-guide/workflow-building",
  agents: "/docs/user-guide/agents",
  models: "/docs/user-guide/model-configuration",
  connectors: "/docs/api/getting-started",
  governance: "/docs/user-guide/governance",
  operations: "/docs/user-guide/operations"
};
```

- [ ] **Step 5: Implement locale lookup and search helpers**

Create `src/docs/docs-content.ts`. Normalize search with `trim().toLocaleLowerCase()`, search title, summary, keywords, section titles, and textual block content, deduplicate by collection and article slug, and return catalog order. Return `undefined` for unknown articles instead of throwing.

- [ ] **Step 6: Run the focused test**

Run: `npm test -- --run tests/docs-content.test.ts`

Expected: catalog tests still fail only because locale article modules are not yet populated.

- [ ] **Step 7: Commit the contracts and failing content expectations**

```bash
git add src/docs/content/docs-types.ts src/docs/content/docs-catalog.ts src/docs/docs-content.ts tests/docs-content.test.ts
git commit -m "test: define documentation content contract"
```

---

### Task 2: Add source-verified Chinese documentation

**Files:**
- Create: `src/docs/content/zh.ts`
- Modify: `src/docs/docs-content.ts`
- Test: `tests/docs-content.test.ts`

- [ ] **Step 1: Extend tests to require every catalog article to contain substantive content**

Add assertions requiring each Chinese article to have at least two sections, every section to have at least one block, every section ID to be unique within an article, and every article to include at least one source label.

- [ ] **Step 2: Run tests and confirm Chinese content is missing**

Run: `npm test -- --run tests/docs-content.test.ts`

Expected: FAIL because the Chinese collections are empty or unavailable.

- [ ] **Step 3: Write the Chinese user guide collection**

Create `src/docs/content/zh.ts` and add the eleven user-guide articles in catalog order. Source them from `aiworkflow-user-manual.md`, then verify names and behavior against current controllers, workflow domain types, front-end routes, and tests. Each article must include practical steps, failure diagnosis, and at least one callout or table where useful.

Use these public-safe conventions in all examples:

```ts
const publicExamples = {
  baseUrl: "https://your-agi-flow.example.com",
  appCode: "YOUR_APP_CODE",
  apiKey: "YOUR_API_KEY",
  localAccount: "由管理员提供演示账号"
};
```

The `research-extension` article must be labeled “扩展场景”, appear last, and describe templates, knowledge sources, workflow execution, review, and DOCX output without positioning research as a platform core.

- [ ] **Step 4: Write the Chinese technical collection**

Add all thirteen technical articles in catalog order. Verify and document these current implementation facts:

- Java 17, Spring Boot 3.3.5, MyBatis-Plus 3.5.9, Flyway, React 18.3, TypeScript, and Vite.
- Modular monolith deployment with optional Nacos registration and Feign integration.
- Versioned workflow drafts, publish validation, immutable published snapshots, and node-level execution records.
- Current workflow node families from `WorkflowNodeType.java`, not an older marketing count.
- Tika/POI document extraction, structured chunking, keyword/vector/hybrid retrieval, and chunk editing operations.
- Vector providers: Memory, Elasticsearch, Milvus, and Pgvector; explain that Pgvector can share PostgreSQL for smaller deployments.
- OpenAI-compatible and Ollama-compatible model integration boundaries.
- Tenant context, roles, organization, asset grants, integration apps, and audit logs.
- PostgreSQL default persistence, Dameng profile support, Flyway migrations, and configurable local file paths.
- Standalone deployment with admin and Chat SPAs served by Spring Boot.

Use a warning callout for operational limits and avoid claiming SLA, automatic autoscaling, or object storage support that is not present in source.

- [ ] **Step 5: Write the Chinese Open API collection**

Add all ten API articles in catalog order using `docs/openapi/open-api.yaml`, `open-api-integration-guide.md`, and current `Open*Controller` implementations. Include:

```http
X-App-Code: YOUR_APP_CODE
X-Api-Key: YOUR_API_KEY
X-User-Id: external-user-001
X-Unit-Id: unit-001
X-Department-Id: department-001
Content-Type: application/json
```

Include safe cURL examples for bot listing, synchronous chat, streaming chat, knowledge search, workflow execution, and execution status. Clearly distinguish required credentials from optional user context.

- [ ] **Step 6: Connect Chinese content to lookup helpers**

Import `zhCollections` in `src/docs/docs-content.ts` and return it from `getCollections("zh")` while retaining an explicit branch for English.

- [ ] **Step 7: Run focused content tests**

Run: `npm test -- --run tests/docs-content.test.ts`

Expected: Chinese completeness and safety tests PASS; locale parity remains failing until Task 3.

- [ ] **Step 8: Commit Chinese documentation**

```bash
git add src/docs/content/zh.ts src/docs/docs-content.ts tests/docs-content.test.ts
git commit -m "feat: add Chinese product documentation"
```

---

### Task 3: Add matching English documentation

**Files:**
- Create: `src/docs/content/en.ts`
- Modify: `src/docs/docs-content.ts`
- Test: `tests/docs-content.test.ts`

- [ ] **Step 1: Add strict locale parity tests**

For each matching article, assert equal collection IDs, slugs, section IDs, block counts, `verifiedAt`, and source-label counts. Permit translated titles, summaries, body text, labels, and code comments.

- [ ] **Step 2: Run tests and verify English parity fails**

Run: `npm test -- --run tests/docs-content.test.ts`

Expected: FAIL with missing English collections or mismatched article structure.

- [ ] **Step 3: Add complete English content**

Create `src/docs/content/en.ts` as an accurate translation of the Chinese documentation. Preserve catalog order, article slugs, section IDs, code examples, API paths, technology versions, image paths, verification dates, and source-label counts.

Use established product terms consistently:

```ts
export const terminology = {
  workflow: "Workflow",
  knowledgeBase: "Knowledge base",
  agent: "Agent",
  modelProvider: "Model provider",
  assetGrant: "Asset authorization",
  runMonitoring: "Run monitoring"
};
```

- [ ] **Step 4: Connect English content and run all contract tests**

Run: `npm test -- --run tests/docs-content.test.ts`

Expected: PASS with all catalog, parity, search, navigation, and safety assertions green.

- [ ] **Step 5: Commit English documentation**

```bash
git add src/docs/content/en.ts src/docs/docs-content.ts tests/docs-content.test.ts
git commit -m "feat: add English product documentation"
```

---

### Task 4: Build the documentation renderer and navigation components

**Files:**
- Create: `src/docs/DocContentRenderer.tsx`
- Create: `src/docs/DocsSidebar.tsx`
- Create: `src/docs/DocsTableOfContents.tsx`
- Test: `tests/docs-pages.test.tsx`

- [ ] **Step 1: Write failing component tests**

Test semantic headings, active sidebar state, table of contents anchors, code labels, image alt text, callout roles, and previous/next links. Render a real article from `getArticle("zh", "technical", "vector-stores")` rather than a reduced fixture.

- [ ] **Step 2: Run the focused component test**

Run: `npm test -- --run tests/docs-pages.test.tsx`

Expected: FAIL because documentation components do not exist.

- [ ] **Step 3: Implement `DocContentRenderer`**

Render every `DocBlock` through an exhaustive switch with a `never` guard. Use semantic `<ol>`, `<ul>`, `<table>`, `<pre><code>`, `<figure>`, and `<aside>` elements. Generate section elements as:

```tsx
<section className="doc-section" id={section.id} aria-labelledby={`${section.id}-title`}>
  <h2 id={`${section.id}-title`}>
    <a href={`#${section.id}`}>{section.title}</a>
  </h2>
  {section.blocks.map((block, index) => renderBlock(block, index))}
</section>
```

- [ ] **Step 4: Implement side navigation and table of contents**

`DocsSidebar` must list all collections and articles, set `aria-current="page"` on the current article, and close the mobile drawer after navigation. `DocsTableOfContents` must list section anchors and include a localized “On this page” label.

- [ ] **Step 5: Run component tests**

Run: `npm test -- --run tests/docs-pages.test.tsx`

Expected: renderer and navigation tests PASS; page-route tests remain pending.

- [ ] **Step 6: Commit renderer components**

```bash
git add src/docs/DocContentRenderer.tsx src/docs/DocsSidebar.tsx src/docs/DocsTableOfContents.tsx tests/docs-pages.test.tsx
git commit -m "feat: add documentation reading components"
```

---

### Task 5: Build documentation search and pages

**Files:**
- Create: `src/docs/DocsSearch.tsx`
- Create: `src/docs/DocsHomePage.tsx`
- Create: `src/docs/DocsArticlePage.tsx`
- Modify: `src/i18n/locales/zh/marketing.json`
- Modify: `src/i18n/locales/en/marketing.json`
- Test: `tests/docs-pages.test.tsx`

- [ ] **Step 1: Add failing page and search tests**

Cover the three documentation collection links, recommended quick-start path, search result filtering, keyboard Escape behavior, no-results state, article metadata, source verification label, mobile navigation button, and in-document not-found state.

- [ ] **Step 2: Run focused tests and verify failures**

Run: `npm test -- --run tests/docs-pages.test.tsx`

Expected: FAIL because home, article, and search pages do not exist.

- [ ] **Step 3: Implement `DocsSearch`**

Use a controlled `<input type="search">`, defer searching until the trimmed query has two characters, cap visible results at eight, group result labels by collection, close results on Escape, and link directly to `/:locale/docs/:collection/:slug` through `useLocalizedPath()`.

- [ ] **Step 4: Implement `DocsHomePage`**

Render a compact intro, search, three collection entry blocks, audience paths, and source verification note. Do not use a marketing Hero or nested cards. The primary path must link to `/docs/user-guide/quick-start`; smart research must not appear among core entry links.

- [ ] **Step 5: Implement `DocsArticlePage`**

Resolve `collection` and `slug` from router params, render a documentation-local not-found state for invalid values, and compose sidebar, article renderer, table of contents, metadata, and previous/next links. Use `useState` for the mobile drawer and close it on route change.

- [ ] **Step 6: Add concise bilingual UI labels**

Add matching `docsCenter` keys to both marketing locale files for search, collections, audience paths, sidebar, table of contents, verification, source labels, previous/next, drawer controls, empty results, and not-found actions. Keep all long article content in `src/docs/content/{locale}.ts`.

- [ ] **Step 7: Run focused page tests**

Run: `npm test -- --run tests/docs-pages.test.tsx`

Expected: PASS.

- [ ] **Step 8: Commit the documentation pages**

```bash
git add src/docs/DocsSearch.tsx src/docs/DocsHomePage.tsx src/docs/DocsArticlePage.tsx src/i18n/locales/zh/marketing.json src/i18n/locales/en/marketing.json tests/docs-pages.test.tsx
git commit -m "feat: build searchable documentation pages"
```

---

### Task 6: Install routes and preserve legacy links

**Files:**
- Modify: `src/app/App.tsx`
- Modify: `src/shared/SiteShell.tsx`
- Modify/Delete: `src/pages/DocsPage.tsx`
- Modify: `tests/marketing-pages.test.tsx`
- Modify: `tests/marketing-i18n.test.tsx`
- Modify: `tests/locale-routing.test.tsx`
- Modify: `e2e/navigation.spec.ts`

- [ ] **Step 1: Update tests to require the new routes**

Assert `/zh/docs`, `/zh/docs/user-guide/quick-start`, `/en/docs/technical/architecture`, and `/zh/docs/api/authentication` render. Assert `/zh/docs/capabilities/knowledge` redirects to `/zh/docs/user-guide/knowledge-base` and keeps the current locale.

- [ ] **Step 2: Run route tests and verify they fail**

Run: `npm test -- --run tests/marketing-pages.test.tsx tests/marketing-i18n.test.tsx tests/locale-routing.test.tsx`

Expected: FAIL because new routes are not installed.

- [ ] **Step 3: Install explicit documentation routes**

Update `ContentRoutes` in `src/app/App.tsx`:

```tsx
<Route path="docs" element={<DocsHomePage />} />
<Route path="docs/:collection/:slug" element={<DocsArticlePage />} />
<Route path="docs/capabilities/:slug" element={<LegacyDocsRedirect />} />
```

Implement `LegacyDocsRedirect` with `useParams`, `Navigate`, `useLocalizedPath`, and `LEGACY_CAPABILITY_DOCS`. Unknown legacy slugs must redirect to the docs-local not-found route instead of the homepage.

- [ ] **Step 4: Make the header docs link active on nested routes**

Replace the plain docs `Link` with a `NavLink` and rely on its non-end matching so every `/docs/*` route is visibly active. Preserve mobile menu closing behavior.

- [ ] **Step 5: Retire the old `DocsPage` implementation**

Remove the old capability list page after all imports are migrated. Do not leave two separate docs index implementations.

- [ ] **Step 6: Run route and marketing tests**

Run: `npm test -- --run tests/marketing-pages.test.tsx tests/marketing-i18n.test.tsx tests/locale-routing.test.tsx`

Expected: PASS.

- [ ] **Step 7: Commit route migration**

```bash
git add src/app/App.tsx src/shared/SiteShell.tsx src/pages/DocsPage.tsx tests/marketing-pages.test.tsx tests/marketing-i18n.test.tsx tests/locale-routing.test.tsx e2e/navigation.spec.ts
git commit -m "refactor: route documentation through new center"
```

---

### Task 7: Add documentation media and responsive styling

**Files:**
- Create: `public/media/docs/login.png`
- Create: `public/media/docs/dashboard.png`
- Create: `public/media/docs/models.png`
- Create: `public/media/docs/knowledge.png`
- Create: `public/media/docs/workflows.png`
- Create: `public/media/docs/workflow-designer.png`
- Create: `public/media/docs/workflow-runs.png`
- Create: `public/media/docs/bots.png`
- Create: `public/media/docs/system-users.png`
- Create: `public/media/docs/asset-grants.png`
- Modify: `src/app/styles.css`
- Modify: `tests/media-assets.test.ts`
- Test: `tests/docs-pages.test.tsx`

- [ ] **Step 1: Add failing media and CSS contract tests**

Assert each referenced documentation image exists and is a non-empty PNG. Add style-source assertions for `.docs-layout`, `.docs-sidebar`, `.docs-article`, `.docs-toc`, `.docs-mobile-nav`, `.doc-code`, `.doc-table-wrap`, and responsive rules at 980px and 680px.

- [ ] **Step 2: Run media and docs tests**

Run: `npm test -- --run tests/media-assets.test.ts tests/docs-pages.test.tsx`

Expected: FAIL for missing images and styles.

- [ ] **Step 3: Copy selected current product screenshots**

Copy the named PNGs from `D:\openworkspace\aiworkflow\docs\images\manual` to `public/media/docs` without altering the source files. Keep filenames stable and reference only these public paths from documentation content.

- [ ] **Step 4: Add the documentation visual system**

Extend `src/app/styles.css` using the existing AGI Flow palette, border system, typography, and header dimensions. Implement:

- Compact documentation intro with a stable search width.
- Full-width collection bands rather than nested cards.
- Desktop grid `minmax(220px, 260px) minmax(0, 760px) minmax(180px, 220px)`.
- Sticky side navigation and table of contents below the site header.
- Maximum readable line length for article prose.
- Horizontal overflow wrappers for code and tables.
- Distinct info, note, and warning callouts without gradients.
- Mobile drawer with overlay and icon close button.
- Single-column article at 980px and hidden desktop TOC/sidebar at 680px.
- `scroll-margin-top` on anchored sections.
- Reduced-motion compatibility.

- [ ] **Step 5: Run component and media tests**

Run: `npm test -- --run tests/media-assets.test.ts tests/docs-pages.test.tsx`

Expected: PASS.

- [ ] **Step 6: Commit media and styling**

```bash
git add public/media/docs src/app/styles.css tests/media-assets.test.ts tests/docs-pages.test.tsx
git commit -m "style: add responsive documentation experience"
```

---

### Task 8: Complete end-to-end and visual verification

**Files:**
- Create: `e2e/docs.spec.ts`
- Modify: `e2e/navigation.spec.ts`
- Modify: `playwright.config.ts` only if the existing server configuration cannot reuse the approved non-reserved port.

- [ ] **Step 1: Write end-to-end documentation journeys**

Cover:

```ts
test("searches and reads Chinese technical documentation", async ({ page }) => {
  await page.goto("/zh/docs");
  await page.getByRole("searchbox").fill("pgvector");
  await page.getByRole("link", { name: /向量存储/ }).click();
  await expect(page).toHaveURL(/\/zh\/docs\/technical\/vector-stores$/);
  await expect(page.getByRole("heading", { name: "向量存储" })).toBeVisible();
  await expect(page.getByRole("link", { name: /Pgvector/ })).toBeVisible();
});
```

Also cover English article navigation, legacy redirect, deep-link refresh, invalid article handling, mobile drawer open/close, mobile table overflow, and locale switching while retaining article path.

- [ ] **Step 2: Run the full static and unit verification**

Run: `npm run check`

Expected: TypeScript build and all Vitest suites PASS.

- [ ] **Step 3: Build the production bundle**

Run: `npm run build`

Expected: Vite production build completes with documentation routes and media emitted.

- [ ] **Step 4: Run Playwright on an allowed port**

Use port `5190` or another available port that is not `5173`, `5174`, or `8887`.

Run: `npm run e2e -- e2e/docs.spec.ts e2e/navigation.spec.ts`

Expected: all documentation journeys PASS.

- [ ] **Step 5: Inspect desktop and mobile screenshots**

Capture `/zh/docs`, `/zh/docs/user-guide/knowledge-base`, and `/en/docs/technical/architecture` at 1440x900 and 390x844. Verify no overlap, clipped navigation, unreadable code, broken images, horizontal page scrolling, or oversized marketing typography. Check screenshot pixel dimensions and confirm screenshots are nonblank.

- [ ] **Step 6: Run a public-content safety scan**

Run:

```powershell
rg -n "admin123|8e49880e|xffvqpx2ms|D:\\openworkspace|localhost:18080" src/docs public/media/docs
```

Expected: no matches.

- [ ] **Step 7: Review the final diff and commit verification coverage**

```bash
git diff --check
git status --short
git add e2e/docs.spec.ts e2e/navigation.spec.ts playwright.config.ts
git commit -m "test: verify documentation center journeys"
```

Expected: clean diff checks and only intentional files staged.

---

## Final Acceptance Checklist

- [ ] `/zh/docs` and `/en/docs` expose user, technical, and API paths.
- [ ] Every catalog article exists in both locales with matching structure.
- [ ] Search finds title, section, and keyword matches without a backend.
- [ ] Legacy capability documentation links preserve locale and redirect correctly.
- [ ] User guidance explains the complete model-to-agent operating path.
- [ ] Technical guidance reflects current source versions and boundaries.
- [ ] API guidance contains usable, redacted request examples.
- [ ] Smart research appears only as a secondary extension scenario.
- [ ] Desktop and mobile documentation layouts pass visual inspection.
- [ ] Unit tests, TypeScript checks, production build, and Playwright tests pass.
- [ ] Public content contains no real credentials or internal absolute paths.
