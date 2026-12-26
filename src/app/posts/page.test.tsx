import { render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import PopularPage from "../populares/page";
import PostsPage from "./page";

afterEach(() => vi.unstubAllGlobals());

const article = { id: 1, title: "Real article", url: "https://dev.to/a/b", public_reactions_count: 46, comments_count: 16 };
const headings = () => screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);

it("lists every story from newest to oldest next to the live DEV.to ones", async () => {
  vi.stubGlobal("fetch", async () =>
    Response.json([article, { ...article, id: 2, title: "Unsafe", url: "javascript:alert(1)" }]),
  );
  render(await PostsPage());

  expect(headings()[0]).toContain("Corona de Ceniza");
  expect(screen.getByRole("link", { name: "Real article" })).toHaveAttribute("href", article.url);
  expect(screen.queryByText("Unsafe")).not.toBeInTheDocument();
});

it("keeps the stories when DEV.to is down", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.stubGlobal("fetch", async () => new Response(null, { status: 503 }));
  render(await PopularPage());

  expect(headings().length).toBeGreaterThan(5);
  expect(screen.getByText(/No pudimos cargar/)).toBeInTheDocument();
});
