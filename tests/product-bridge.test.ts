import express from "express";
import type { Server } from "node:http";
import { afterEach, expect, it, vi } from "vitest";
import { createProductBridge } from "../server/product-bridge";

let server: Server | undefined;

afterEach(async () => {
  if (server) await new Promise<void>((resolve) => server?.close(() => resolve()));
  server = undefined;
});

async function start(fetcher: typeof fetch) {
  const app = express();
  app.use("/api/product", createProductBridge({
    productUrl: "http://product.local",
    username: "demo",
    password: "secret-value",
    loginMode: "confirm"
  }, fetcher));
  server = app.listen(0);
  await new Promise<void>((resolve) => server?.once("listening", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("TCP server required");
  return `http://127.0.0.1:${address.port}`;
}

it("reports unavailable when the product cannot be reached", async () => {
  const base = await start(vi.fn().mockRejectedValue(new Error("offline")));
  const result = await fetch(`${base}/api/product/health`).then((response) => response.json());
  expect(result).toEqual({ available: false, mode: "unavailable" });
});

it("returns a confirm launch without exposing the password", async () => {
  const base = await start(vi.fn().mockResolvedValue(new Response(null, { status: 200 })));
  const response = await fetch(`${base}/api/product/launch`, { method: "POST" });
  const text = await response.text();
  expect(JSON.parse(text)).toEqual({
    available: true,
    mode: "confirm",
    url: "http://product.local",
    username: "demo"
  });
  expect(text).not.toContain("secret-value");
});
