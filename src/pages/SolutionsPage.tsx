import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { solutions } from "../content/site-content";

export function SolutionsPage() {
  const primary = solutions.filter((item) => !item.secondary);
  const secondary = solutions.find((item) => item.secondary)!;

  return (
    <div className="marketing-page">
      <header className="page-intro section-inner">
        <p className="eyebrow">SOLUTIONS</p>
        <h1>解决方案</h1>
        <p>以通用平台能力组合业务场景，在可控边界内让 AI 真正进入工作流程。</p>
      </header>
      <section className="section-inner solution-list">
        {primary.map((item, index) => (
          <article key={item.name}>
            <span className="solution-number">0{index + 1}</span>
            <p className="solution-audience">{item.audience}</p>
            <h2>{item.name}</h2>
            <p>{item.summary}</p>
            <strong>{item.outcome}</strong>
          </article>
        ))}
      </section>
      <section className="case-band">
        <div className="section-inner case-grid">
          <div>
            <p className="eyebrow">SECONDARY INDUSTRY CASE</p>
            <h2>{secondary.name}</h2>
          </div>
          <div>
            <p>{secondary.summary}</p>
            <strong>{secondary.outcome}</strong>
            <Link to="/demo">体验通用能力 <ArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
