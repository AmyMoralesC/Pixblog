import { UNDER_CONSTRUCTION } from "@/lib/routes";
import { T } from "./T";

export function NewsletterForm() {
  return (
    <section id="newsletter" className="glass scroll-mt-32 rounded-xl p-5">
      <h2 className="font-display text-2xl font-bold italic leading-tight">
        <T es="Tu dosis semanal de juegos" en="Your weekly dose of games" />
      </h2>
      <p className="mt-2 text-sm text-mist">
        <T
          es="Un correo cada viernes con lo mejor de la semana. Te das de baja cuando quieras."
          en="One email every Friday with the best of the week. Unsubscribe any time."
        />
      </p>
      {/* The input has no name on purpose: nothing is stored, so the address never leaves the page. */}
      <form action={UNDER_CONSTRUCTION} className="mt-4 space-y-3">
        <div className="relative">
          <input id="email" type="email" required autoComplete="email" placeholder=" " className="field peer h-11 px-3" />
          <label htmlFor="email" className="field-label left-3">
            <T es="Tu correo" en="Your email" />
          </label>
        </div>
        <button type="submit" className="btn btn-primary w-full">
          <T es="Suscribirse" en="Subscribe" />
        </button>
      </form>
    </section>
  );
}
