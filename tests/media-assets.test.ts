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
});
