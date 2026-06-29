import "dotenv/config";
import express from "express";
import { fileURLToPath } from "node:url";
import path from "node:path";

const app = express();
const port = Number(process.env.PORT ?? 4173);
const rootDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  ".."
);
const distributionDirectory = path.join(rootDirectory, "dist");

app.use(express.json());
app.use(express.static(distributionDirectory));
app.get("*", (_request, response) => {
  response.sendFile(path.join(distributionDirectory, "index.html"));
});

app.listen(port, () => {
  console.log(`AIFlow website listening on http://127.0.0.1:${port}`);
});
