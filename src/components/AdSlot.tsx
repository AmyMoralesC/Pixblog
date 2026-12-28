import { T } from "./T";

/** Ad blockers hide `.ad-slot`, so the outer element keeps its space and the layout never moves. */
export function AdSlot({ className = "" }: { className?: string }) {
  return (
    <aside className={`grid ${className}`}>
      <div className="ad-slot hud grid place-items-center rounded-xl p-6 text-center">
        <p className="font-display text-lg font-semibold text-mist">
          <T es="Espacio para anuncio" en="Ad space" />
        </p>
      </div>
    </aside>
  );
}
