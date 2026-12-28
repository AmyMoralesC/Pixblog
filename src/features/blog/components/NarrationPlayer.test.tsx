import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { NarrationPlayer } from "./NarrationPlayer";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const click = (name: RegExp) => fireEvent.click(screen.getByRole("button", { name }));
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));

it("plays, changes speed, skips, seeks and stops at the end", () => {
  render(<NarrationPlayer author="Kai" duration={60} />);

  click(/Reproducir/);
  wait(4000);
  expect(screen.getByText("0:04 / 1:00")).toBeInTheDocument();

  click(/Velocidad/); // 1.25x
  wait(4000);
  expect(screen.getByText("0:09 / 1:00")).toBeInTheDocument();

  click(/Adelantar/);
  expect(screen.getByText("0:19 / 1:00")).toBeInTheDocument();
  click(/Atrasar/);
  click(/Atrasar/);
  expect(screen.getByText("0:00 / 1:00")).toBeInTheDocument();

  fireEvent.change(screen.getByRole("slider"), { target: { value: "59" } });
  wait(5000);
  expect(screen.getByText("1:00 / 1:00")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /Reproducir/ })).toBeInTheDocument();
});

it("sticks to the screen once played and lets go when closed", () => {
  render(<NarrationPlayer author="Kai" duration={60} />);
  const player = screen.getByRole("region");
  expect(player).not.toHaveClass("sticky");

  click(/Reproducir/);
  expect(player).toHaveClass("sticky");

  click(/Cerrar/);
  expect(player).not.toHaveClass("sticky");
  wait(3000);
  expect(screen.getByText("0:00 / 1:00")).toBeInTheDocument();
});
