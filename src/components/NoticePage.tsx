import type { ReactNode } from "react";
import Link from "next/link";
import type { Localized } from "@/features/blog/types/post.types";
import { T } from "./T";

interface NoticePageProps {
  title: Localized;
  text: Localized;
  children?: ReactNode;
}

/** Light full page message, shared by the under-construction page and the 404. */
export function NoticePage({ title, text, children }: NoticePageProps) {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-bone text-ink">
      <div className="shell relative flex flex-1 flex-col items-start justify-center py-28">
        <h1 className="max-w-[14ch] font-display text-5xl font-bold italic leading-none text-balance sm:text-7xl">
          <T {...title} />
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg">
          <T {...text} />
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          <T es="Volver al inicio" en="Back to home" />
        </Link>
      </div>
      <div aria-hidden className="hazard-tape" />
      {children}
    </main>
  );
}
