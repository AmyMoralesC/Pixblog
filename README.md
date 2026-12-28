# Pixblog

A gaming and tech blog built with the **Next.js App Router**, where each page uses the rendering strategy its data needs: static for the articles, ISR for the listing and SSR for the popular stories.

This is a portfolio demo. Games, studios, products and writers are fictional, and anything outside its scope leads to an "under construction" page or a short notice.

**[Live demo](https://pixblog.vercel.app)** · **[Repository](https://github.com/AmyMoralesC/Pixblog)**

## Features

- **Home page.** News carousel, most read and popular stories, latest posts, writers and sponsors.
- **Articles.** Five full stories written in Markdown, each with its own author, tags, illustration, sponsors and similar stories.
- **Simulated narration.** A player with play, pause, seek, speed and ±10 s controls that stays on screen while the story scrolls. It has no sound.
- **Comments.** Loaded from JSONPlaceholder five at a time, with loading and error states, a comment pinned by the author and simulated replies.
- **Spanish and English.** Both languages are in the HTML and CSS shows the active one, so switching is instant.
- **Reading modes.** Light and dark for the articles. The choice is remembered and restored before the first paint.
- **Story search** in the header and the footer, ignoring accents.
- **Live community stories** from DEV.to on the listing and popular pages. If the API fails, the rest of the page still works.
- **SEO per story**, a custom 404 page and a responsive layout.

## Rendering strategy

| Route | Strategy | Why |
| --- | --- | --- |
| `/posts/[slug]` | SSG | An article only changes when the site is deployed. |
| `/posts` | ISR, 60 seconds | New stories can wait a minute, so every visitor shares one static page. |
| `/populares` | SSR | Reactions and comments change constantly, so it is rendered on every visit. |
| Comments | Client, TanStack Query | They sit below the story and should not delay it. |

`/posts` and `/populares` show the time they were generated: reload both in a production build to see the difference.

### Why Next.js and not CRA here

- **SEO:** every story ships its own title, description and Open Graph tags in the HTML. CRA would send the same empty page for all of them.
- **Fewer API calls:** ISR asks DEV.to at most once a minute, not once per visitor.
- **Routing and images:** routes come from the folders and `next/image` serves the right size, with no extra libraries.

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript 7
- TanStack Query 5
- Tailwind CSS 4
- gray-matter and marked for the Markdown stories
- Vitest, React Testing Library and Playwright

## Getting started

Requires Node.js 20.9 or later and pnpm. No environment variables or API keys are needed.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Starts the development server |
| `pnpm build` | Builds for production |
| `pnpm start` | Serves the production build |
| `pnpm typecheck` | Type-checks the project |
| `pnpm test` | Runs the unit and component tests once |
| `pnpm test:watch` | Runs them in watch mode |
| `pnpm test:e2e` | Builds the site and runs the Playwright tests. Requires Google Chrome |

## Tests

The unit and component tests mock `fetch`, so they never call an external API. They cover the home feed, the search, the Markdown stories, the player, the comments and their replies, the notices and the reading mode.

The end-to-end tests run against the production build and cover:

- Opening a story from the listing
- The title and description of each story
- The custom 404 page
- The comments loading state
- The listing as a grid on desktop and stacked on phones
- ISR reusing a page while SSR renders a new one
- An LCP under 2.5 s on four pages, with a phone screen, slow 4G and a CPU four times slower

## Adding a story

1. Add its card to `src/features/blog/data/posts.ts` with `readable: true`.
2. Write `src/content/posts/<slug>.md`: front matter, the Spanish text, `<!-- en -->` and the English text. A `---` line separates the three reading sections.
3. Save its images as `public/images/posts/<slug>.webp` and `<slug>-detalle.webp`.

## Project structure

```
e2e/              Playwright tests
src/
  app/            Routes, layout, metadata and providers
  components/     Shared UI: header, footer, search, notices, ads
  content/posts/  Stories in Markdown
  features/blog/
    components/   Cards, carousel, article, player, comments
    data/         Post cards, writers and simulated replies
    services/     Markdown, feed, comments and DEV.to
    types/        Post, article and comment types
  lib/            Routes and notice ids
```
