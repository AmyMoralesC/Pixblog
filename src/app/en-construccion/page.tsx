import type { Metadata } from "next";
import { NoticePage } from "@/components/NoticePage";
import { T } from "@/components/T";

export const metadata: Metadata = {
  title: "En construcción",
  robots: { index: false },
};

export default function UnderConstructionPage() {
  return (
    <NoticePage
      title={{ es: "Esta zona sigue en construcción", en: "This area is still being built" }}
      text={{
        es: "Todavía no hay nada que explorar por aquí. Vuelve al inicio y sigue con las notas del día.",
        en: "There is nothing to explore here yet. Head back home and carry on with today's stories.",
      }}
    >
      <p className="shell py-5 text-sm text-ink/65">
        <T
          es="Pixblog es una demo de portafolio, así que esta página no está planeada para completarse."
          en="Pixblog is a portfolio demo, so this page is not planned to be completed."
        />
      </p>
    </NoticePage>
  );
}
