# AIFlow Product Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a polished local AIFlow product website with product marketing pages, a deterministic three-stage interactive demo, and a guarded bridge to the real AIFlow instance.

**Architecture:** Use a React/TypeScript/Vite frontend divided into marketing, demo, product-bridge, content, and shared modules. A small Express server serves production assets and owns the real-product health/login bridge so credentials never enter browser bundles. Demo behavior is driven by typed scenario fixtures and a deterministic state machine, allowing later API replacement without changing page composition.

**Tech Stack:** React 18, TypeScript, Vite, React Router, Zustand, Framer Motion, Lucide React, Express, Vitest, Testing Library, Playwright.

---

## File Map

- `package.json`: scripts and dependencies.
- `vite.config.ts`: Vite, test environment, and local API proxy.
- `server/index.ts`: production static server and product bridge endpoints.
- `src/app/App.tsx`: application routes.
- `src/app/styles.css`: tokens, typography, responsive layout, and component styles.
- `src/shared/SiteShell.tsx`: navigation, footer, and mobile menu.
- `src/shared/ProductMedia.tsx`: stable product screenshot presentation.
- `src/content/site-content.ts`: product capabilities, solutions, governance, and technical copy.
- `src/pages/HomePage.tsx`: decision-maker-oriented homepage.
- `src/pages/CapabilitiesPage.tsx`: platform capability detail.
- `src/pages/SolutionsPage.tsx`: use cases, including smart research as a secondary case.
- `src/pages/TechnologyPage.tsx`: architecture, integration, security, and deployment.
- `src/demo/demo-types.ts`: demo contracts.
- `src/demo/demo-scenarios.ts`: deterministic fixtures.
- `src/demo/demo-store.ts`: progress and reset state machine.
- `src/demo/DemoCenterPage.tsx`: three-stage demo shell.
- `src/demo/knowledge/KnowledgeDemo.tsx`: parsing, chunks, and retrieval simulation.
- `src/demo/workflow/WorkflowDemo.tsx`: constrained workflow builder and run trace.
- `src/demo/agent/AgentDemo.tsx`: multi-turn agent, citations, and execution trace.
- `src/product-bridge/product-bridge.ts`: frontend health and launch client.
- `server/product-bridge.ts`: server-side health and login-ticket adapter.
- `tests/`: Vitest unit and component tests.
- `e2e/website.spec.ts`: Playwright acceptance flow.
- `.env.example`: non-secret local configuration.
- `README.md`: setup, run, test, and demo instructions.

### Task 1: Scaffold the React and Server Workspace

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/app/App.tsx`
- Create: `server/index.ts`
- Create: `.env.example`
- Create: `.gitignore`
- Test: `tests/app-smoke.test.tsx`

- [ ] **Step 1: Write the failing application smoke test**

```tsx
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "../src/app/App";

it("renders the AIFlow product name", () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  expect(screen.getByRole("link", { name: "AIFlow" })).toBeInTheDocument();
});
```

- [ ] **Step 2: Create package metadata and install dependencies**

```json
{
  "name": "aiflow-product-website",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "concurrently \"vite\" \"tsx watch server/index.ts\"",
    "build": "tsc -b && vite build",
    "start": "tsx server/index.ts",
    "test": "vitest run",
    "test:watch": "vitest",
    "e2e": "playwright test",
    "check": "tsc -b --pretty false && vitest run"
  }
}
```

Run:

```powershell
npm install react react-dom react-router-dom zustand framer-motion lucide-react express dotenv
npm install -D typescript vite @vitejs/plugin-react tsx concurrently vitest jsdom @testing-library/react @testing-library/jest-dom @types/react @types/react-dom @types/express @playwright/test
```

Expected: dependencies install without audit-blocking errors.

- [ ] **Step 3: Add the minimal application and server**

```tsx
export function App() {
  return <a href="/" aria-label="AIFlow">AIFlow</a>;
}
```

```ts
import "dotenv/config";
import express from "express";

