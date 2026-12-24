import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { T } from "@/components/T";
import { UNDER_CONSTRUCTION } from "@/lib/routes";
import { writers } from "../data/writers";

export function Writers() {
  return (
    <section>
      <SectionHeading title={{ es: "Quienes escriben", en: "Meet the writers" }} />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {writers.map((writer) => (
          <li key={writer.name} className="glass flex flex-col overflow-hidden rounded-xl text-center">
            <div className="relative aspect-video">
              <Image
                src={writer.image}
                alt=""
                fill
                sizes="(min-width: 1280px) 260px, (min-width: 640px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="font-display text-lg font-semibold">{writer.name}</h3>
              <p className="text-sm text-orchid">
                <T {...writer.beat} />
              </p>
              <blockquote className="mt-3 mb-5 text-sm text-mist">
                <T es={`“${writer.quote.es}”`} en={`“${writer.quote.en}”`} />
              </blockquote>
              <Link href={UNDER_CONSTRUCTION} className="btn btn-glass mt-auto">
                <T es="Ver sus notas" en="See their stories" />
                <span className="sr-only">: {writer.name}</span>
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
