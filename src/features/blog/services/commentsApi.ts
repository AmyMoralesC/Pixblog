import type { ApiComment } from "../types/article.types";

/** JSONPlaceholder keeps five comments per post, so each post id works as a page of five. */
export async function fetchComments(postId: number): Promise<ApiComment[]> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
  if (!response.ok) throw new Error(`Comments request failed with status ${response.status}`);
  return response.json();
}
