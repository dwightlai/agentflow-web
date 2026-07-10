import { describe, expect, it } from "vitest";
import {
  getArticle,
  getArticleNavigation,
  getCollections,
  getTableOfContents,
  searchDocs
} from "../src/docs/docs-content";

describe("documentation content", () => {
  it("exposes exactly three structurally identical locale collections", () => {
    const zh = getCollections("zh");
    const en = getCollections("en");

    expect(zh).toHaveLength(3);
    expect(zh.map((collection) => collection.id)).toEqual(["user-guide", "technical", "api"]);
    expect(en.map((collection) => collection.id)).toEqual(zh.map((collection) => collection.id));
    expect(en.map((collection) => collection.articles.map((article) => article.slug)))
      .toEqual(zh.map((collection) => collection.articles.map((article) => article.slug)));

    for (let collectionIndex = 0; collectionIndex < zh.length; collectionIndex += 1) {
      for (let articleIndex = 0; articleIndex < zh[collectionIndex].articles.length; articleIndex += 1) {
        const zhArticle = zh[collectionIndex].articles[articleIndex];
        const enArticle = en[collectionIndex].articles[articleIndex];
        expect(zhArticle.sections.length).toBeGreaterThanOrEqual(2);
        expect(enArticle.sections.map((section) => section.id))
          .toEqual(zhArticle.sections.map((section) => section.id));
        expect(new Set(zhArticle.sections.map((section) => section.id)).size)
          .toBe(zhArticle.sections.length);
        expect(zhArticle.sections.every((section) => section.blocks.length > 0)).toBe(true);
        expect(enArticle.sections.every((section) => section.blocks.length > 0)).toBe(true);
        expect(enArticle.verifiedAt).toBe(zhArticle.verifiedAt);
        expect(enArticle.sourceLabels.length).toBe(zhArticle.sourceLabels.length);
      }
    }
  });

  it("looks up an article and builds ordered navigation", () => {
    expect(getArticle("zh", "user-guide", "knowledge-base")?.title).toBe("知识库与检索验证");

    const navigation = getArticleNavigation("zh", "user-guide", "knowledge-base");
    expect(navigation.previous?.slug).toBe("model-configuration");
    expect(navigation.next?.slug).toBe("workflow-building");
  });

  it("searches titles, headings, keywords, and block content", () => {
    const results = searchDocs("zh", "pgvector");

    expect(results.some((result) => (
      result.collection.id === "technical" && result.article.slug === "vector-stores"
    ))).toBe(true);
  });

  it("extracts stable section anchors", () => {
    const article = getArticle("en", "api", "authentication");

    expect(article).toBeDefined();
    expect(getTableOfContents(article!))
      .toContainEqual(expect.objectContaining({ id: "required-headers" }));
  });

  it("does not publish local secrets or internal absolute paths", () => {
    const serialized = JSON.stringify([getCollections("zh"), getCollections("en")]);

    expect(serialized).not.toMatch(/admin123|8e49880e|xffvqpx2ms/i);
    expect(serialized).not.toMatch(/D:\\openworkspace/i);
  });
});
