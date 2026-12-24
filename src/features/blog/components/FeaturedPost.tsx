import Image from "next/image";
import Link from "next/link";
import { Eye } from "lucide-react";
import { T } from "@/components/T";
import { UNDER_CONSTRUCTION } from "@/lib/routes";
import type { Post } from "../types/post.types";

export function FeaturedPost({ post }: { post: Post }) {
  return (
    <article className="relative isolate flex min-h-96 flex-col overflow-hidden rounded-xl border border-white/15 bg-ink p-5 sm:p-8">
      <Image
        src={post.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 68vw, 100vw"
        className="-z-20 object-cover object-[72%_50%] max-md:h-64! max-md:[mask-image:linear-gradient(#000_55%,transparent)]"
      />
      <div className="absolute inset-0 -z-10 from-ink via-ink/70 to-transparent to-65% md:bg-gradient-to-r" />

      <p className="flex items-center gap-2 self-end rounded-md bg-ink/75 px-3 py-1.5 text-sm font-medium">
        <Eye aria-hidden className="size-4 text-ember" />
        <span>
          <T
            es={`${post.reads.toLocaleString("es-MX")} lecturas`}
            en={`${post.reads.toLocaleString("en-US")} reads`}
          />
        </span>
      </p>

      <div className="md:max-w-[46%] max-md:mt-44">
        <p className="font-medium text-ember">
          <T es="La más leída del momento" en="Most read right now" />
        </p>
        <h2 className="slash-title mt-1 font-display text-3xl font-bold italic leading-tight text-balance">
          <T {...post.title} />
        </h2>
        <p className="mt-6 text-bone/90">
          <T {...post.summary} />
        </p>
        <Link href={UNDER_CONSTRUCTION} className="btn btn-primary mt-6">
          <T es="Leer nota completa" en="Read the full story" />
        </Link>
      </div>

      <p className="mt-auto self-end pt-4 text-sm font-medium [text-shadow:0_1px_8px_#000]">{post.author}</p>
    </article>
  );
}
