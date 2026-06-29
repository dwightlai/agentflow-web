import { expect, test } from "@playwright/test";

test("loads tests only from the e2e directory", () => {
  expect(test.info().file).toContain("e2e");
});
