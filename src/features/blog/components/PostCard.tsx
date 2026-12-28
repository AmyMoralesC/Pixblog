import Image from "next/image";
import Link from "next/link";
import { PostDate, T } from "@/components/T";
import { postHref } from "@/lib/routes";
import type { Post } from "../types/post.types";

interface PostCardProps {
  post: Post;
  /** For a card visible on load, whose image is likely the largest paint. */
  preload?: boolean;
}

export function PostCard({ post, preload }: PostCardProps) {
  return (
    <article className="glass flex flex-col overflow-hidden rounded-xl">
      <div className="hud relative aspect-video">
        <Image
          src={post.image}
          alt=""
          fill
          preload={preload}
          sizes="(min-width: 1280px) 260px, (min-width: 640px) 45vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-semibold leading-snug">
          <T {...post.title} />
        </h3>
        <p className="slashed mt-2 text-xs text-orchid">
          <span>{post.author}</span>
          <PostDate iso={post.date} />
        </p>
        <p className="mt-3 mb-5 text-sm text-mist">
          <T {...post.summary} />
        </p>
        <Link href={postHref(post)} className="btn btn-glass mt-auto">
          <T es="Leer nota" en="Read story" />
          <span className="sr-only">
            : <T {...post.title} />
          </span>
        </Link>
      </div>
    </article>
  );
}
