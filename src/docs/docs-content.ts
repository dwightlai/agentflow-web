import { enCollections } from "./content/en";
import { zhCollections } from "./content/zh";
import type {
  DocArticle,
  DocBlock,
  DocSection,
  DocsCollection,
  DocsCollectionId,
  DocsLocale,
  DocsSearchResult
} from "./content/docs-types";

const COLLECTIONS: Record<DocsLocale, DocsCollection[]> = {
  zh: zhCollections,
  en: enCollections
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
