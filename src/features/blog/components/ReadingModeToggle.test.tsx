import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";
import { ReadingModeToggle } from "./ReadingModeToggle";

it("switches the reading mode and remembers it", async () => {
  render(<ReadingModeToggle />);
  const button = screen.getByRole("button");

  await userEvent.click(button);
  expect(document.documentElement).toHaveAttribute("data-reading", "dark");
  expect(localStorage.getItem("reading")).toBe("dark");

  await userEvent.click(button);
  expect(document.documentElement).toHaveAttribute("data-reading", "light");
  expect(localStorage.getItem("reading")).toBe("light");
});
