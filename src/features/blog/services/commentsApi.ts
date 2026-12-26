import { replies } from "../data/replies";
import type { ApiComment, Remark } from "../types/article.types";

/** JSONPlaceholder keeps five comments per post, so each post id works as a page of five. */
export async function fetchComments(postId: number): Promise<ApiComment[]> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/comments?postId=${postId}`);
  if (!response.ok) throw new Error(`Comments request failed with status ${response.status}`);
  return response.json();
}

/**
 * Zero to three replies, always the same ones for a comment. Every four comments use up
 * six replies, so none repeats within a page of five.
 */
export function fakeReplies(commentId: number): Remark[] {
  const count = commentId % 4;
  const start = Math.floor(commentId / 4) * 6 + (count * (count - 1)) / 2;
  return Array.from({ length: count }, (_, i) => replies[(start + i) % replies.length]!);
}
