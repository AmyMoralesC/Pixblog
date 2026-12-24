import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Localized } from "@/features/blog/types/post.types";
import { UNDER_CONSTRUCTION } from "@/lib/routes";
import { T } from "./T";

/** Section title; `more` adds the arrow link to the full list. */
export function SectionHeading({ title, more }: { title: Localized; more?: Localized }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-4">
      <h2 className="slash-title font-display text-2xl font-bold italic">
        <T {...title} />
      </h2>
      {more && (
        <Link
          href={UNDER_CONSTRUCTION}
          className="-m-2 rounded-md p-2 text-ember transition-transform hover:translate-x-1"
        >
          <ArrowRight aria-hidden className="size-6" />
          <span className="sr-only">
            <T {...more} />
          </span>
        </Link>
      )}
    </div>
  );
}
