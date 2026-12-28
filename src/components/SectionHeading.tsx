import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Localized } from "@/features/blog/types/post.types";
import { UNDER_CONSTRUCTION } from "@/lib/routes";
import { T } from "./T";

interface SectionHeadingProps {
  title: Localized;
  /** Adds the arrow link to the full list. */
  more?: Localized;
  moreHref?: string;
}

export function SectionHeading({ title, more, moreHref = UNDER_CONSTRUCTION }: SectionHeadingProps) {
  return (
    <div className="mb-5 flex items-start justify-between gap-4">
      <h2 className="slash-title font-display text-2xl font-bold italic">
        <T {...title} />
      </h2>
      {more && (
        <Link
          href={moreHref}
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
