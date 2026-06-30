import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { ProductLaunchButton } from "../src/product-bridge/ProductLaunchButton";

afterEach(() => vi.restoreAllMocks());

it("keeps the local demo usable when the real product is unavailable", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("{}", { status: 503 })));
  render(<ProductLaunchButton />);
  fireEvent.click(screen.getByRole("button", { name: "进入真实产品" }));
  expect(await screen.findByRole("status")).toHaveTextContent("独立演示仍可继续");
});

it("recovers from a network error without leaving the button disabled", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
  render(<ProductLaunchButton />);
  fireEvent.click(screen.getByRole("button", { name: "进入真实产品" }));
  expect(await screen.findByRole("status")).toHaveTextContent("暂不可用");
  expect(screen.getByRole("button", { name: "进入真实产品" })).toBeEnabled();
});
