import { useTranslation } from "react-i18next";
import { getTableOfContents, type DocArticle } from "./docs-content";

export function DocsTableOfContents({ article }: { article: DocArticle }) {
  const { t } = useTranslation("marketing");
  return <nav className="docs-toc-nav" aria-label={t("docsCenter.onThisPage")}><strong>{t("docsCenter.onThisPage")}</strong><ol>{getTableOfContents(article).map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.title}</a></li>)}</ol></nav>;
}
