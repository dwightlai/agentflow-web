import { BookOpen, Braces, Cable } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useLocalizedPath } from "../i18n/LanguageSwitcher";
import type { DocsCollection, DocsCollectionId } from "./docs-content";

const icons = { "user-guide": BookOpen, technical: Braces, api: Cable } as const;

export function DocsSidebar({ collections, currentCollection, currentSlug, onNavigate }: { collections: DocsCollection[]; currentCollection: DocsCollectionId; currentSlug: string; onNavigate?: () => void }) {
  const path = useLocalizedPath();
  const { t } = useTranslation("marketing");
  return <nav className="docs-sidebar-nav" aria-label={t("docsCenter.menu")}>{collections.map((collection) => { const Icon = icons[collection.id]; return <section key={collection.id}><h2><Icon aria-hidden="true" />{collection.title}</h2><ul>{collection.articles.map((article) => { const active = collection.id === currentCollection && article.slug === currentSlug; return <li key={article.slug}><Link className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined} to={path(`/docs/${collection.id}/${article.slug}`)} onClick={onNavigate}>{article.title}</Link></li>; })}</ul></section>; })}</nav>;
}
