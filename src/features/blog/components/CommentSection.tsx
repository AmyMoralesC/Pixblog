"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { CornerDownRight, Heart, Pin, Reply, UserRound } from "lucide-react";
import { useState, type ReactNode } from "react";
import { DEMO_NOTICE } from "@/components/DemoNotice";
import { T } from "@/components/T";
import { fetchComments } from "../services/commentsApi";
import type { ArticleMeta } from "../types/article.types";

interface CommentProps {
  user: string;
  likes: number;
  replies: number;
  pinned?: boolean;
  children: ReactNode;
}

function Comment({ user, likes, replies, pinned, children }: CommentProps) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="flex gap-3">
      <div className="relative h-fit shrink-0">
        <span className="grid size-11 place-items-center rounded-full bg-orchid/15 text-orchid">
          <UserRound aria-hidden className="size-6" />
        </span>
        {pinned && (
          <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-crimson text-white">
            <Pin aria-hidden className="size-3" />
          </span>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="flex flex-wrap items-baseline gap-x-2 font-semibold wrap-anywhere">
          {user}
          {pinned && (
            <span className="text-sm font-normal text-ember">
              <T es="Fijado por el autor" en="Pinned by the author" />
            </span>
          )}
        </h3>
        <div className="mt-1 leading-relaxed">{children}</div>
      </div>
      <div className="flex shrink-0 items-start text-xs text-mist">
        <button
          type="button"
          aria-pressed={liked}
          onClick={() => setLiked(!liked)}
          className="flex min-w-10 flex-col items-center gap-1 rounded p-1.5 hover:bg-bone/10"
        >
          <Heart aria-hidden className={`size-5 ${liked ? "fill-crimson text-crimson" : ""}`} />
          <span className="sr-only">
            <T es="Me gusta" en="Like" />
          </span>
          {likes + Number(liked)}
        </button>
        <button
          type="button"
          popoverTarget={DEMO_NOTICE}
          className="flex min-w-10 flex-col items-center gap-1 rounded p-1.5 hover:bg-bone/10"
        >
          <Reply aria-hidden className="size-5" />
          <span className="sr-only">
            <T es="Responder" en="Reply" />
          </span>
          {replies}
        </button>
      </div>
    </article>
  );
}

type CommentSectionProps = Pick<ArticleMeta, "pinned" | "commentsPostId">;

export function CommentSection({ pinned, commentsPostId }: CommentSectionProps) {
  const { data, isPending, isError, isFetching, hasNextPage, refetch, fetchNextPage } = useInfiniteQuery({
    queryKey: ["comments", commentsPostId],
    queryFn: ({ pageParam }) => fetchComments(pageParam),
    initialPageParam: commentsPostId,
    getNextPageParam: (lastPage, _pages, lastParam) => (lastPage.length ? lastParam + 1 : undefined),
  });
  const { reply } = pinned;

  return (
    <section id="comentarios" className="comments mt-14 scroll-mt-64 md:scroll-mt-52 border-t border-bone/20 pt-10 pb-24">
      <h2 className="slash-title font-display text-3xl font-bold italic">
        <T es="Comparte lo que piensas" en="Share what you think" />
      </h2>
      <p className="mt-5 text-mist">
        <T es="¿Qué te pareció esta nota? Deja tu comentario." en="What did you think of this story? Leave a comment." />
      </p>

      <div className="relative mt-5">
        <label htmlFor="comment" className="sr-only">
          <T es="Tu comentario" en="Your comment" />
        </label>
        <textarea id="comment" disabled className="h-32 w-full resize-none rounded-xl border border-bone/20 bg-bone/5" />
        <div className="absolute inset-0 grid place-items-center pb-1.5">
          <button type="button" popoverTarget={DEMO_NOTICE} className="btn btn-primary">
            <T es="Iniciar sesión con Google" en="Sign in with Google" />
          </button>
        </div>
      </div>

      <div className="mt-10 space-y-8">
        <div>
          <Comment user={pinned.user} likes={pinned.likes} replies={1} pinned>
            <T {...pinned.text} />
          </Comment>
          <div className="mt-5 flex gap-3 pl-4 sm:pl-8">
            <CornerDownRight aria-hidden className="mt-2 size-6 shrink-0 text-mist" />
            <div className="flex-1">
              <Comment user={reply.user} likes={reply.likes} replies={0}>
                <T {...reply.text} />
              </Comment>
            </div>
          </div>
        </div>

        {data?.pages.flat().map(({ id, email, body }) => (
          // The API has no likes or replies, so the id stands in for them and keeps them stable.
          <Comment key={id} user={email.split("@")[0]!} likes={(id * 37) % 90} replies={id % 4}>
            <p lang="la">{body}</p>
          </Comment>
        ))}

        <div role="status">
          {isPending && (
            <div className="space-y-8">
              <span className="sr-only">
                <T es="Cargando comentarios" en="Loading comments" />
              </span>
              {[0, 1, 2].map((row) => (
                <div key={row} aria-hidden className="flex animate-pulse gap-3">
                  <div className="size-11 rounded-full bg-bone/10" />
                  <div className="flex-1 space-y-2 pt-1">
                    <div className="h-4 w-32 rounded bg-bone/10" />
                    <div className="h-4 rounded bg-bone/10" />
                  </div>
                </div>
              ))}
            </div>
          )}
          {isError && (
            <p>
              <T es="No pudimos cargar más comentarios." en="We couldn't load more comments." />
            </p>
          )}
        </div>

        {(isError || hasNextPage) && (
          <button
            type="button"
            disabled={isFetching}
            onClick={() => (data ? fetchNextPage() : refetch())}
            className="btn btn-glass w-full disabled:opacity-60"
          >
            {isError ? (
              <T es="Intentar de nuevo" en="Try again" />
            ) : isFetching ? (
              <T es="Cargando…" en="Loading…" />
            ) : (
              <T es="Cargar más comentarios" en="Load more comments" />
            )}
          </button>
        )}
      </div>
    </section>
  );
}
