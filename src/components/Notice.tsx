"use client";

import { X } from "lucide-react";
import { useRef } from "react";
import type { Localized } from "@/features/blog/types/post.types";
import { T } from "./T";

const VISIBLE_MS = 2000;

interface NoticeProps {
  id: string;
  title: Localized;
  text: Localized;
}

/** Point any button at it with `popoverTarget={id}`; it closes by itself. */
export function Notice({ id, title, text }: NoticeProps) {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  return (
    <div
      id={id}
      popover="auto"
      role="alert"
      onToggle={({ currentTarget, newState }) => {
        clearTimeout(timer.current);
        if (newState === "open") timer.current = setTimeout(() => currentTarget.hidePopover(), VISIBLE_MS);
      }}
      className="inset-auto right-4 bottom-4 left-4 rounded-lg border-l-4 border-crimson bg-plum p-4 text-white shadow-2xl sm:left-auto sm:w-96"
    >
      <div className="flex items-start gap-3">
        <p className="flex-1">
          <strong className="block font-display text-lg">
            <T {...title} />
          </strong>
          <T {...text} />
        </p>
        <button type="button" popoverTarget={id} popoverTargetAction="hide" className="-m-1 p-1">
          <X aria-hidden className="size-5" />
          <span className="sr-only">
            <T es="Cerrar aviso" en="Close notice" />
          </span>
        </button>
      </div>
    </div>
  );
}
