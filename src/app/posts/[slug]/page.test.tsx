import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import PostPage, { generateMetadata, generateStaticParams } from "./page";

const props = (slug: string) => ({ params: Promise.resolve({ slug }) });

it("renders the whole article in both languages", async () => {
  vi.stubGlobal("fetch", async () => Response.json([]));
  render(await PostPage(props("corona-de-ceniza")));

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Corona de Ceniza");
  expect(screen.getByText("Un hacha que pesa de verdad")).toBeInTheDocument();
  expect(screen.getByText("El frío también juega")).toBeInTheDocument();
  expect(screen.getByText("Lo que falta por saber")).toBeInTheDocument();
  expect(screen.getByText("What we still don't know")).toBeInTheDocument();
  expect(screen.getByText("23 de diciembre de 2026")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Regresar/ })).toHaveAttribute("href", "/");
  // The narration lasts what the reading time promises.
  const minutes = screen.getByText(/min de lectura/).textContent!.split(" ")[0];
  expect(screen.getByText(`0:00 / ${minutes}:00`)).toBeInTheDocument();
  vi.unstubAllGlobals();
});

it("gives every article its own SEO metadata", async () => {
  const slugs = generateStaticParams().map(({ slug }) => slug);
  const metadata = await Promise.all(slugs.map((slug) => generateMetadata(props(slug))));

  expect(new Set(metadata.map(({ title }) => title)).size).toBe(slugs.length);
  expect(new Set(metadata.map(({ description }) => description)).size).toBe(slugs.length);
});
