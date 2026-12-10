import { site, featured, fallbackProjects } from "@/data/site";

export type Project = {
  name: string; description: string; language: string | null;
  stars: number; topics: string[]; url: string; demo?: string;
};
type Repo = {
  name: string; description: string | null; language: string | null; fork: boolean;
  stargazers_count: number; topics?: string[]; html_url: string; homepage: string | null;
};

export async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${site.github}/repos?per_page=100&sort=pushed`, {
      next: { revalidate: 3600 },
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
    });
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const repos = (await res.json()) as Repo[];
    const list: Project[] = repos
      .filter((r) => !r.fork && r.name !== site.github)
      .map((r) => ({
        name: r.name,
        description: r.description ?? "No description yet.",
        language: r.language,
        stars: r.stargazers_count,
        topics: r.topics ?? [],
        url: r.html_url,
        demo: r.homepage && /^https?:\/\//.test(r.homepage) ? r.homepage : "",
      }));
    const rank = (n: string) => { const i = featured.indexOf(n); return i === -1 ? 999 : i; };
    list.sort((a, b) => rank(a.name) - rank(b.name));
    return list.length ? list : fallbackProjects;
  } catch {
    return fallbackProjects;
  }
}
