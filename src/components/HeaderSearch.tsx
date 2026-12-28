"use client";

import { Search, X } from "lucide-react";
import { useState } from "react";
import { SearchBox } from "./SearchBox";
import { T } from "./T";

/** Search icon that unfolds the field inside the header itself. */
export function HeaderSearch() {
  const [open, setOpen] = useState(false);
  const Icon = open ? X : Search;

  return (
    <>
      {open && (
        <div id="header-search" className="search-unfold max-md:order-last max-md:basis-full md:w-64">
          <SearchBox autoFocus onPick={() => setOpen(false)} />
        </div>
      )}
      <button
        type="button"
        aria-expanded={open}
        aria-controls="header-search"
        onClick={() => setOpen(!open)}
        className="grid size-10 place-items-center rounded-md hover:bg-white/10"
      >
        <Icon aria-hidden className="size-5" />
        <span className="sr-only">
          {open ? <T es="Cerrar búsqueda" en="Close search" /> : <T es="Buscar" en="Search" />}
        </span>
      </button>
    </>
  );
}
