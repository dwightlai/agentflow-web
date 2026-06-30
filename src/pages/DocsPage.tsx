import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { capabilities } from "../content/site-content";
import { ProductMedia } from "../shared/ProductMedia";

export function DocsPage() {
  const { slug } = useParams();
  const capability = capabilities.find((item) => item.slug === slug);

  if (slug && !capability) {
    return (
      <section className="page-placeholder">
        <h1>文档未找到</h1>
        <Link to="/docs">返回技术文档</Link>
      </section>
    );
  }

  if (capability) {
    return (
      <div className="marketing-page">
        <article className="page-intro section-inner">
          <Link to="/docs">
            <ArrowLeft aria-hidden="true" /> 返回技术文档
          </Link>
          <p className="eyebrow">CAPABILITY GUIDE</p>
          <h1>{capability.name}</h1>
          <p>{capability.summary}</p>
          <strong>{capability.proof}</strong>
          <ProductMedia
            src={capability.image}
            alt={`Agent Flow ${capability.name}界面`}
            aspectRatio="16 / 10"
          />
        </article>
      </div>
    );
  }

  return (
    <div className="marketing-page">
      <header className="page-intro section-inner">
        <p className="eyebrow">DOCUMENTATION</p>
        <h1>技术文档</h1>
        <p>浏览 Agent Flow 平台能力、工作方式与关键操作入口。</p>
      </header>
      <section className="section-inner capability-list">
        {capabilities.map((item) => (
          <article className="capability-row" key={item.slug}>
            <div className="row-index">{item.index}</div>
            <div className="row-copy">
              <h2>
                <Link to={`/docs/capabilities/${item.slug}`}>{item.name}</Link>
              </h2>
              <p>{item.summary}</p>
              <Link to={`/docs/capabilities/${item.slug}`}>
                阅读能力文档 <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
