import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { DEMO_NOTICE } from "@/components/Notice";
import { SectionHeading } from "@/components/SectionHeading";
import { sponsors } from "@/components/Sponsors";
import { T } from "@/components/T";
import { POSTS, UNDER_CONSTRUCTION } from "@/lib/routes";
import { posts } from "../data/posts";
import type { Article } from "../types/article.types";
import type { Writer } from "../types/post.types";
import { PostList } from "./PostList";

export function ArticleAside({ article, writer }: { article: Article; writer: Writer }) {
  return (
    <aside className="aside flex flex-col gap-8 max-lg:mt-12">
      <section className="glass overflow-hidden rounded-xl">
        <Image src={writer.image} alt="" width={640} height={360} className="aspect-video w-full object-cover" />
        <div className="p-5">
          <p className="text-sm text-ember">
            <T es="Conoce al autor" en="Meet the author" />
          </p>
          <h2 className="font-display text-xl font-bold">{writer.name}</h2>
          <p className="text-sm text-orchid">
            <T {...writer.beat} />
          </p>
          <p className="mt-3 text-sm leading-relaxed">
            <T {...writer.bio} />
          </p>
        </div>
      </section>

      <section className="glass rounded-xl p-5">
        <div className="flex items-start justify-between">
          <SectionHeading title={{ es: "Etiquetas", en: "Tags" }} />
          <button
            type="button"
            popoverTarget={DEMO_NOTICE}
            className="mt-1 grid size-6 place-items-center rounded-full border border-bone/25 hover:border-crimson hover:bg-crimson hover:text-white"
          >
            <Plus aria-hidden className="size-3.5" />
            <span className="sr-only">
              <T es="Sugerir una etiqueta" en="Suggest a tag" />
            </span>
          </button>
        </div>
        <ul className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <li key={tag.es}>
              <Link
                href={UNDER_CONSTRUCTION}
                className="block rounded-md bg-orchid/12 px-3 py-1.5 text-sm font-medium text-orchid hover:bg-crimson hover:text-white"
              >
                <T {...tag} />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <PostList
        title={{ es: "Notas parecidas", en: "Similar stories" }}
        more={{ es: "Ver más notas parecidas", en: "See more similar stories" }}
        moreHref={POSTS}
        titlesOnly
        posts={posts.filter((post) => article.related.includes(post.slug))}
      />

      <AdSlot className="min-h-80 flex-1" />

      <section className="glass rounded-xl p-5">
        <SectionHeading title={{ es: "Patrocinan esta nota", en: "Sponsors of this story" }} />
        <ul className="grid grid-cols-2 gap-3">
          {sponsors
            .filter(({ name }) => article.sponsors.includes(name))
            .map(({ name, icon: Icon, what }) => (
              <li key={name}>
                <Link
                  href={UNDER_CONSTRUCTION}
                  className="flex h-full flex-col items-center rounded-lg bg-bone/5 px-2 py-4 text-center hover:bg-bone/10"
                >
                  <Icon aria-hidden className="size-8 text-orchid" />
                  <span className="mt-2 font-display font-semibold">{name}</span>
                  <span className="text-xs text-mist">
                    <T {...what} />
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </aside>
  );
}
