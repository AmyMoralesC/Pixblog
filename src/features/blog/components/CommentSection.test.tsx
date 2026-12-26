import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { CommentSection } from "./CommentSection";

const text = { es: "Hola", en: "Hello" };
const pinned = { user: "ana", text, likes: 5, reply: { user: "kai", text, likes: 2 } };

const page = (postId: number) =>
  Array.from({ length: 5 }, (_, i) => {
    const id = (postId - 1) * 5 + i + 1;
    return { id, email: `user${id}@mail.com`, body: `body ${id}` };
  });

function renderSection() {
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <CommentSection pinned={pinned} commentsPostId={1} />
    </QueryClientProvider>,
  );
}

afterEach(() => vi.unstubAllGlobals());

it("shows a loading state, then five comments, and five more on demand", async () => {
  vi.stubGlobal("fetch", async (url: string) => Response.json(page(Number(url.split("=")[1]))));
  renderSection();

  expect(screen.getByText("Cargando comentarios")).toBeInTheDocument();
  expect(await screen.findByText("user5")).toBeInTheDocument();
  expect(screen.queryByText("user6")).not.toBeInTheDocument();
  // Pinned comment and its reply come on top of the five from the API.
  expect(screen.getAllByRole("article")).toHaveLength(7);

  await userEvent.click(screen.getByRole("button", { name: /Cargar más/ }));
  expect(await screen.findByText("user10")).toBeInTheDocument();
});

it("toggles a like", async () => {
  vi.stubGlobal("fetch", async () => Response.json([]));
  renderSection();
  const like = screen.getAllByRole("button", { name: /Me gusta/ })[0]!;

  await userEvent.click(like);
  expect(like).toHaveTextContent("6");
  await userEvent.click(like);
  expect(like).toHaveTextContent("5");
});

it("offers a retry when the API fails", async () => {
  const fetchMock = vi.fn().mockResolvedValueOnce(new Response(null, { status: 500 }));
  fetchMock.mockImplementation(async () => Response.json(page(1)));
  vi.stubGlobal("fetch", fetchMock);
  renderSection();

  await userEvent.click(await screen.findByRole("button", { name: /Intentar de nuevo/ }));
  expect(await screen.findByText("user1")).toBeInTheDocument();
});
