import type { DocsCollectionId } from "./docs-types";

export const VERIFIED_AT = "2026-07-10";

export const ARTICLE_CATALOG = {
  "user-guide": [
    "quick-start",
    "model-configuration",
    "knowledge-base",
    "workflow-building",
    "agents",
    "operations",
    "prompts",
    "identity-and-roles",
    "governance",
    "knowledge-agent-tutorial",
    "research-extension"
  ],
  technical: [
    "architecture",
    "technology-stack",
    "domain-boundaries",
    "workflow-engine",
    "workflow-nodes",
    "knowledge-rag",
    "vector-stores",
    "model-adapters",
    "agent-runtime",
    "security-and-tenancy",
    "persistence",
    "deployment",
    "testing-and-extension"
  ],
  api: [
    "getting-started",
    "authentication",
    "responses-and-errors",
    "agent-chat",
    "knowledge-api",
    "workflow-api",
    "model-api",
    "java-client",
    "chat-embed",
    "integration-security"
  ]
} as const satisfies Record<DocsCollectionId, readonly string[]>;

export const LEGACY_CAPABILITY_DOCS: Record<string, string> = {
  knowledge: "/docs/user-guide/knowledge-base",
  workflow: "/docs/user-guide/workflow-building",
  agents: "/docs/user-guide/agents",
  models: "/docs/user-guide/model-configuration",
  connectors: "/docs/api/getting-started",
  governance: "/docs/user-guide/governance",
  operations: "/docs/user-guide/operations"
};
