import { access } from "node:fs/promises";
import { resolve } from "node:path";

describe("product media assets", () => {
  for (const filename of [
    "dashboard.png",
    "workflow-designer.png",
    "knowledge.png",
    "chat-conversation.png"
  ]) {
    it(`ships ${filename}`, async () => {
      await expect(
        access(resolve("public", "media", filename))
      ).resolves.toBeUndefined();
    });
  }

  for (const filename of [
    "login.png", "dashboard.png", "models.png", "knowledge.png", "workflows.png",
    "workflow-designer.png", "workflow-runs.png", "bots.png", "system-users.png", "asset-grants.png"
  ]) {
    it(`ships documentation media ${filename}`, async () => {
      await expect(access(resolve("public", "media", "docs", filename))).resolves.toBeUndefined();
    });
  }
});
