export type DevtoArticle = {
  id: number;
  title: string;
  description: string;
  url: string;
  published_at?: string;
  created_at?: string;
  tag_list: string[];
  positive_reactions_count: number;
};

export async function fetchDevtoArticles(params: {
  username: string;
  perPage?: number;
}): Promise<DevtoArticle[]> {
  const { username, perPage = 6 } = params;

  const url = new URL("https://dev.to/api/articles");
  url.searchParams.set("username", username);
  url.searchParams.set("per_page", String(perPage));

  const res = await fetch(url.toString(), {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Dev.to request failed (${res.status})`);
  }

  return (await res.json()) as DevtoArticle[];
}


