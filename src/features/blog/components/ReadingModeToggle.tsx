"use client";

import { Moon, Sun } from "lucide-react";
import { T } from "@/components/T";

/** Like the language switch, the state lives in <html> and CSS does the rest. */
export function ReadingModeToggle() {
  function toggle() {
    const { dataset } = document.documentElement;
    dataset.reading = dataset.reading === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("reading", dataset.reading);
    } catch {
      // Storage can be blocked; the switch still works for this visit.
    }
  }

  return (
    <button type="button" onClick={toggle} className="btn btn-glass px-3">
      <span className="in-data-[reading=dark]:hidden">
        <Moon aria-hidden className="size-5" />
        <span className="sr-only">
          <T es="Leer en modo oscuro" en="Read in dark mode" />
        </span>
      </span>
      <span className="hidden in-data-[reading=dark]:block">
        <Sun aria-hidden className="size-5" />
        <span className="sr-only">
          <T es="Leer en modo claro" en="Read in light mode" />
        </span>
      </span>
    </button>
  );
}
