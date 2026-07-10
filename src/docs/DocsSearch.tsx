import { Search, X } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useLocalizedPath } from "../i18n/LanguageSwitcher";
import { searchDocs, type DocsLocale } from "./docs-content";

export function DocsSearch({ locale }: { locale: DocsLocale }) {
  const [query, setQuery] = useState("");
  const { t } = useTranslation("marketing");
  const path = useLocalizedPath();
  const normalized = query.trim();
  const results = normalized.length >= 2 ? searchDocs(locale, normalized).slice(0, 8) : [];

  return <div className="docs-search" onKeyDown={(event) => { if (event.key === "Escape") setQuery(""); }}><label htmlFor="docs-search-input">{t("docsCenter.searchLabel")}</label><div className="docs-search-input"><Search aria-hidden="true" /><input id="docs-search-input" type="search" value={query} placeholder={t("docsCenter.searchPlaceholder")} onChange={(event) => setQuery(event.target.value)} />{query && <button type="button" aria-label={t("docsCenter.clearSearch")} onClick={() => setQuery("")}><X aria-hidden="true" /></button>}</div>{normalized.length >= 2 && <div className="docs-search-results"><p role="status">{results.length ? t("docsCenter.results", { count: results.length }) : t("docsCenter.noResults")}</p>{results.length > 0 && <ul>{results.map((result) => <li key={`${result.collection.id}-${result.article.slug}`}><Link to={path(`/docs/${result.collection.id}/${result.article.slug}`)}><span>{result.collection.title}</span><strong>{result.article.title}</strong>{result.matchedSection && <small>{result.matchedSection.title}</small>}</Link></li>)}</ul>}</div>}</div>;
}
