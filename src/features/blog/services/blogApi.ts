import type { Post } from "../types/post.types";

const HERO_COUNT = 3;
const RECENT_COUNT = 4;
const POPULAR_COUNT = 3;

/** Splits the posts into the home sections without repeating any of them. */
export function buildHomeFeed(posts: Post[]) {
  const [mostRead, ...rest] = posts.toSorted((a, b) => b.reads - a.reads);
  const popular = rest.toSorted((a, b) => b.comments - a.comments).slice(0, POPULAR_COUNT);
  const byDate = rest
    .filter((post) => !popular.includes(post))
    .sort((a, b) => b.date.localeCompare(a.date));

  return {
    mostRead,
    popular,
    hero: byDate.slice(0, HERO_COUNT),
    recent: byDate.slice(HERO_COUNT, HERO_COUNT + RECENT_COUNT),
  };
}

const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** Matches title, summary or author in either language, ignoring accents. */
export function searchPosts(posts: Post[], query: string): Post[] {
  const term = normalize(query.trim());
  if (!term) return [];
  return posts.filter((post) =>
    normalize(
      [post.title.es, post.title.en, post.summary.es, post.summary.en, post.author].join(" "),
    ).includes(term),
  );
}