const app = express();
app.use(express.json());
app.listen(Number(process.env.PORT ?? 4173));
```

- [ ] **Step 4: Configure Vitest and run the smoke test**

Run: `npm test -- tests/app-smoke.test.tsx`

Expected: `1 passed`.

- [ ] **Step 5: Commit the scaffold**

```powershell
git add .
git commit -m "chore: scaffold aiflow product website"
```

If the workspace has not yet been initialized, run `git init` before this commit.

### Task 2: Build the Design System and Site Shell

**Files:**
- Create: `src/app/styles.css`
- Create: `src/shared/SiteShell.tsx`
- Create: `src/shared/ProductMedia.tsx`
- Modify: `src/main.tsx`
- Modify: `src/app/App.tsx`
- Test: `tests/site-shell.test.tsx`

- [ ] **Step 1: Write shell behavior tests**

```tsx
it("shows primary navigation and demo action", () => {
  render(<MemoryRouter><SiteShell><div>content</div></SiteShell></MemoryRouter>);
  expect(screen.getByRole("navigation", { name: "主导航" })).toBeVisible();
  expect(screen.getByRole("link", { name: "开始体验" })).toHaveAttribute("href", "/demo");
});
```

- [ ] **Step 2: Define visual tokens**

Create CSS variables for:

```css
:root {
  --ink: #17201c;
  --muted: #65716b;
  --paper: #ffffff;
  --surface: #f4f7f5;
  --line: #dce4df;
  --brand: #176b5b;
  --brand-soft: #e7f1ed;
  --blue: #406287;
  --violet: #7556a3;
  --focus: #b45f25;
  --radius: 6px;
  --content: 1180px;
}
```

Use fixed responsive breakpoints, zero letter-spacing, visible focus rings, and stable media aspect ratios.

- [ ] **Step 3: Implement the responsive shell**

`SiteShell` must provide:

- Desktop navigation: 产品能力、解决方案、演示中心、技术架构、文档.
- Icon-only mobile menu button with an accessible label.
- “开始体验” link to `/demo`.
- Footer links to product address, docs, and technical pages.
- A skip-to-content link.

- [ ] **Step 4: Implement stable product media**

`ProductMedia` accepts `{ src, alt, caption, aspectRatio }`, preserves the requested aspect ratio, and renders a neutral fallback if the image fails.

- [ ] **Step 5: Verify tests and responsive CSS**

Run: `npm test -- tests/site-shell.test.tsx`

Expected: all shell tests pass.

- [ ] **Step 6: Commit**

```powershell
git add src tests
git commit -m "feat: add site shell and visual system"
```

### Task 3: Add Structured Content and Marketing Routes

**Files:**
- Create: `src/content/site-content.ts`
- Create: `src/pages/HomePage.tsx`
- Create: `src/pages/CapabilitiesPage.tsx`
- Create: `src/pages/SolutionsPage.tsx`
- Create: `src/pages/TechnologyPage.tsx`
- Modify: `src/app/App.tsx`
- Test: `tests/marketing-pages.test.tsx`

- [ ] **Step 1: Write route and positioning tests**

```tsx
it("positions AIFlow as an enterprise AI application platform", () => {
  renderAt("/");
  expect(screen.getByRole("heading", {
    name: "构建并运营企业 AI 应用"
  })).toBeVisible();
});

it("keeps smart research as a solution case", () => {
  renderAt("/solutions");
  expect(screen.getByRole("heading", { name: "档案智能编研" })).toBeVisible();
  expect(screen.queryByRole("link", { name: "智能编研" })).not.toBeInTheDocument();
});
```

- [ ] **Step 2: Model the content**

Export typed arrays:

```ts
export type Capability = {
  slug: string;
  name: string;
  summary: string;
  proof: string;
  image: string;
};

