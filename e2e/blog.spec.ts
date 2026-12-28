import { expect, test } from "@playwright/test";

const story = { path: "/posts/ultimo-forajido", title: "El último forajido: el final que dividió a toda una comunidad" };

test("opens a story from the listing", async ({ page }) => {
  await page.goto("/posts");
  await page.getByRole("link", { name: `Leer nota : ${story.title}` }).click();

  await expect(page).toHaveURL(story.path);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(story.title, { useInnerText: true });
  await expect(page.getByRole("heading", { name: "Primera lectura: Crane se perdona" })).toBeVisible();
});

test("gives each story its own title and description", async ({ page }) => {
  await page.goto(story.path);
  await expect(page).toHaveTitle(`${story.title} | Pixblog`);
  const description = await page.locator('meta[name="description"]').getAttribute("content");

  await page.goto("/posts/corona-de-ceniza");
  await expect(page).toHaveTitle("Corona de Ceniza: un padre, su hija y el invierno que no termina | Pixblog");
  await expect(page.locator('meta[name="description"]')).not.toHaveAttribute("content", description!);
});

test("shows the custom 404 for a story that does not exist", async ({ page }) => {
  const response = await page.goto("/posts/no-existe");

  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page).toHaveTitle(/Pixblog/);
});

test("shows a loading state and then five comments from the API", async ({ page }) => {
  let answer = () => {};
  const ready = new Promise<void>((resolve) => (answer = resolve));
  await page.route("https://jsonplaceholder.typicode.com/**", async (route) => {
    await ready;
    await route.fulfill({
      json: Array.from({ length: 5 }, (_, i) => ({ id: i + 1, email: `lector${i + 1}@example.com`, body: "lorem" })),
    });
  });

  await page.goto(story.path);
  await expect(page.getByText("Cargando comentarios")).toBeVisible();
  answer();
  await expect(page.getByRole("heading", { name: /^lector\d$/ })).toHaveCount(5);
});

test("lists the stories in a grid on desktop and stacked on a phone", async ({ page }) => {
  const cards = page.getByRole("article");
  const sameRow = async () => {
    const [first, second] = [await cards.nth(0).boundingBox(), await cards.nth(1).boundingBox()];
    return first!.y === second!.y;
  };

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/posts");
  expect(await sameRow()).toBe(true);

  await page.setViewportSize({ width: 375, height: 812 });
  expect(await sameRow()).toBe(false);
});

test("reuses the ISR page but renders the SSR one on every visit", async ({ request }) => {
  const generatedAt = async (path: string) => (await (await request.get(path)).text()).match(/dateTime="(20[^"]+Z)"/)![1];

  expect(await generatedAt("/populares")).not.toBe(await generatedAt("/populares"));
  // Right after an expiry the old page is served once more, so warm it up first.
  await generatedAt("/posts");
  await expect.poll(async () => (await generatedAt("/posts")) === (await generatedAt("/posts"))).toBe(true);
  expect((await request.get("/posts")).headers()["cache-control"]).toContain("s-maxage=60");
});

for (const path of ["/", "/posts", story.path]) {
  test(`keeps the ad spaces when a blocker hides the ads: ${path}`, async ({ page }) => {
    await page.goto(path);
    const ads = page.locator(".ad-slot");
    const spaces = () => page.locator("aside:has(> .ad-slot)").evaluateAll((all) => all.map((ad) => ad.clientHeight));
    const before = await spaces();
    expect(before.length).toBeGreaterThan(0);

    // The rule EasyList ships.
    await page.addStyleTag({ content: ".ad-slot { display: none !important }" });
    await expect(ads.first()).toBeHidden();
    expect(await spaces()).toEqual(before);
    await expect(page.locator("aside:has(> .ad-slot) > svg").first()).toBeVisible();
  });
}
