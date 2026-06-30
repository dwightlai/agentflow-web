import { useEffect, useRef, useState } from "react";
import { Check, FileText, RotateCcw, Search } from "lucide-react";
import type { DemoScenario, RetrievalChunk } from "../demo-types";
import { parseSteps, wait } from "./knowledge-simulator";

type Props = { scenario: DemoScenario; onStart: () => void; onComplete: () => void; onFail: () => void; onNext: () => void };
type ErrorKind = "selection" | "parse" | "retrieval" | null;

export function KnowledgeDemo({ scenario, onStart, onComplete, onFail, onNext }: Props) {
  const [selected, setSelected] = useState(scenario.documents.map((item) => item.id));
  const [step, setStep] = useState(-1);
  const [parsedChunks, setParsedChunks] = useState<RetrievalChunk[]>([]);
  const [question, setQuestion] = useState(scenario.questions[0]);
  const [results, setResults] = useState<RetrievalChunk[]>([]);
  const [error, setError] = useState<ErrorKind>(null);
  const [running, setRunning] = useState<"parse" | "retrieval" | null>(null);
  const failedOnce = useRef({ parse: false, retrieval: false });
  const runId = useRef(0);
  useEffect(() => () => { runId.current += 1; }, []);

  async function parse() {
    if (running) return;
    const id = ++runId.current;
    onStart(); setRunning("parse");
    setError(null); setParsedChunks([]); setResults([]);
    if (!selected.length) { setError("selection"); setRunning(null); onFail(); return; }
    if (scenario.failures?.parse && !failedOnce.current.parse) {
      failedOnce.current.parse = true; await wait();
      if (runId.current !== id) return;
      setError("parse"); setRunning(null); onFail(); return;
    }
    for (let index = 0; index < parseSteps.length; index += 1) {
      if (runId.current !== id) return;
      setStep(index); await wait();
    }
    if (runId.current !== id) return;
    setParsedChunks(scenario.chunks.filter((chunk) => selected.includes(chunk.documentId)));
    setRunning(null);
  }

  async function retrieve() {
    if (running) return;
    const id = ++runId.current;
    onStart(); setRunning("retrieval");
    setError(null);
    if (scenario.failures?.retrieval && !failedOnce.current.retrieval) {
      failedOnce.current.retrieval = true; await wait();
      if (runId.current !== id) return;
      setError("retrieval"); setRunning(null); onFail(); return;
    }
    await wait();
    if (runId.current !== id) return;
    setResults(parsedChunks); setRunning(null); onComplete();
  }

  function reset() { runId.current += 1; setRunning(null); setStep(-1); setParsedChunks([]); setResults([]); setError(null); }

  return <div className="demo-workspace knowledge-workspace">
    <aside className="demo-panel document-panel" aria-label="文档选择">
      <div className="panel-heading"><div><span>01</span><h2>选择文档</h2></div><FileText /></div>
      <p>勾选要加入临时知识库的企业制度。</p>
      <div className="document-list">{scenario.documents.map((document) => <label key={document.id} className="document-row"><input type="checkbox" disabled={!!running} checked={selected.includes(document.id)} onChange={() => setSelected((items) => items.includes(document.id) ? items.filter((id) => id !== document.id) : [...items, document.id])} /><span><strong>{document.name}</strong><small>{document.type} · {document.pages} 页 · {document.size}</small></span></label>)}</div>
      <button className="button" type="button" disabled={!!running} onClick={parse}>开始解析</button>
      {error === "selection" && <div className="demo-error" role="alert">请至少选择一份文档。<button type="button" onClick={parse}>重试解析</button></div>}
      {error === "parse" && <div className="demo-error" role="alert">解析失败，请重试。<button type="button" onClick={parse}>重试解析</button></div>}
    </aside>
    <section className="demo-panel process-panel">
      <div className="panel-heading"><div><span>02</span><h2>解析与切片</h2></div><button className="icon-button" type="button" title="重置知识库步骤" onClick={reset}><RotateCcw /></button></div>
      <ol className="parse-steps">{parseSteps.map((label, index) => <li key={label} className={step >= index ? "is-complete" : ""}><span>{step >= index ? <Check /> : index + 1}</span><div><strong>{label}</strong><small>{step === index && !parsedChunks.length ? "处理中..." : step >= index ? "完成" : "等待"}</small></div></li>)}</ol>
      {!!parsedChunks.length && <div className="chunk-preview"><strong>已生成 {parsedChunks.length} 个知识切片</strong><p>{parsedChunks[0].content}</p><small>{parsedChunks[0].source} · 第 {parsedChunks[0].page} 页</small></div>}
    </section>
    <section className="demo-panel retrieval-panel">
      <div className="panel-heading"><div><span>03</span><h2>提问与检索</h2></div><Search /></div>
      <label className="field-label" htmlFor="demo-question">示例问题</label>
      <select aria-label="选择示例问题" disabled={!!running} value={question} onChange={(event) => setQuestion(event.target.value)}>{scenario.questions.map((item) => <option key={item}>{item}</option>)}</select>
      <textarea id="demo-question" disabled={!!running} value={question} onChange={(event) => setQuestion(event.target.value)} />
      <button className="button" type="button" disabled={!parsedChunks.length || !!running} onClick={retrieve}>检索答案</button>
      {error === "retrieval" && <div className="demo-error" role="alert">检索失败，请重试。<button type="button" onClick={retrieve}>重试检索</button></div>}
      {!!results.length && <div className="retrieval-results" data-testid="retrieval-results" aria-live="polite">{results.map((chunk, index) => <article key={chunk.id}><div><strong>#{index + 1} {chunk.source}</strong><span>{chunk.relevance}% 相关</span></div><p>{chunk.content}</p><small>第 {chunk.page} 页</small></article>)}<button className="button" type="button" onClick={onNext}>进入工作流演示</button></div>}
    </section>
  </div>;
}
