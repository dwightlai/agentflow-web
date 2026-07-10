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
