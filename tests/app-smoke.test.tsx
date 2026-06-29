import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "../src/app/App";

it("renders the AIFlow product name", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByRole("link", { name: "AIFlow" })).toBeInTheDocument();
});
