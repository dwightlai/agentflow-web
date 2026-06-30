import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import type { Server } from "node:http";
import { afterEach, beforeEach, expect, it } from "vitest";
import { createApp } from "../server/index";

let directory: string;
let server: Server;
let baseUrl: string;

beforeEach(async () => {
  directory = await mkdtemp(path.join(tmpdir(), "aiflow-server-"));
  await writeFile(
    path.join(directory, "index.html"),
    "<!doctype html><title>Agent Flow test</title>",
    "utf8"
  );

  server = createApp(directory).listen(0);
  await new Promise<void>((resolve) => server.once("listening", resolve));

  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Expected the test server to use a TCP port");
  }
  baseUrl = `http://127.0.0.1:${address.port}`;
});

afterEach(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  await rm(directory, { recursive: true, force: true });
});

it("serves the SPA shell for HTML navigation requests", async () => {
  const response = await fetch(`${baseUrl}/capabilities`, {
    headers: { accept: "text/html" }
  });

  expect(response.status).toBe(200);
  expect(await response.text()).toContain("Agent Flow test");
});

it("returns 404 for unknown API routes", async () => {
  const response = await fetch(`${baseUrl}/api/unknown`, {
    headers: { accept: "text/html" }
  });

  expect(response.status).toBe(404);
});

it("returns 404 for unknown static assets", async () => {
  const response = await fetch(`${baseUrl}/missing.js`, {
    headers: { accept: "text/html" }
  });

  expect(response.status).toBe(404);
});
