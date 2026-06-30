import { useEffect, useRef, useState } from "react";
import { Bot, RotateCcw, Send, Sparkles, Square } from "lucide-react";
import type { ConversationFixture, DemoScenario } from "../demo-types";
import { CitationList } from "./CitationList";
import { ExecutionTrace } from "./ExecutionTrace";
import { streamChunks } from "./conversation-simulator";
import { ProductLaunchButton } from "../../product-bridge/ProductLaunchButton";

type Message = { role: "user" | "assistant"; text: string; fixture?: ConversationFixture; stopped?: boolean };

export function AgentDemo({ scenario, onStart, onComplete, onReset }: { scenario: DemoScenario; onStart?: () => void; onComplete: () => void; onReset: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState(scenario.conversations[0].question);
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState(false);
  const [showTrace, setShowTrace] = useState(false);
  const pending = useRef<ConversationFixture>();
  const failedOnce = useRef(false);
  const cancelRef = useRef<() => void>();
  useEffect(() => () => cancelRef.current?.(), []);

  function execute(fixture: ConversationFixture) {
    onStart?.();
    pending.current = fixture; setError(false);
    if (scenario.failures?.agent && !failedOnce.current) {
      failedOnce.current = true; setError(true); setStreaming(false); return;
    }
    setMessages((items) => [...items, { role: "assistant", text: "", fixture }]);
    setStreaming(true);
    cancelRef.current = streamChunks(
      fixture.answer,
      (chunk) => setMessages((items) => items.map((item, index) => index === items.length - 1 ? { ...item, text: item.text + chunk } : item)),
      () => { setStreaming(false); pending.current = undefined; onComplete(); }
    );
  }

  function send(question = input) {
    if (!question.trim() || streaming) return;
    const fixture = scenario.conversations.find((item) => item.question === question) ?? scenario.conversations[0];
    setMessages((items) => [...items, { role: "user", text: question }]);
    setInput("");
    execute(fixture);
  }

  function cancel() {
    cancelRef.current?.(); setStreaming(false);
    setMessages((items) => items.map((item, index) => index === items.length - 1 ? { ...item, stopped: true } : item));
  }

  function reset() {
    cancelRef.current?.(); setMessages([]); setStreaming(false); setError(false); setShowTrace(false);
    setInput(scenario.conversations[0].question); pending.current = undefined; onReset();
  }

  const complete = messages.some((message) => message.role === "assistant" && message.text && !message.stopped) && !streaming;
  return <div className="agent-layout">
    <aside className="agent-profile demo-panel"><div className="agent-avatar"><Bot /></div><h2>企业制度助手</h2><p>基于已构建的制度知识库和问答工作流，为员工提供可追溯的政策解答。</p><div className="agent-capabilities"><span>制度问答</span><span>来源引用</span><span>多轮追问</span></div><dl><div><dt>知识库</dt><dd>企业制度库</dd></div><div><dt>工作流</dt><dd>制度问答工作流</dd></div></dl></aside>
    <section className="chat-panel demo-panel">
      <header><div><Sparkles /><span><strong>企业制度助手</strong><small>已连接 · 回答均带来源</small></span></div><button className="icon-button" title="重置对话" onClick={reset}><RotateCcw /></button></header>
      <div className="conversation" aria-live="polite">
        {!messages.length && !error && <div className="welcome-message"><Bot /><h2>你好，我可以解答企业制度问题</h2><p>试试下面的示例，体验知识检索、引用与运行轨迹。</p></div>}
        {messages.map((message, index) => <article className={`message ${message.role}`} key={`${message.role}-${index}`}><strong>{message.role === "user" ? "你" : "制度助手"}</strong><p>{message.text || "正在生成回答..."}</p>{message.stopped && <small>生成已停止</small>}{message.role === "assistant" && message.text && !message.stopped && !streaming && message.fixture && <CitationList citations={message.fixture.citations} />}</article>)}
        {error && <div className="demo-error" role="alert">智能体运行失败，请重试。<button onClick={() => pending.current && execute(pending.current)}>重试回答</button></div>}
      </div>
      <div className="suggestions">{scenario.conversations.map((item) => <button key={item.question} disabled={streaming} onClick={() => send(item.question)}>{item.question}</button>)}</div>
      <div className="composer"><input aria-label="向智能体提问" value={input} disabled={streaming} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === "Enter" && send()} />{streaming ? <button className="button" aria-label="停止生成" onClick={cancel}><Square /></button> : <button className="button" aria-label="发送示例问题" onClick={() => send()}><Send /></button>}</div>
      {complete && <div className="agent-complete"><strong>演示完成</strong><div><button className="button button-secondary" onClick={() => setShowTrace((value) => !value)}>查看运行轨迹</button><button className="button button-secondary" onClick={reset}>重新体验</button><ProductLaunchButton /></div></div>}{showTrace && <ExecutionTrace />}
    </section>
  </div>;
}
