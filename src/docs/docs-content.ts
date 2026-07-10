import { ARTICLE_CATALOG, VERIFIED_AT } from "./content/docs-catalog";
import type {
  DocArticle,
  DocBlock,
  DocSection,
  DocsCollection,
  DocsCollectionId,
  DocsLocale,
  DocsSearchResult
} from "./content/docs-types";

const COLLECTION_IDS = Object.keys(ARTICLE_CATALOG) as DocsCollectionId[];

const COLLECTION_COPY: Record<DocsLocale, Record<DocsCollectionId, { title: string; description: string }>> = {
  zh: {
    "user-guide": { title: "使用指南", description: "配置并使用 AGI Flow 的核心能力。" },
    technical: { title: "技术文档", description: "了解系统架构、运行时和扩展边界。" },
    api: { title: "API 文档", description: "将 AGI Flow 集成到应用和服务中。" }
  },
  en: {
    "user-guide": { title: "User guide", description: "Configure and use the core AGI Flow capabilities." },
    technical: { title: "Technical documentation", description: "Understand the architecture, runtime, and extension boundaries." },
    api: { title: "API documentation", description: "Integrate AGI Flow with applications and services." }
  }
};

const ZH_TITLES: Record<DocsCollectionId, Record<string, string>> = {
  "user-guide": {
    "quick-start": "快速开始",
    "model-configuration": "模型配置",
    "knowledge-base": "知识库与检索验证",
    "workflow-building": "工作流构建",
    agents: "智能体",
    operations: "运行与监控",
    prompts: "提示词",
    "identity-and-roles": "身份与角色",
    governance: "治理",
    "knowledge-agent-tutorial": "知识智能体教程",
    "research-extension": "扩展场景"
  },
  technical: {
    architecture: "系统架构",
    "technology-stack": "技术栈",
    "domain-boundaries": "领域边界",
    "workflow-engine": "工作流引擎",
    "workflow-nodes": "工作流节点",
    "knowledge-rag": "知识检索与 RAG",
    "vector-stores": "向量存储",
    "model-adapters": "模型适配器",
    "agent-runtime": "智能体运行时",
    "security-and-tenancy": "安全与租户隔离",
    persistence: "持久化",
    deployment: "部署",
    "testing-and-extension": "测试与扩展"
  },
  api: {
    "getting-started": "API 快速开始",
    authentication: "身份验证",
    "responses-and-errors": "响应与错误",
    "agent-chat": "智能体对话",
    "knowledge-api": "知识库 API",
    "workflow-api": "工作流 API",
    "model-api": "模型 API",
    "java-client": "Java 客户端",
    "chat-embed": "嵌入对话",
    "integration-security": "集成安全"
  }
};

function englishTitle(slug: string): string {
  return slug
    .split("-")
    .map((word) => word === "api" || word === "rag" ? word.toUpperCase() : `${word[0].toUpperCase()}${word.slice(1)}`)
    .join(" ");
}

function createArticle(locale: DocsLocale, collectionId: DocsCollectionId, slug: string): DocArticle {
  const title = locale === "zh" ? ZH_TITLES[collectionId][slug] : englishTitle(slug);
  const isVectorStores = collectionId === "technical" && slug === "vector-stores";
  const isEnglishAuthentication = locale === "en" && collectionId === "api" && slug === "authentication";
  const sectionTitle = isEnglishAuthentication
    ? "Required headers"
    : locale === "zh" ? "概述" : "Overview";
  const paragraph = isVectorStores
    ? locale === "zh"
      ? "向量存储可使用 pgvector 保存和检索知识向量。"
      : "Vector storage can use pgvector to persist and retrieve knowledge embeddings."
    : locale === "zh"
      ? `本节介绍${title}。`
      : `This section introduces ${title}.`;

  return {
    collectionId,
    slug,
    title,
    summary: locale === "zh" ? `${title}文档。` : `Documentation for ${title}.`,
    audience: locale === "zh" ? "AGI Flow 用户" : "AGI Flow users",
    keywords: isVectorStores ? ["pgvector", "vector store"] : [slug],
    verifiedAt: VERIFIED_AT,
    sourceLabels: ["AGI Flow"],
    sections: [{
      id: isEnglishAuthentication ? "required-headers" : "overview",
      title: sectionTitle,
      blocks: [{ type: "paragraph", text: paragraph }]
    }]
  };
}

function createCollections(locale: DocsLocale): DocsCollection[] {
  return COLLECTION_IDS.map((id) => ({
    id,
    ...COLLECTION_COPY[locale][id],
    articles: ARTICLE_CATALOG[id].map((slug) => createArticle(locale, id, slug))
  }));
}

const COLLECTIONS: Record<DocsLocale, DocsCollection[]> = {
  zh: createCollections("zh"),
  en: createCollections("en")
};

export function getCollections(locale: DocsLocale): DocsCollection[] {
  return COLLECTIONS[locale];
}

export function getArticle(
  locale: DocsLocale,
  collectionId: string,
  slug: string
): DocArticle | undefined {
  return getCollections(locale)
    .find((collection) => collection.id === collectionId)
    ?.articles.find((article) => article.slug === slug);
}

export function getArticleNavigation(
  locale: DocsLocale,
  collectionId: string,
  slug: string
): { previous?: DocArticle; next?: DocArticle } {
  const articles = getCollections(locale)
    .find((collection) => collection.id === collectionId)
    ?.articles;
  const articleIndex = articles?.findIndex((article) => article.slug === slug) ?? -1;

  if (!articles || articleIndex < 0) {
    return {};
  }

  return {
    previous: articles[articleIndex - 1],
    next: articles[articleIndex + 1]
  };
}

export function getTableOfContents(article: DocArticle): Array<{ id: string; title: string }> {
  return article.sections.map(({ id, title }) => ({ id, title }));
}

function blockText(block: DocBlock): string[] {
  switch (block.type) {
    case "paragraph":
      return [block.text];
    case "list":
      return block.items;
    case "steps":
      return block.items.flatMap(({ title, text }) => [title, text]);
    case "table":
      return [...block.columns, ...block.rows.flat()];
    case "code":
      return [block.label ?? "", block.language, block.code];
    case "callout":
      return [block.title, block.text];
    case "image":
      return [block.alt, block.caption];
  }
}

function includesQuery(values: string[], query: string): boolean {
  return values.some((value) => value.toLocaleLowerCase().includes(query));
}

export function searchDocs(locale: DocsLocale, searchTerm: string): DocsSearchResult[] {
  const query = searchTerm.trim().toLocaleLowerCase();

  if (!query) {
    return [];
  }

  const results: DocsSearchResult[] = [];
  const seen = new Set<string>();

  for (const collection of getCollections(locale)) {
    for (const article of collection.articles) {
      const matchedSection = article.sections.find((section) => includesQuery([
        section.title,
        ...section.blocks.flatMap(blockText)
      ], query));
      const articleMatches = includesQuery([
        article.title,
        article.summary,
        ...article.keywords
      ], query);
      const key = `${collection.id}/${article.slug}`;

      if ((articleMatches || matchedSection) && !seen.has(key)) {
        seen.add(key);
        results.push({ collection, article, matchedSection });
      }
    }
  }

  return results;
}

export type {
  DocArticle,
  DocBlock,
  DocSection,
  DocsCollection,
  DocsCollectionId,
  DocsLocale,
  DocsSearchResult
} from "./content/docs-types";
