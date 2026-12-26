import { AdSlot } from "@/components/AdSlot";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SectionHeading } from "@/components/SectionHeading";
import { SocialLinks } from "@/components/SocialLinks";
import { Sponsors } from "@/components/Sponsors";
import { T } from "@/components/T";
import { FeaturedPost } from "@/features/blog/components/FeaturedPost";
import { HeroCarousel } from "@/features/blog/components/HeroCarousel";
import { PostCard } from "@/features/blog/components/PostCard";
import { PostList } from "@/features/blog/components/PostList";
import { Writers } from "@/features/blog/components/Writers";
import { posts } from "@/features/blog/data/posts";
import { buildHomeFeed } from "@/features/blog/services/blogApi";
import { POPULAR, POSTS } from "@/lib/routes";

export default function HomePage() {
  const { hero, mostRead, popular, recent } = buildHomeFeed(posts);

  return (
    <main>
      <h1 className="sr-only">
        <T es="Pixblog: noticias de videojuegos y tecnología" en="Pixblog: gaming and tech news" />
      </h1>
      <HeroCarousel posts={hero} />

      <div className="shell relative space-y-10 pb-16">
        <div className="home-grid">
          {mostRead && <FeaturedPost post={mostRead} />}
          <PostList
            title={{ es: "Notas populares", en: "Popular stories" }}
            more={{ es: "Ver todas las notas populares", en: "See all popular stories" }}
            moreHref={POPULAR}
            posts={popular}
          />
        </div>

        <div className="home-grid">
          <div className="min-w-0 space-y-10">
            <section>
              <SectionHeading
                title={{ es: "Notas recientes", en: "Latest stories" }}
                more={{ es: "Ver todas las notas recientes", en: "See all latest stories" }}
                moreHref={POSTS}
              />
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {recent.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            </section>
            <AdSlot className="min-h-28" />
            <Writers />
            <Sponsors />
          </div>

          <div className="flex flex-col gap-8">
            <AdSlot className="min-h-72 lg:min-h-96" />
            <section className="glass rounded-xl p-5">
              <SectionHeading title={{ es: "Síguenos", en: "Follow us" }} />
              <SocialLinks />
            </section>
            <NewsletterForm />
            <AdSlot className="min-h-60 flex-1" />
          </div>
        </div>
      </div>
    </main>
  );
}
