import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import Home from "../app/page";

test("renders hello world", () => {
  render(<Home />);
  expect(screen.getByText("Hello world")).toBeDefined();
});
