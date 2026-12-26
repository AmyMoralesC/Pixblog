import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { Notice } from "./Notice";

afterEach(() => vi.useRealTimers());

const toggle = (newState: string) => Object.assign(new Event("toggle"), { newState });

it("closes by itself after two seconds, counting again each time it opens", () => {
  vi.useFakeTimers();
  render(<Notice id="n" title={{ es: "Aviso", en: "Notice" }} text={{ es: "Hola", en: "Hi" }} />);
  const notice = screen.getByRole("alert", { hidden: true });
  // jsdom has no popover support.
  notice.hidePopover = vi.fn();

  fireEvent(notice, toggle("open"));
  vi.advanceTimersByTime(1500);
  fireEvent(notice, toggle("closed"));
  fireEvent(notice, toggle("open"));
  vi.advanceTimersByTime(1999);
  expect(notice.hidePopover).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  expect(notice.hidePopover).toHaveBeenCalledOnce();
});
