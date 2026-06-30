import "dotenv/config";
import express from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createProductBridge } from "./product-bridge";

const port = Number(process.env.PORT ?? 4173);
const rootDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);
const distributionDirectory = path.join(rootDirectory, "dist");

export function createApp(staticDirectory = distributionDirectory) {
  const app = express();

  app.use(express.json());
  app.use("/api/product", createProductBridge());
  app.use(express.static(staticDirectory));
  app.get("*", (request, response, next) => {
    const acceptsHtml = request.accepts("html");
    const isApiRoute =
      request.path === "/api" || request.path.startsWith("/api/");
    const hasFileExtension = path.extname(request.path) !== "";

    if (!acceptsHtml || isApiRoute || hasFileExtension) {
      next();
      return;
    }

    response.sendFile(path.join(staticDirectory, "index.html"));
  });

  return app;
}

const isMainModule =
  process.argv[1] !== undefined &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMainModule) {
  createApp().listen(port, () => {
    console.log(`Agent Flow website listening on http://127.0.0.1:${port}`);
  });
}