export const capabilities: Capability[] = [
  { slug: "knowledge", name: "企业知识库", summary: "让资料成为可检索、可引用的 AI 资产。", proof: "混合检索、切片管理、来源追踪", image: "/media/knowledge.png" },
  { slug: "workflow", name: "AI 工作流", summary: "以可视化方式编排模型、知识和业务接口。", proof: "DAG、版本发布、节点级运行轨迹", image: "/media/workflow-designer.png" },
  { slug: "agents", name: "业务智能体", summary: "把平台资产发布为终端用户可直接使用的 AI 应用。", proof: "多轮会话、流式回答、引用与路由", image: "/media/chat-conversation.png" }
];
```

- [ ] **Step 3: Implement the homepage**

Use an image-led first viewport with:

- Product name `AIFlow`.
- Literal headline `构建并运营企业 AI 应用`.
- Supporting copy about models, knowledge, workflows, agents, and governance.
- Primary action `开始演示`; secondary action `查看产品能力`.
- A visible hint of the next capability section at desktop and mobile heights.

- [ ] **Step 4: Implement capability, solution, and technology pages**

The solution page lists smart research after the general platform scenarios. The technology page includes React/Vite, Java/Spring, PostgreSQL/达梦, OpenAPI, private deployment, authorization, and audit.

- [ ] **Step 5: Run tests**

Run: `npm test -- tests/marketing-pages.test.tsx`

Expected: homepage positioning and smart-research hierarchy tests pass.

- [ ] **Step 6: Commit**

```powershell
git add src tests
git commit -m "feat: add product marketing pages"
```

### Task 4: Implement the Typed Demo State Machine

**Files:**
- Create: `src/demo/demo-types.ts`
- Create: `src/demo/demo-scenarios.ts`
- Create: `src/demo/demo-store.ts`
- Test: `tests/demo-store.test.ts`

- [ ] **Step 1: Write failing state transition tests**

```ts
it("unlocks workflow only after knowledge completes", () => {
  const store = createDemoStore();
  expect(store.getState().canOpen("workflow")).toBe(false);
  store.getState().completeStage("knowledge");
  expect(store.getState().canOpen("workflow")).toBe(true);
});

it("reset restores the initial scenario", () => {
  const store = createDemoStore();
  store.getState().completeStage("knowledge");
  store.getState().reset();
  expect(store.getState().completed).toEqual([]);
});
```

- [ ] **Step 2: Define stable demo contracts**

```ts
export type DemoStage = "knowledge" | "workflow" | "agent";
export type DemoStatus = "idle" | "running" | "succeeded" | "failed";

