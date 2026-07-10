import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { DocArticle, DocBlock } from "./docs-content";

function CodeBlock({ block }: { block: Extract<DocBlock, { type: "code" }> }) {
  const [copied, setCopied] = useState(false);
  const { t } = useTranslation("marketing");

  async function copyCode() {
    await navigator.clipboard?.writeText(block.code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="doc-code">
      <div className="doc-code-head">
        <span>{block.label ?? block.language}</span>
        <button type="button" onClick={() => void copyCode()} aria-label={t(copied ? "docsCenter.copied" : "docsCenter.copy")}>
          {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        </button>
      </div>
      <pre><code className={`language-${block.language}`}>{block.code}</code></pre>
    </div>
  );
}

function renderBlock(block: DocBlock, key: string) {
  switch (block.type) {
    case "paragraph":
      return <p key={key}>{block.text}</p>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return <List key={key}>{block.items.map((item) => <li key={item}>{item}</li>)}</List>;
    }
    case "steps":
      return <ol className="doc-steps" key={key}>{block.items.map((item) => <li key={item.title}><strong>{item.title}</strong><p>{item.text}</p></li>)}</ol>;
    case "table":
      return <div className="doc-table-wrap" key={key}><table><thead><tr>{block.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead><tbody>{block.rows.map((row, rowIndex) => <tr key={`${rowIndex}-${row.join("-")}`}>{row.map((cell, cellIndex) => <td key={`${cellIndex}-${cell}`}>{cell}</td>)}</tr>)}</tbody></table></div>;
    case "code":
      return <CodeBlock block={block} key={key} />;
    case "callout":
      return <aside className={`doc-callout is-${block.tone}`} key={key}><strong>{block.title}</strong><p>{block.text}</p></aside>;
    case "image":
      return <figure className="doc-figure" key={key}><img src={block.src} alt={block.alt} /><figcaption>{block.caption}</figcaption></figure>;
    default: {
      const exhaustive: never = block;
      return exhaustive;
    }
  }
}

export function DocContentRenderer({ article }: { article: DocArticle }) {
  return <>{article.sections.map((item) => <section className="doc-section" id={item.id} aria-labelledby={`${item.id}-title`} key={item.id}><h2 id={`${item.id}-title`}><a href={`#${item.id}`}>{item.title}</a></h2>{item.blocks.map((block, index) => renderBlock(block, `${item.id}-${index}`))}</section>)}</>;
}
