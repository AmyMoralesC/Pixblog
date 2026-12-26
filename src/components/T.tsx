import type { Localized } from "@/features/blog/types/post.types";

/** Renders both languages. globals.css hides the one that is not active on <html lang>. */
export function T({ es, en }: Localized) {
  return (
    <>
      <span lang="es">{es}</span>
      <span lang="en">{en}</span>
    </>
  );
}

const SHORT: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
const FULL: Intl.DateTimeFormatOptions = { dateStyle: "long" };

/** `full` spells out the month and adds the year. */
export function PostDate({ iso, full }: { iso: string; full?: boolean }) {
  const format = (locale: string) =>
    new Intl.DateTimeFormat(locale, { ...(full ? FULL : SHORT), timeZone: "UTC" }).format(new Date(iso));

  return (
    <time dateTime={iso}>
      <T es={format("es-MX")} en={format("en-US")} />
    </time>
  );
}
