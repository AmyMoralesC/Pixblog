import { X } from "lucide-react";
import { T } from "./T";

/** Point any button at it with `popoverTarget={DEMO_NOTICE}`; the browser handles opening and closing. */
export const DEMO_NOTICE = "demo-notice";

export function DemoNotice() {
  return (
    <div
      id={DEMO_NOTICE}
      popover="auto"
      role="alert"
      className="inset-auto right-4 bottom-4 left-4 rounded-lg border-l-4 border-crimson bg-plum p-4 text-white shadow-2xl sm:left-auto sm:w-96"
    >
      <div className="flex items-start gap-3">
        <p className="flex-1">
          <strong className="block font-display text-lg">
            <T es="Función no disponible" en="Feature not available" />
          </strong>
          <T
            es="Esta parte todavía no está implementada en la demo."
            en="This part has not been implemented in the demo yet."
          />
        </p>
        <button type="button" popoverTarget={DEMO_NOTICE} popoverTargetAction="hide" className="-m-1 p-1">
          <X aria-hidden className="size-5" />
          <span className="sr-only">
            <T es="Cerrar aviso" en="Close notice" />
          </span>
        </button>
      </div>
    </div>
  );
}
