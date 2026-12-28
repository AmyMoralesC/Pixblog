"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState } from "react";
import { SocialLinks } from "@/components/SocialLinks";
import { T } from "@/components/T";

export function ShareButton() {
  const [copied, setCopied] = useState(false);
  const CopyIcon = copied ? Check : Link2;

  return (
    <>
      <button type="button" popoverTarget="share" className="btn btn-primary flex-1 gap-2">
        <Share2 aria-hidden className="size-4" />
        <T es="Compartir" en="Share" />
      </button>
      <div
        id="share"
        popover="auto"
        role="dialog"
        aria-labelledby="share-title"
        className="glass m-auto rounded-xl p-6 text-bone shadow-2xl backdrop:bg-black/50"
      >
        <h2 id="share-title" className="slash-title font-display text-2xl font-bold italic">
          <T es="Comparte esta nota" en="Share this story" />
        </h2>
        <div className="mt-6">
          <SocialLinks compact />
        </div>
        <button
          type="button"
          className="btn btn-glass mt-5 w-full gap-2"
          onClick={async () => {
            await navigator.clipboard.writeText(location.href.split("#")[0]!);
            setCopied(true);
          }}
        >
          <CopyIcon aria-hidden className="size-4" />
          <span role="status">
            {copied ? <T es="Enlace copiado" en="Link copied" /> : <T es="Copiar enlace" en="Copy link" />}
          </span>
        </button>
      </div>
    </>
  );
}
