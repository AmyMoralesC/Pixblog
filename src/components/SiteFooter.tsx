import Link from "next/link";
import type { Localized } from "@/features/blog/types/post.types";
import { POSTS, UNDER_CONSTRUCTION } from "@/lib/routes";
import { LogoMark } from "./Logo";
import { SearchBox } from "./SearchBox";
import { SocialLinks } from "./SocialLinks";
import { T } from "./T";

const columns: (Localized & { href?: string })[][] = [
  [
    { es: "Noticias", en: "News", href: POSTS },
    { es: "Reseñas", en: "Reviews" },
    { es: "Tecnología", en: "Tech" },
  ],
  [
    { es: "Quiénes somos", en: "About us" },
    { es: "Contacto", en: "Contact" },
    { es: "Privacidad", en: "Privacy" },
  ],
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-ink/80">
      <div className="shell flex flex-col gap-10 py-10 md:flex-row md:items-center">
        <div className="md:mr-auto">
          <Link href="/" className="flex items-center gap-3 font-display text-3xl font-bold italic">
            <LogoMark className="size-14" />
            Pixblog
          </Link>
          <p className="mt-3 text-sm text-mist">
            <T es="© 2026 Pixblog. Proyecto de demostración." en="© 2026 Pixblog. Demo project." />
          </p>
        </div>
        <nav className="flex gap-12">
          {columns.map((links, index) => (
            <ul key={index}>
              {links.map(({ href, ...link }) => (
                <li key={link.es}>
                  <Link href={href ?? UNDER_CONSTRUCTION} className="inline-block py-1.5 text-mist hover:text-white">
                    <T {...link} />
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </nav>
        <div className="space-y-4 md:w-72">
          <SearchBox resultsAbove />
          <SocialLinks compact />
        </div>
      </div>
    </footer>
  );
}
