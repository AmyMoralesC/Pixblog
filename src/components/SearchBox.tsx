"use client";

import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { useId, useState } from "react";
import { posts } from "@/features/blog/data/posts";
import { searchPosts } from "@/features/blog/services/blogApi";
import { postHref } from "@/lib/routes";
import { T } from "./T";

interface SearchBoxProps {
  autoFocus?: boolean;
  /** Where the results open; the footer has no room below it. */
  resultsAbove?: boolean;
  onPick?: () => void;
}

export function SearchBox({ autoFocus, resultsAbove, onPick }: SearchBoxProps) {
  const id = useId();
  const [query, setQuery] = useState("");
  const results = searchPosts(posts, query).slice(0, 5);

  return (
    <form
      role="search"
      className="relative w-full"
      onSubmit={(event) => event.preventDefault()}
      onKeyDown={(event) => event.key === "Escape" && setQuery("")}
    >
      <Search aria-hidden className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-mist" />
      <input
        id={id}
        type="search"
        autoComplete="off"
        autoFocus={autoFocus}
        placeholder=" "
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="field peer h-10 pl-9"
      />
      <label htmlFor={id} className="field-label left-9">
        <T es="Buscar notas" en="Search stories" />
      </label>

      {query.trim() && (
        <div
          className={`absolute right-0 z-50 w-full min-w-72 rounded-lg border border-white/15 bg-plum p-2 shadow-2xl shadow-black/60 ${resultsAbove ? "bottom-full mb-2" : "top-full mt-2"}`}
        >
          <p role="status" className={results.length ? "sr-only" : "p-2 text-sm text-mist"}>
            {results.length ? (
              <T es={`${results.length} resultados`} en={`${results.length} results`} />
            ) : (
              <T es="Sin resultados. Prueba con otra palabra." en="No results. Try another word." />
            )}
          </p>
          <ul>
            {results.map((post) => (
              <li key={post.slug}>
                <Link
                  href={postHref(post)}
                  onClick={() => {
                    setQuery("");
                    onPick?.();
                  }}
                  className="flex items-center gap-3 rounded-md p-2 text-sm leading-snug hover:bg-white/10"
                >
                  <Image src={post.image} alt="" width={64} height={36} className="shrink-0 rounded" />
                  <span>
                    <T {...post.title} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </form>
  );
}
