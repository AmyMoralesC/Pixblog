import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Article, ArticleMeta } from "../types/article.types";

const WORDS_READ_PER_MINUTE = 200;
const WORDS_SPOKEN_PER_SECOND = 2.5;

/** A `---` line ends a reading section. The HTML is safe: the only author is this repository. */
const toSections = (markdown: string) =>
  markdown.split(/\n---\r?\n/).map((section) => marked.parse(section, { async: false }));

export async function getArticle(slug: string): Promise<Article> {
  const file = path.join(process.cwd(), "src/content/posts", `${slug}.md`);
  const { data, content } = matter(await readFile(file, "utf8"));
  const [spanish = "", english = ""] = content.split("<!-- en -->");
  const en = toSections(english);
  const words = spanish.split(/\s+/).length;

  return {
    ...(data as ArticleMeta),
    sections: toSections(spanish).map((es, index) => ({ es, en: en[index] ?? "" })),
    readingMinutes: Math.ceil(words / WORDS_READ_PER_MINUTE),
    narrationSeconds: Math.round(words / WORDS_SPOKEN_PER_SECOND),
  };
}
