import Image from "next/image";
import { ArrowDown, ArrowUp } from "lucide-react";
import { QueryProvider } from "@/app/providers/QueryProvider";
import { AdSlot } from "@/components/AdSlot";
import { DemoNotice } from "@/components/DemoNotice";
import { PostDate, T } from "@/components/T";
import { writers } from "../data/writers";
import type { Article } from "../types/article.types";
import type { Localized, Post } from "../types/post.types";
import { ArticleAside } from "./ArticleAside";
import { CommentSection } from "./CommentSection";
import { NarrationPlayer } from "./NarrationPlayer";
import { ShareButton } from "./ShareButton";

function Reading({ section }: { section?: Localized }) {
  if (!section) return null;
  return (
    <>
      <div lang="es" className="prose" dangerouslySetInnerHTML={{ __html: section.es }} />
      <div lang="en" className="prose" dangerouslySetInnerHTML={{ __html: section.en }} />
    </>
  );
}

export function PostDetail({ post, article }: { post: Post; article: Article }) {
  const writer = writers.find(({ name }) => name === post.author)!;
  const [first, second, third] = article.sections;

  return (
    <main id="inicio" className="paper relative scroll-mt-28">
      <div className="relative h-[42vh] min-h-72 md:h-[62vh]">
        <Image src={post.image} alt="" fill preload sizes="100vw" className="object-cover object-[70%_40%]" />
      </div>

      <div className="shell article-grid pt-10">
        <header>
          <h1 className="slash-title font-display text-3xl font-bold italic leading-tight text-balance sm:text-4xl">
            <T {...post.title} />
          </h1>
          <div className="mt-6 flex items-center gap-3 text-sm font-medium">
            <Image src={writer.image} alt="" width={96} height={54} className="size-11 rounded-full object-cover" />
            <p className="slashed">
              <span>{post.author}</span>
              <PostDate iso={post.date} />
              <span>
                <T es={`${article.readingMinutes} min de lectura`} en={`${article.readingMinutes} min read`} />
              </span>
            </p>
          </div>
        </header>

        <div className="actions flex gap-3 max-lg:mt-6">
          <a href="#comentarios" className="btn btn-glass px-3">
            <ArrowDown aria-hidden className="size-5" />
            <span className="sr-only">
              <T es="Ir a los comentarios" en="Go to comments" />
            </span>
          </a>
          <ShareButton />
        </div>

        <NarrationPlayer author={post.author} duration={article.narrationSeconds} />

        <article className="article min-w-0 space-y-10 border-t border-bone/20 pt-8">
          <Reading section={first} />
          <AdSlot className="min-h-28" />
          <Reading section={second} />
          <figure>
            <Image
              src={`/images/posts/${post.slug}-detalle.webp`}
              alt=""
              width={1920}
              height={1080}
              sizes="(min-width: 1024px) 736px, 100vw"
              className="rounded-xl"
            />
            <figcaption className="mt-3 text-sm text-mist">
              <T {...article.figure} />
            </figcaption>
          </figure>
          <Reading section={third} />
        </article>

        <ArticleAside article={article} writer={writer} />

        <QueryProvider>
          <CommentSection pinned={article.pinned} commentsPostId={article.commentsPostId} />
        </QueryProvider>
      </div>

      <div className="shell absolute inset-x-0 bottom-0 flex justify-end">
        <a
          href="#inicio"
          className="flex items-center gap-2 rounded-t-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white hover:bg-crimson"
        >
          <ArrowUp aria-hidden className="size-4" />
          <T es="Volver arriba" en="Back to top" />
        </a>
      </div>
      <DemoNotice />
    </main>
  );
}
