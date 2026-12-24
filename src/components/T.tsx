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

const formatDate = (iso: string, locale: string) =>
  new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", timeZone: "UTC" }).format(
    new Date(iso),
  );

export function PostDate({ iso }: { iso: string }) {
  return (
    <time dateTime={iso}>
      <T es={formatDate(iso, "es-MX")} en={formatDate(iso, "en-US")} />
    </time>
  );
}
