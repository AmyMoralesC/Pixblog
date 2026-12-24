import { describe, expect, it } from "vitest";
import { posts } from "../data/posts";
import { buildHomeFeed, searchPosts } from "./blogApi";

describe("buildHomeFeed", () => {
  const feed = buildHomeFeed(posts);

  it("fills every section without repeating a post", () => {
    const slugs = [feed.mostRead, ...feed.popular, ...feed.hero, ...feed.recent].map(
      (post) => post?.slug,
    );
    expect(slugs).toHaveLength(11);
    expect(new Set(slugs).size).toBe(11);
  });

  it("picks the most read post and orders the rest", () => {
    expect(feed.mostRead?.slug).toBe("ultimo-forajido");
    expect(feed.popular.map((post) => post.comments)).toEqual([517, 342, 288]);
    expect(feed.hero.map((post) => post.date)).toEqual(["2026-12-23", "2026-12-22", "2026-12-21"]);
  });
});

describe("searchPosts", () => {
  it("ignores accents and case, in both languages", () => {
    expect(searchPosts(posts, "ORBITA")[0]?.slug).toBe("orbita-muerta");
    expect(searchPosts(posts, "dead orbit")[0]?.slug).toBe("orbita-muerta");
  });

  it("returns nothing for a blank query", () => {
    expect(searchPosts(posts, "   ")).toEqual([]);
  });
});
