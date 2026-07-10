import { ArrowRight, BookOpen, Braces, Cable, CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import i18n from "../i18n/i18n";
import { useLocalizedPath } from "../i18n/LanguageSwitcher";
import { getCollections, type DocsLocale } from "./docs-content";
import { DocsSearch } from "./DocsSearch";

const icons = [BookOpen, Braces, Cable];

export function DocsHomePage() {
  const locale: DocsLocale = i18n.resolvedLanguage === "zh" ? "zh" : "en";
  const collections = getCollections(locale);
  const path = useLocalizedPath();
  const { t } = useTranslation("marketing");
  const audiences = t("docsCenter.audiences", { returnObjects: true }) as Array<{ title: string; text: string }>;

  return <div className="docs-home"><header className="docs-home-intro section-inner"><div><p className="eyebrow">{t("docsCenter.eyebrow")}</p><h1>{t("docsCenter.title")}</h1><p>{t("docsCenter.intro")}</p></div><DocsSearch locale={locale} /></header><section className="docs-start-band"><div className="section-inner"><div><span>{t("docsCenter.startTitle")}</span><h2>{collections[0].articles[0].title}</h2><p>{t("docsCenter.startText")}</p></div><Link to={path("/docs/user-guide/quick-start")}>{t("docsCenter.startAction")}<ArrowRight aria-hidden="true" /></Link></div></section><section className="section-inner docs-collection-list" aria-labelledby="docs-browse-title"><h2 id="docs-browse-title">{t("docsCenter.browse")}</h2>{collections.map((collection, index) => { const Icon = icons[index]; const first = collection.articles[0]; return <article key={collection.id}><Icon aria-hidden="true" /><div><h3><Link to={path(`/docs/${collection.id}/${first.slug}`)}>{collection.title}</Link></h3><p>{collection.description}</p><span>{collection.articles.length} {locale === "zh" ? "篇文章" : "articles"}</span></div><Link aria-label={`${t("docsCenter.openArticle")} ${collection.title}`} to={path(`/docs/${collection.id}/${first.slug}`)}><ArrowRight aria-hidden="true" /></Link></article>; })}</section><section className="docs-audience-band"><div className="section-inner"><h2>{t("docsCenter.audienceTitle")}</h2><div>{audiences.map((item) => <article key={item.title}><CheckCircle2 aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section></div>;
}
