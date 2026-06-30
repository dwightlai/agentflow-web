import { ExternalLink, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { requestProductLaunch } from "./product-bridge";

export function ProductLaunchButton({ className = "button" }: { className?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "unavailable">("idle");
  async function launch() {
    setStatus("loading");
    const result = await requestProductLaunch();
    if (!result.available || !result.url) {
      setStatus("unavailable");
      return;
    }
    window.open(result.url, "_blank", "noopener,noreferrer");
    setStatus("idle");
  }
  return <span className="product-launch">
    <button className={className} type="button" onClick={launch} disabled={status === "loading"}>
      {status === "loading" ? <LoaderCircle className="spin" aria-hidden="true" /> : <ExternalLink aria-hidden="true" />}
      {status === "loading" ? "正在检查" : "进入真实产品"}
    </button>
    {status === "unavailable" && <small role="status">真实产品暂不可用，独立演示仍可继续。</small>}
  </span>;
}
