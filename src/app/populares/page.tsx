import type { Metadata } from "next";
import { PostListing } from "@/features/blog/components/PostListing";
import { posts } from "@/features/blog/data/posts";
import { fetchDevtoArticles } from "@/features/blog/services/devtoApi";

// SSR: reactions and comments move all the time, so this page is built again on every visit.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Notas populares",
  description: "Las notas más leídas de Pixblog y lo que más se comenta esta semana en la comunidad.",
};

export default async function PopularPage() {
  return (
    <PostListing
      title={{ es: "Notas populares", en: "Popular stories" }}
      freshness={{ es: "Se genera de nuevo en cada visita.", en: "It is generated again on every visit." }}
      posts={posts.toSorted((a, b) => b.reads - a.reads)}
      communityTitle={{ es: "Tendencia en DEV.to", en: "Trending on DEV.to" }}
      community={await fetchDevtoArticles("&top=7")}
    />
  );
}
