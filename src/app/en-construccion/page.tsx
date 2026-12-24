import type { Metadata } from "next";
import Link from "next/link";
import { T } from "@/components/T";

export const metadata: Metadata = {
  title: "En construcción",
  robots: { index: false },
};

export default function UnderConstructionPage() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-bone text-ink">
      <div className="shell relative flex flex-1 flex-col items-start justify-center py-28">
        <h1 className="max-w-[14ch] font-display text-5xl font-bold italic leading-none text-balance sm:text-7xl">
          <T es="Esta zona sigue en construcción" en="This area is still being built" />
        </h1>
        <p className="mt-6 max-w-[46ch] text-lg">
          <T
            es="Todavía no hay nada que explorar por aquí. Vuelve al inicio y sigue con las notas del día."
            en="There is nothing to explore here yet. Head back home and carry on with today's stories."
          />
        </p>
        <Link href="/" className="btn btn-primary mt-8">
          <T es="Volver al inicio" en="Back to home" />
        </Link>
      </div>
      <div aria-hidden className="hazard-tape" />
      <p className="shell py-5 text-sm text-ink/65">
        <T
          es="Pixblog es una demo de portafolio, así que esta página no está planeada para completarse."
          en="Pixblog is a portfolio demo, so this page is not planned to be completed."
        />
      </p>
    </main>
  );
}
