import { Heart, MessageSquare } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SectionHeading } from "@/components/SectionHeading";
import { T } from "@/components/T";
import type { DevtoArticle } from "../services/devtoApi";
import type { Localized, Post } from "../types/post.types";
import { PostCard } from "./PostCard";

interface PostListingProps {
  title: Localized;
  /** How often the page renews itself; shown next to the time it was generated. */
  freshness: Localized;
  posts: Post[];
  communityTitle: Localized;
  community: DevtoArticle[] | null;
}

export function PostListing({ title, freshness, posts, communityTitle, community }: PostListingProps) {
  const now = new Date().toISOString();

  return (
    <main className="shell pt-20 pb-16">
      <h1 className="slash-title font-display text-4xl font-bold italic">
        <T {...title} />
      </h1>
      <p className="mt-5 mb-8 text-sm text-mist">
        <T es="Página generada a las" en="Page generated at" />{" "}
        <time dateTime={now}>{now.slice(11, 19)} UTC</time>. <T {...freshness} />
      </p>

      <div className="home-grid">
        <div className="grid content-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {posts.map((post, index) => (
            <PostCard key={post.slug} post={post} preload={index === 0} />
          ))}
        </div>

        <aside className="space-y-8">
          <section className="glass rounded-xl p-5">
            <SectionHeading title={communityTitle} />
            {community?.length ? (
              <ul className="space-y-4 text-sm">
                {community.map((article) => (
                  <li key={article.id}>
                    {/* en-US, not en: the language switch hides lang="en" while in Spanish. */}
                    <a href={article.url} lang="en-US" className="font-semibold wrap-anywhere hover:text-ember">
                      {article.title}
                    </a>
                    <p className="mt-1 flex gap-4 text-xs text-orchid">
                      <span className="inline-flex items-center gap-1">
                        <Heart aria-hidden className="size-3.5" />
                        {article.public_reactions_count}
                        <span className="sr-only">
                          <T es="reacciones" en="reactions" />
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MessageSquare aria-hidden className="size-3.5" />
                        {article.comments_count}
                        <span className="sr-only">
                          <T es="comentarios" en="comments" />
                        </span>
                      </span>
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-mist">
                <T
                  es="No pudimos cargar las notas de DEV.to. Recarga la página en un minuto."
                  en="We couldn't load the DEV.to stories. Reload the page in a minute."
                />
              </p>
            )}
          </section>
          <AdSlot className="min-h-72" />
        </aside>
      </div>
    </main>
  );
}
