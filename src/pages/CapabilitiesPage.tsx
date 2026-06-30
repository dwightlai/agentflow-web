import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { capabilities } from "../content/site-content";
import { ProductMedia } from "../shared/ProductMedia";
import { CapabilityVisual } from "./CapabilityVisual";

export function CapabilitiesPage() {
  return (
    <div className="marketing-page">
      <header className="page-intro section-inner">
        <p className="eyebrow">PLATFORM CAPABILITIES</p>
        <h1>产品能力</h1>
        <p>覆盖企业 AI 应用从资产准备、流程构建到发布运营的完整生命周期。</p>
      </header>
      <section className="section-inner capability-list">
        {capabilities.map((item, index) => (
          <article className="capability-row" id={item.slug} key={item.slug}>
            <div className="row-index">{item.index}</div>
            <div className="row-copy">
              <h2>{item.name}</h2>
              <p>{item.summary}</p>
              <strong>{item.proof}</strong>
              <Link to={`/docs/capabilities/${item.slug}`}>
                了解工作方式 <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
            {index < 3 ? (
              <ProductMedia
                src={item.image}
                alt={`Agent Flow ${item.name}界面`}
                aspectRatio="16 / 10"
              />
            ) : (
              <CapabilityVisual type={item.slug as "models" | "connectors" | "governance" | "operations"} />
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
