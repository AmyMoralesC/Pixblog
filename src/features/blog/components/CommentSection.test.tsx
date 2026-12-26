import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { SIGN_IN_NOTICE } from "@/components/Notice";
import { fakeReplies } from "../services/commentsApi";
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
  // Pinned comment and its reply, five from the API and the first reply of the four that have any.
  expect(screen.getAllByRole("article")).toHaveLength(11);

  await userEvent.click(screen.getByRole("button", { name: /Cargar más comentarios/ }));
  expect(await screen.findByText("user10")).toBeInTheDocument();
});

it("asks to sign in before liking or replying", () => {
  vi.stubGlobal("fetch", async () => Response.json([]));
  renderSection();

  for (const button of screen.getAllByRole("button", { name: /Me gusta|Responder/ })) {
    expect(button).toHaveAttribute("popovertarget", SIGN_IN_NOTICE);
  }
});

it("marks the author's reply and only that one", async () => {
  vi.stubGlobal("fetch", async () => Response.json(page(1)));
  renderSection();
  await screen.findByText("user1");

  expect(screen.getAllByText("Autor")).toHaveLength(1);
  expect(screen.getByRole("heading", { name: /kai/ })).toHaveTextContent("Autor");
});

it("loads the remaining replies of a comment", async () => {
  // Comment 3 is the only one with three replies.
  vi.stubGlobal("fetch", async () => Response.json(page(1).slice(2, 3)));
  renderSection();

  await userEvent.click(await screen.findByRole("button", { name: /Cargar más respuestas \(2\)/ }));
  expect(screen.getAllByRole("article")).toHaveLength(6);
  expect(screen.queryByRole("button", { name: /respuestas/ })).not.toBeInTheDocument();
});

it("never repeats a reply within a page of comments", () => {
  for (let first = 1; first <= 496; first += 5) {
    const users = [0, 1, 2, 3, 4].flatMap((i) => fakeReplies(first + i)).map(({ user }) => user);
    expect(new Set(users).size).toBe(users.length);
  }
});

it("offers a retry when the API fails", async () => {
  const fetchMock = vi.fn().mockResolvedValueOnce(new Response(null, { status: 500 }));
  fetchMock.mockImplementation(async () => Response.json(page(1)));
  vi.stubGlobal("fetch", fetchMock);
  renderSection();

  await userEvent.click(await screen.findByRole("button", { name: /Intentar de nuevo/ }));
  expect(await screen.findByText("user1")).toBeInTheDocument();
});
