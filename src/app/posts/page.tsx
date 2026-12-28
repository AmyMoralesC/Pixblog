import type { Metadata } from "next";
import { PostListing } from "@/features/blog/components/PostListing";
import { posts } from "@/features/blog/data/posts";
import { fetchDevtoArticles } from "@/features/blog/services/devtoApi";

// ISR: new stories can wait a minute, so everyone shares one static page renewed at most every 60 s.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Todas las notas",
  description: "Todas las notas de Pixblog sobre videojuegos y tecnología, de la más reciente a la más antigua.",
};

export default async function PostsPage() {
  return (
    <PostListing
      title={{ es: "Todas las notas", en: "All stories" }}
      freshness={{ es: "Se renueva como máximo cada minuto.", en: "It renews at most once a minute." }}
      posts={posts.toSorted((a, b) => b.date.localeCompare(a.date))}
      communityTitle={{ es: "Comunidad DEV.to", en: "DEV.to community" }}
      community={await fetchDevtoArticles()}
    />
  );
}
