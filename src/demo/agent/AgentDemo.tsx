import { useEffect, useRef, useState } from "react";
import { Bot, RotateCcw, Send, Sparkles, Square } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { ConversationFixture, DemoScenario } from "../demo-types";
import { CitationList } from "./CitationList";
import { ExecutionTrace } from "./ExecutionTrace";
import { streamChunks } from "./conversation-simulator";
import { ProductLaunchButton } from "../../product-bridge/ProductLaunchButton";

type Message = { role: "user" | "assistant"; text: string; fixture?: ConversationFixture; stopped?: boolean };

export function AgentDemo({ scenario, onStart, onComplete, onReset }: { scenario: DemoScenario; onStart?: () => void; onComplete: () => void; onReset: () => void }) {
  const { t } = useTranslation("demo");
  const capabilities = t("agent.capabilities", {returnObjects:true}) as string[];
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
    <aside className="agent-profile demo-panel"><div className="agent-avatar"><Bot /></div><h2>{t("agent.name")}</h2><p>{t("agent.profile")}</p><div className="agent-capabilities">{capabilities.map(item=><span key={item}>{item}</span>)}</div><dl><div><dt>{t("agent.knowledge")}</dt><dd>{t("agent.knowledgeValue")}</dd></div><div><dt>{t("agent.workflow")}</dt><dd>{t("agent.workflowValue")}</dd></div></dl></aside>
    <section className="chat-panel demo-panel">
      <header><div><Sparkles /><span><strong>{t("agent.name")}</strong><small>{t("agent.connected")}</small></span></div><button className="icon-button" title={t("agent.reset")} onClick={reset}><RotateCcw /></button></header>
      <div className="conversation" aria-live="polite">
        {!messages.length && !error && <div className="welcome-message"><Bot /><h2>{t("agent.welcome")}</h2><p>{t("agent.welcomeText")}</p></div>}
        {messages.map((message, index) => <article className={`message ${message.role}`} key={`${message.role}-${index}`}><strong>{t(message.role === "user" ? "agent.you" : "agent.assistant")}</strong><p>{message.text || t("agent.generating")}</p>{message.stopped && <small>{t("agent.stopped")}</small>}{message.role === "assistant" && message.text && !message.stopped && !streaming && message.fixture && <CitationList citations={message.fixture.citations} />}</article>)}
        {error && <div className="demo-error" role="alert">{t("errors.agent")}<button onClick={() => pending.current && execute(pending.current)}>{t("errors.retryAnswer")}</button></div>}
      </div>
      <div className="suggestions">{scenario.conversations.map((item) => <button key={item.question} disabled={streaming} onClick={() => send(item.question)}>{item.question}</button>)}</div>
      <div className="composer"><input aria-label={t("agent.ask")} value={input} disabled={streaming} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => event.key === "Enter" && send()} />{streaming ? <button className="button" aria-label={t("agent.stop")} onClick={cancel}><Square /></button> : <button className="button" aria-label={t("agent.send")} onClick={() => send()}><Send /></button>}</div>
      {complete && <div className="agent-complete"><strong>{t("agent.complete")}</strong><div><button className="button button-secondary" onClick={() => setShowTrace((value) => !value)}>{t("agent.trace")}</button><button className="button button-secondary" onClick={reset}>{t("agent.again")}</button><ProductLaunchButton /></div></div>}{showTrace && <ExecutionTrace />}
    </section>
  </div>;
}
