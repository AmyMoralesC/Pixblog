"use client";

import { T } from "./T";

export function LangToggle() {
  function toggle() {
    const root = document.documentElement;
    root.lang = root.lang === "en" ? "es" : "en";
    try {
      localStorage.setItem("lang", root.lang);
    } catch {
      // Storage can be blocked; the switch still works for this visit.
    }
  }

  return (
    <button type="button" onClick={toggle} className="flex rounded-md border border-white/15 bg-plum p-1 text-sm font-semibold">
      <span className="sr-only">
        <T es="Cambiar a inglés" en="Switch to Spanish" />
      </span>
      <span aria-hidden data-lang-option="es">Esp</span>
      <span aria-hidden data-lang-option="en">Eng</span>
    </button>
  );
}
