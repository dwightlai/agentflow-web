import { FileText } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { RetrievalChunk } from "../demo-types";

export function CitationList({ citations }: { citations: RetrievalChunk[] }) {
  const { t } = useTranslation("demo");
  return <div className="citation-list">{citations.map((item) => <article key={item.id}><FileText /><div><strong>{item.source}</strong><small>{t("agent.citation", {page:item.page,relevance:item.relevance})}</small><p>{item.content}</p></div></article>)}</div>;
}
