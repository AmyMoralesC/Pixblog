import Link from "next/link";
import { Activity, CloudLightning, Hexagon, Orbit, Swords } from "lucide-react";
import { UNDER_CONSTRUCTION } from "@/lib/routes";
import { SectionHeading } from "./SectionHeading";
import { T } from "./T";

export const sponsors = [
  { name: "Vexelia", icon: Hexagon, what: { es: "Monitores", en: "Monitors" } },
  { name: "NubeCero", icon: CloudLightning, what: { es: "Juego en la nube", en: "Cloud gaming" } },
  { name: "Ferrante", icon: Swords, what: { es: "Periféricos", en: "Peripherals" } },
  { name: "Pulso", icon: Activity, what: { es: "Audio", en: "Audio" } },
  { name: "Perihelio", icon: Orbit, what: { es: "Sillas y escritorios", en: "Chairs and desks" } },
];

export function Sponsors() {
  return (
    <section>
      <SectionHeading title={{ es: "Patrocinadores", en: "Sponsors" }} />
      <ul className="glass grid grid-cols-2 overflow-hidden rounded-xl sm:grid-cols-5 sm:divide-x sm:divide-white/10">
        {sponsors.map(({ name, icon: Icon, what }) => (
          <li key={name} className="max-sm:last:col-span-2">
            <Link href={UNDER_CONSTRUCTION} className="flex h-full flex-col items-center px-3 py-6 text-center hover:bg-white/5">
              <span className="grid size-16 place-items-center rounded-full border border-orchid/40 bg-orchid/15 text-orchid">
                <Icon aria-hidden className="size-7" />
              </span>
              <span className="mt-3 font-display text-lg font-semibold">{name}</span>
              <span className="text-sm text-mist">
                <T {...what} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
