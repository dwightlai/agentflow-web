import { FileText } from "lucide-react";
import type { RetrievalChunk } from "../demo-types";

export function CitationList({ citations }: { citations: RetrievalChunk[] }) {
  return <div className="citation-list">{citations.map((item) => <article key={item.id}><FileText /><div><strong>{item.source}</strong><small>第 {item.page} 页 · {item.relevance}% 相关</small><p>{item.content}</p></div></article>)}</div>;
}
