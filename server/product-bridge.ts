import { Router } from "express";

export type ProductBridgeConfig = {
  productUrl: string;
  username?: string;
  password?: string;
  loginMode: "confirm" | "ticket";
};

export function readProductBridgeConfig(): ProductBridgeConfig {
  return {
    productUrl: process.env.AIFLOW_PRODUCT_URL ?? "http://127.0.0.1:5173",
    username: process.env.AIFLOW_DEMO_USERNAME,
    password: process.env.AIFLOW_DEMO_PASSWORD,
    loginMode: process.env.AIFLOW_LOGIN_MODE === "ticket" ? "ticket" : "confirm"
  };
}

export function createProductBridge(config = readProductBridgeConfig(), fetcher: typeof fetch = fetch) {
  const router = Router();
  router.get("/health", async (_request, response) => {
    try {
      const result = await fetcher(config.productUrl, { method: "HEAD", signal: AbortSignal.timeout(2500) });
      response.json({ available: result.ok, mode: result.ok ? config.loginMode : "unavailable" });
    } catch {
      response.json({ available: false, mode: "unavailable" });
    }
  });
  router.post("/launch", async (_request, response) => {
    try {
      const result = await fetcher(config.productUrl, { method: "HEAD", signal: AbortSignal.timeout(2500) });
      if (!result.ok) {
        response.status(503).json({ available: false, mode: "unavailable" });
        return;
      }
      response.json({ available: true, mode: "confirm", url: config.productUrl, username: config.username ?? "" });
    } catch {
      response.status(503).json({ available: false, mode: "unavailable" });
    }
  });
  return router;
}
