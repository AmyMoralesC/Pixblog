import type { Post } from "@/features/blog/types/post.types";

/** Destination of every link whose page is not part of the demo yet. */
export const UNDER_CONSTRUCTION = "/en-construccion";
export const POSTS = "/posts";
export const POPULAR = "/populares";
export const NEWSLETTER = "/#newsletter";

export const postHref = (post: Post) => (post.readable ? `/posts/${post.slug}` : UNDER_CONSTRUCTION);
