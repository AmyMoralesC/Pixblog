export interface DevtoArticle {
  id: number;
  title: string;
  url: string;
  public_reactions_count: number;
  comments_count: number;
}

/**
 * Game development articles from the DEV.to community, or null when the API fails.
 * It sets no cache on purpose: each page decides (ISR or SSR) with its route config.
 */
export async function fetchDevtoArticles(params = ""): Promise<DevtoArticle[] | null> {
  try {
    const response = await fetch(`https://dev.to/api/articles?tag=gamedev&per_page=6${params}`, {
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) throw new Error(`DEV.to answered ${response.status}`);
    const articles: DevtoArticle[] = await response.json();
    return articles.filter(({ url }) => url.startsWith("https://dev.to/"));
  } catch (error) {
    console.error("Could not load DEV.to articles", error);
    return null;
  }
}
