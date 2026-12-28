import { describe, expect, it } from "vitest";
import { sponsors } from "@/components/Sponsors";
import { posts } from "../data/posts";
import { writers } from "../data/writers";
import { getArticle } from "./articles";

const readable = posts.filter((post) => post.readable);

it("has at least five readable posts", () => {
  expect(readable.length).toBeGreaterThanOrEqual(5);
});

describe.each(readable)("article $slug", (post) => {
  it("has three sections in both languages and only valid references", async () => {
    const article = await getArticle(post.slug);

    expect(article.sections).toHaveLength(3);
    for (const { es, en } of article.sections) {
      expect(es).toContain("<p>");
      expect(en).toContain("<p>");
      expect(es).not.toBe(en);
    }
    expect(article.readingMinutes).toBeGreaterThan(0);
    expect(posts.map(({ slug }) => slug)).toEqual(expect.arrayContaining(article.related));
    expect(sponsors.map(({ name }) => name)).toEqual(expect.arrayContaining(article.sponsors));
    expect(writers.some(({ name }) => name === post.author)).toBe(true);
  });
});
