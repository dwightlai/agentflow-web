import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { getSolutions } from "../content/site-content";
import { useLocalizedPath } from "../i18n/LanguageSwitcher";

export function SolutionsPage() {
  const { t } = useTranslation("marketing");
  const path = useLocalizedPath();
  const solutions = getSolutions(t);
  const primary = solutions.filter((item) => !item.secondary);
  const secondary = solutions.find((item) => item.secondary)!;
  return <div className="marketing-page"><header className="page-intro section-inner"><p className="eyebrow">{t("solutionsPage.eyebrow")}</p><h1>{t("solutionsPage.title")}</h1><p>{t("solutionsPage.intro")}</p></header>
    <section className="section-inner solution-list">{primary.map((item,index) => <article key={item.name}><span className="solution-number">0{index+1}</span><p className="solution-audience">{item.audience}</p><h2>{item.name}</h2><p>{item.summary}</p><strong>{item.outcome}</strong></article>)}</section>
    <section className="case-band"><div className="section-inner case-grid"><div><p className="eyebrow">{t("solutionsPage.caseEyebrow")}</p><h2>{secondary.name}</h2></div><div><p>{secondary.summary}</p><strong>{secondary.outcome}</strong><Link to={path("/demo")}>{t("solutionsPage.try")} <ArrowRight aria-hidden="true" /></Link></div></div></section>
  </div>;
}
