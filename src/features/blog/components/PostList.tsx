import Image from "next/image";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { PostDate, T } from "@/components/T";
import { postHref } from "@/lib/routes";
import type { Localized, Post } from "../types/post.types";

interface PostListProps {
  title: Localized;
  more: Localized;
  moreHref: string;
  posts: Post[];
  /** Drops the summary, date and comments to keep the card short. */
  titlesOnly?: boolean;
}

export function PostList({ title, more, moreHref, posts, titlesOnly }: PostListProps) {
  return (
    <section className="glass flex flex-col rounded-xl p-5">
      <SectionHeading title={title} more={more} moreHref={moreHref} />
      <ul className="flex flex-1 flex-col justify-between gap-2">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={postHref(post)} className="-mx-2 flex items-center gap-3 rounded-lg p-2 hover:bg-bone/10">
              <Image
                src={post.image}
                alt=""
                width={80}
                height={80}
                className="size-20 shrink-0 rounded-md object-cover"
              />
              <span className="min-w-0 text-sm">
                <span className="block font-semibold leading-snug">
                  <T {...post.title} />
                </span>
                {!titlesOnly && (
                  <>
                    <span className="mt-1 block leading-snug text-mist">
                      <T {...post.summary} />
                    </span>
                    <span className="slashed mt-1.5 text-xs text-orchid">
                      <PostDate iso={post.date} />
                      <span className="inline-flex items-center gap-1">
                        <MessageSquare aria-hidden className="size-3.5" />
                        {post.comments}
                        <span className="sr-only">
                          <T es="comentarios" en="comments" />
                        </span>
                      </span>
                    </span>
                  </>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