export type DemoScenario = {
  id: string;
  title: string;
  documents: DemoDocument[];
  retrieval: RetrievalFixture;
  workflow: WorkflowFixture;
  conversations: ConversationFixture[];
};
```

- [ ] **Step 3: Add one complete enterprise scenario**

Use a realistic “企业制度问答助手” fixture with three short documents, retrieval chunks, a classification/RAG workflow, and two conversation branches. Do not include random values or network calls.

- [ ] **Step 4: Implement store transitions**

Expose `startStage`, `completeStage`, `failStage`, `canOpen`, `setScenario`, and `reset`. Persist only `scenarioId` and completed stages in session storage.

- [ ] **Step 5: Run tests and commit**

Run: `npm test -- tests/demo-store.test.ts`

Expected: transition and reset tests pass.

```powershell
git add src/demo tests/demo-store.test.ts
git commit -m "feat: add deterministic demo state machine"
```

### Task 5: Build the Knowledge Demo

**Files:**
- Create: `src/demo/DemoCenterPage.tsx`
- Create: `src/demo/knowledge/KnowledgeDemo.tsx`
- Create: `src/demo/knowledge/knowledge-simulator.ts`
- Test: `tests/knowledge-demo.test.tsx`

- [ ] **Step 1: Write the interaction test**

```tsx
it("shows cited retrieval results after a question", async () => {
  renderDemo("knowledge");
  await user.click(screen.getByRole("button", { name: "开始解析" }));
  await user.click(screen.getByRole("button", { name: "检索答案" }));
  expect(await screen.findByText("来源：员工差旅管理办法.pdf")).toBeVisible();
  expect(screen.getByRole("button", { name: "进入工作流演示" })).toBeEnabled();
});
```

- [ ] **Step 2: Implement deterministic timing**

`knowledge-simulator.ts` returns stage events using short fixed delays:

```ts
export const parseSteps = [
  { delay: 250, label: "读取文档" },
  { delay: 350, label: "生成知识切片" },
  { delay: 300, label: "建立检索索引" }
];
```

Respect reduced-motion by completing immediately when `prefers-reduced-motion` is active.

- [ ] **Step 3: Implement the user interface**

Include:

- Document selection.
- Parse progress.
- Chunk preview.
- Example question selector and editable question input.
- Ranked retrieval results with source and relevance.
- Completion action to the workflow stage.

- [ ] **Step 4: Add loading, failure, and reset behavior**

Provide a visible retry action for simulated failure and preserve the selected scenario after stage reset.

- [ ] **Step 5: Run tests and commit**

Run: `npm test -- tests/knowledge-demo.test.tsx`

Expected: the complete knowledge interaction passes.

```powershell
git add src/demo tests/knowledge-demo.test.tsx
git commit -m "feat: add interactive knowledge demo"
```

### Task 6: Build the Workflow Demo

**Files:**
- Create: `src/demo/workflow/WorkflowDemo.tsx`
- Create: `src/demo/workflow/workflow-model.ts`
- Create: `src/demo/workflow/WorkflowCanvas.tsx`
- Create: `src/demo/workflow/RunTrace.tsx`
- Test: `tests/workflow-demo.test.tsx`

- [ ] **Step 1: Write the workflow test**

```tsx
it("runs the recommended workflow and exposes node traces", async () => {
  renderDemo("workflow", { completed: ["knowledge"] });
  await user.click(screen.getByRole("button", { name: "应用推荐流程" }));
  await user.click(screen.getByRole("button", { name: "运行调试" }));
  expect(await screen.findByText("运行成功")).toBeVisible();
  await user.click(screen.getByRole("button", { name: "知识检索节点详情" }));
  expect(screen.getByText("输出：3 条知识片段")).toBeVisible();
});
```

- [ ] **Step 2: Define the constrained workflow model**

Support six node kinds: start, classifier, knowledge, model, condition, end. Validate one start, at least one end, and connected paths before running.

- [ ] **Step 3: Implement the stable canvas**

Use CSS/SVG connections for this constrained demo rather than a full workflow engine. Provide:

- Node palette.
- “应用推荐流程” action.
- Selected-node property panel.
- Zoom controls.
- Keyboard-accessible node selection.

- [ ] **Step 4: Implement run animation and trace**

Run nodes in fixture order, mark active/succeeded/failed states, and expose input, output, elapsed time, and log text in `RunTrace`.

- [ ] **Step 5: Run tests and commit**

Run: `npm test -- tests/workflow-demo.test.tsx`

Expected: recommended-flow run and trace assertions pass.

```powershell
git add src/demo tests/workflow-demo.test.tsx
git commit -m "feat: add workflow builder demo"
```

### Task 7: Build the Agent Demo

**Files:**
- Create: `src/demo/agent/AgentDemo.tsx`
- Create: `src/demo/agent/conversation-simulator.ts`
- Create: `src/demo/agent/CitationList.tsx`
- Create: `src/demo/agent/ExecutionTrace.tsx`
- Test: `tests/agent-demo.test.tsx`

- [ ] **Step 1: Write the conversation test**

```tsx
it("streams a response with citations and execution trace", async () => {
  renderDemo("agent", { completed: ["knowledge", "workflow"] });
  await user.click(screen.getByRole("button", { name: "发送示例问题" }));
  expect(await screen.findByText("员工差旅管理办法.pdf")).toBeVisible();
  await user.click(screen.getByRole("button", { name: "查看运行轨迹" }));
  expect(screen.getByText("问题分类 → 知识检索 → 大模型")).toBeVisible();
});
```

- [ ] **Step 2: Implement deterministic streaming**

Split fixture responses into semantic text chunks, append on fixed intervals, and expose `cancel()` and reduced-motion immediate completion.

- [ ] **Step 3: Implement the agent interface**

Include:

- Agent identity and capabilities.
- Conversation history.
- Suggested questions.
- Fixed composer.
- Streaming answer.
- Citation list below the answer.
- Collapsible execution trace.

- [ ] **Step 4: Connect final completion and reset**

On the first successful response, complete the agent stage and show `演示完成`, `重新体验`, and `进入真实产品` actions.

- [ ] **Step 5: Run tests and commit**

Run: `npm test -- tests/agent-demo.test.tsx`

Expected: streaming, citations, and trace tests pass.

```powershell
git add src/demo tests/agent-demo.test.tsx
git commit -m "feat: add business agent demo"
```

### Task 8: Add the Guarded Real-Product Bridge

**Files:**
- Create: `src/product-bridge/product-bridge.ts`
- Create: `src/product-bridge/ProductLaunchButton.tsx`
- Create: `server/product-bridge.ts`
- Modify: `server/index.ts`
- Modify: `vite.config.ts`
- Modify: `.env.example`
- Test: `tests/product-bridge.test.ts`

- [ ] **Step 1: Write server adapter tests**

```ts
it("reports unavailable without leaking credentials", async () => {
  mockFetch.mockRejectedValue(new Error("offline"));
  const result = await checkProductHealth(config);
  expect(result).toEqual({ available: false, mode: "unavailable" });
  expect(JSON.stringify(result)).not.toContain("admin123");
});
```

- [ ] **Step 2: Define environment configuration**

```dotenv
PORT=4173
VITE_PRODUCT_BRIDGE_ENABLED=true
AIFLOW_PRODUCT_URL=http://127.0.0.1:5173
AIFLOW_API_URL=http://127.0.0.1:8080
AIFLOW_DEMO_USERNAME=
AIFLOW_DEMO_PASSWORD=
AIFLOW_LOGIN_MODE=confirm
```

No real credentials are committed.

- [ ] **Step 3: Implement health and launch endpoints**

Create:

- `GET /api/product/health` → `{ available, mode }`
- `POST /api/product/launch` → either a short-lived ticket URL or `{ mode: "confirm", url, username }`

The first implementation uses `confirm` mode unless the AIFlow backend exposes a documented one-time ticket endpoint. Never return the password.

- [ ] **Step 4: Implement the frontend launch control**

The button checks health, displays an unavailable message without blocking the local demo, and opens the returned URL only after a successful response.

- [ ] **Step 5: Run tests and commit**

Run: `npm test -- tests/product-bridge.test.ts`

Expected: unavailable and confirm-mode tests pass with no credential leakage.

```powershell
git add server src/product-bridge tests .env.example vite.config.ts
git commit -m "feat: add guarded aiflow product bridge"
```

### Task 9: Add Product Assets, Accessibility, and Acceptance Tests

**Files:**
- Create: `public/media/dashboard.png`
- Create: `public/media/workflow-designer.png`
- Create: `public/media/knowledge.png`
- Create: `public/media/chat-conversation.png`
- Create: `e2e/website.spec.ts`
- Modify: `src/app/styles.css`
- Modify: `README.md`
- Test: `e2e/website.spec.ts`

- [ ] **Step 1: Copy approved product screenshots**

Source from:

```text
D:\openworkspace\aiworkflow\docs\images\manual\
```

Use dashboard, workflow designer, knowledge, and chat conversation images. Do not crop away the product UI being explained.

- [ ] **Step 2: Write the end-to-end acceptance test**

```ts
test("visitor completes the full demo", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "开始演示" }).click();
  await page.getByRole("button", { name: "开始解析" }).click();
  await page.getByRole("button", { name: "检索答案" }).click();
  await page.getByRole("button", { name: "进入工作流演示" }).click();
  await page.getByRole("button", { name: "应用推荐流程" }).click();
  await page.getByRole("button", { name: "运行调试" }).click();
  await page.getByRole("button", { name: "发布为智能体" }).click();
  await page.getByRole("button", { name: "发送示例问题" }).click();
  await expect(page.getByText("演示完成")).toBeVisible();
});
```

- [ ] **Step 3: Add accessibility checks**

Verify:

- Skip link.
- Keyboard navigation through demo controls.
- Visible focus.
- Reduced-motion behavior.
- Heading hierarchy.
- Alternative text for every meaningful screenshot.

- [ ] **Step 4: Run the full automated suite**

Run:

```powershell
npm run check
npx playwright install chromium
npm run e2e
npm run build
```

Expected: typecheck, Vitest, Playwright, and production build all pass.

- [ ] **Step 5: Perform visual verification**

Start the app and inspect with the in-app browser at:

- Desktop: 1440 × 900
- Small laptop: 1280 × 720
- Mobile: 390 × 844

Capture homepage and all three demo stages. Verify no overlap, overflow, clipped controls, blank media, or unreadable text. Confirm the next section is hinted below the homepage first viewport.

- [ ] **Step 6: Complete README**

Document:

```powershell
Copy-Item .env.example .env
npm install
npm run dev
```

Explain local demo behavior, bridge modes, test commands, and the requirement for a restricted AIFlow demo account.

- [ ] **Step 7: Commit final verification work**

```powershell
git add public e2e src/app/styles.css README.md
git commit -m "test: verify aiflow website experience"
```

## Final Verification

- [ ] Run `npm run check`.
- [ ] Run `npm run e2e`.
- [ ] Run `npm run build`.
- [ ] Confirm `dist/` is served by `npm start`.
- [ ] Confirm `http://127.0.0.1:5173` being offline does not break the independent demo.
- [ ] Confirm no committed file contains `admin123`.
- [ ] Confirm smart research appears only as a secondary solution case.
- [ ] Review desktop, laptop, and mobile screenshots before declaring completion.
