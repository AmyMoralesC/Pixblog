import { LogoMark } from "./Logo";
import { T } from "./T";

/** Ad blockers hide `.ad-slot`, so the panel and the logo stay outside it: the space never looks empty. */
export function AdSlot({ className = "" }: { className?: string }) {
  return (
    <aside
      className={`striped-panel hud flex flex-col items-center justify-center gap-2 rounded-xl p-4 text-center ${className}`}
    >
      <LogoMark className="size-9 opacity-60" />
      <p className="ad-slot font-display text-lg font-semibold text-mist">
        <T es="Espacio para anuncio" en="Ad space" />
      </p>
    </aside>
  );
}
