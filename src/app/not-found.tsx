import type { Metadata } from "next";
import { NoticePage } from "@/components/NoticePage";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <NoticePage
      title={{ es: "No encontramos esta página", en: "We couldn't find this page" }}
      text={{
        es: "Puede que el enlace esté mal escrito o que la nota ya no exista. En el inicio están todas las notas recientes.",
        en: "The link may be mistyped or the story may be gone. You'll find all the latest stories on the home page.",
      }}
    />
  );
}
