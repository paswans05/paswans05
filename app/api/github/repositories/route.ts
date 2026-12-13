type GitHubRepository = {
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
};

export const dynamic = "force-dynamic";

export async function GET() {
  const response = await fetch(
    "https://api.github.com/users/paswans05/repos?per_page=100&sort=updated",
    {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    },
  );
  if (!response.ok) {
    return Response.json(
      { error: "GitHub repository data is temporarily unavailable." },
      { status: 503 },
    );
  }
  const data = (await response.json()) as GitHubRepository[];
  return Response.json(
    data.map(({ name, description, html_url, language, stargazers_count, updated_at, fork }) => ({
      name,
      description,
      html_url,
      language,
      stargazers_count,
      updated_at,
      fork,
    })),
    { headers: { "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400" } },
  );
}
