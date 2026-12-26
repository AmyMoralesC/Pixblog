import Link from "next/link";
import type { Localized } from "@/features/blog/types/post.types";
import { NEWSLETTER, POSTS, UNDER_CONSTRUCTION } from "@/lib/routes";
import { HeaderSearch } from "./HeaderSearch";
import { LangToggle } from "./LangToggle";
import { T } from "./T";

const menu: (Localized & { href?: string })[] = [
  { es: "Noticias", en: "News", href: POSTS },
  { es: "Reseñas", en: "Reviews" },
  { es: "Tecnología", en: "Tech" },
];

export function SiteHeader() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
        <div className="shell flex min-h-16 flex-wrap items-center gap-x-3 gap-y-1 py-2">
          <Link href="/" className="font-display text-xl font-bold italic">
            Pixblog - Demo
          </Link>
          <nav className="max-md:order-last max-md:basis-full md:mx-auto">
            <ul className="slashed justify-center text-sm font-medium sm:text-base">
              {menu.map(({ href, ...item }) => (
                <li key={item.es}>
                  <Link href={href ?? UNDER_CONSTRUCTION} className="inline-block px-2 py-2 hover:text-ember">
                    <T {...item} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="contents max-md:[&>button]:ml-auto">
            <HeaderSearch />
          </div>
          <Link href={NEWSLETTER} className="btn btn-primary">
            <T es="Suscribirse" en="Subscribe" />
          </Link>
        </div>
      </header>
      <div className="relative z-30">
        <div className="shell absolute inset-x-0 top-4 flex">
          <LangToggle />
        </div>
      </div>
    </>
  );
}
