import { T } from "./T";

export function AdSlot({ className = "" }: { className?: string }) {
  return (
    <aside className={`ad-slot hud grid place-items-center rounded-xl p-6 text-center ${className}`}>
      <p className="font-display text-lg font-semibold text-mist">
        <T es="Espacio para anuncio" en="Ad space" />
      </p>
    </aside>
  );
}
