import { ExternalLink, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { requestProductLaunch } from "./product-bridge";

export function ProductLaunchButton({ className = "button" }: { className?: string }) {
  const { t } = useTranslation("demo");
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
      {status === "loading" ? t("bridge.loading") : t("bridge.open")}
    </button>
    {status === "unavailable" && <small role="status">{t("bridge.unavailable")}</small>}
  </span>;
}
