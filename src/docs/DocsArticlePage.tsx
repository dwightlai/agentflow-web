import { ArrowLeft, ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import i18n from "../i18n/i18n";
import { useLocalizedPath } from "../i18n/LanguageSwitcher";
import { DocContentRenderer } from "./DocContentRenderer";
import { getArticle, getArticleNavigation, getCollections, type DocsCollectionId, type DocsLocale } from "./docs-content";
import { DocsSidebar } from "./DocsSidebar";
import { DocsTableOfContents } from "./DocsTableOfContents";

function isCollection(value: string | undefined): value is DocsCollectionId {
  return value === "user-guide" || value === "technical" || value === "api";
}

export function DocsArticlePage() {
  const { collection, slug } = useParams();
  const [menuOpen, setMenuOpen] = useState(false);
  const locale: DocsLocale = i18n.resolvedLanguage === "zh" ? "zh" : "en";
  const path = useLocalizedPath();
  const { t } = useTranslation("marketing");
  const article = collection && slug ? getArticle(locale, collection, slug) : undefined;
  useEffect(() => setMenuOpen(false), [collection, slug]);

  if (!article || !isCollection(collection) || !slug) return <section className="docs-not-found section-inner"><p className="eyebrow">404 / DOCUMENTATION</p><h1>{t("docsCenter.notFoundTitle")}</h1><p>{t("docsCenter.notFoundText")}</p><Link to={path("/docs")}><ArrowLeft aria-hidden="true" />{t("docsCenter.backHome")}</Link></section>;

  const navigation = getArticleNavigation(locale, collection, slug);
  const collections = getCollections(locale);
  return <div className="docs-reader"><button className="docs-mobile-nav" type="button" aria-label={t("docsCenter.menu")} aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}><Menu aria-hidden="true" />{t("docsCenter.menu")}</button>{menuOpen && <button className="docs-drawer-backdrop" type="button" aria-label={t("docsCenter.closeMenu")} onClick={() => setMenuOpen(false)} />}<aside className={`docs-sidebar${menuOpen ? " is-open" : ""}`}><div className="docs-sidebar-head"><Link to={path("/docs")}>{t("docsCenter.backHome")}</Link><button type="button" aria-label={t("docsCenter.closeMenu")} onClick={() => setMenuOpen(false)}><X aria-hidden="true" /></button></div><DocsSidebar collections={collections} currentCollection={collection} currentSlug={slug} onNavigate={() => setMenuOpen(false)} /></aside><article className="docs-article"><header><p className="docs-article-collection">{collections.find((item) => item.id === collection)?.title}</p><h1>{article.title}</h1><p>{article.summary}</p><div><span>{article.audience}</span><span>{t("docsCenter.verified")} · {article.verifiedAt}</span></div></header><DocContentRenderer article={article} /><footer className="docs-article-footer"><div><strong>{t("docsCenter.sources")}</strong><p>{article.sourceLabels.join(" · ")}</p></div><nav aria-label={`${t("docsCenter.previous")} / ${t("docsCenter.next")}`}>{navigation.previous && <Link to={path(`/docs/${collection}/${navigation.previous.slug}`)}><ArrowLeft aria-hidden="true" /><span>{t("docsCenter.previous")}<strong>{navigation.previous.title}</strong></span></Link>}{navigation.next && <Link to={path(`/docs/${collection}/${navigation.next.slug}`)}><span>{t("docsCenter.next")}<strong>{navigation.next.title}</strong></span><ArrowRight aria-hidden="true" /></Link>}</nav></footer></article><aside className="docs-toc"><DocsTableOfContents article={article} /></aside></div>;
}
