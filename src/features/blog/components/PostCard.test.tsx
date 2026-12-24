import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { posts } from "../data/posts";
import { PostCard } from "./PostCard";

it("renders title, summary and image in both languages", () => {
  const post = posts[0]!;
  const { container } = render(<PostCard post={post} />);

  const heading = screen.getByRole("heading");
  expect(heading.querySelector("[lang=es]")).toHaveTextContent(post.title.es);
  expect(heading.querySelector("[lang=en]")).toHaveTextContent(post.title.en);
  expect(screen.getByText(post.summary.es)).toBeInTheDocument();
  expect(screen.getByText(post.summary.en)).toBeInTheDocument();
  expect(container.querySelector("img")?.src).toContain("corona-de-ceniza");
});
