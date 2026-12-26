import type { Localized } from "./post.types";

export interface Remark {
  user: string;
  text: Localized;
  likes: number;
}

/** Front matter of src/content/posts/<slug>.md */
export interface ArticleMeta {
  tags: Localized[];
  /** Caption of /images/posts/<slug>-detalle.webp */
  figure: Localized;
  related: string[];
  sponsors: string[];
  /** First JSONPlaceholder post whose comments are shown */
  commentsPostId: number;
  pinned: Remark & { reply: Remark };
}

export interface Article extends ArticleMeta {
  /** HTML of the three reading sections */
  sections: Localized[];
  readingMinutes: number;
  narrationSeconds: number;
}

/** Shape returned by https://jsonplaceholder.typicode.com/comments */
export interface ApiComment {
  id: number;
  email: string;
  body: string;
}
