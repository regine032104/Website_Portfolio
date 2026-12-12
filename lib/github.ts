import "server-only";
import { github, projects } from "@/content/portfolio";

/**
 * Server-side GitHub REST/GraphQL access. Runs only on the server, so an optional GITHUB_TOKEN
 * is never sent to the browser. Responses are cached and revalidated hourly.
 * Only public data is requested: /users/:user/repos returns public repositories only.
 */

const API = "https://api.github.com";
const REVALIDATE = 3600;

export type Repo = {
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  pushedAt: string;
  fork: boolean;
  topics: string[];
};

export type ActivityItem = { id: string; type: string; repo: string; createdAt: string; summary: string; url: string };

export type ContributionDay = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = { total: number; weeks: ContributionDay[][] };

export type GitHubData = {
  ok: boolean;
  publicRepos: number | null;
  followers: number | null;
  featured: Record<string, Repo | undefined>;
  others: Repo[];
  activity: ActivityItem[];
  contributions: Contributions | null;
  fetchedAt: string;
};

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
  };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${API}${path}`, { headers: headers(), next: { revalidate: REVALIDATE, tags: ["github"] } });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

type RawRepo = {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  pushed_at: string;
  fork: boolean;
  private: boolean;
  archived: boolean;
  topics?: string[];
};

const toRepo = (r: RawRepo): Repo => ({
  name: r.name,
  description: r.description,
  htmlUrl: r.html_url,
  homepage: r.homepage || null,
  language: r.language,
  stars: r.stargazers_count,
  forks: r.forks_count,
  updatedAt: r.updated_at,
  pushedAt: r.pushed_at,
  fork: r.fork,
  topics: r.topics ?? [],
});

type RawEvent = {
  id: string;
  type: string;
  repo: { name: string };
  created_at: string;
  public: boolean;
  payload: { action?: string; ref_type?: string; ref?: string | null; size?: number; commits?: unknown[]; pull_request?: { title?: string; html_url?: string } };
};

function summarize(e: RawEvent): string | null {
  const repo = e.repo.name.split("/")[1] ?? e.repo.name;
  switch (e.type) {
    case "PushEvent": {
      const n = e.payload.size ?? e.payload.commits?.length ?? 0;
      return n > 0 ? `Pushed ${n} commit${n === 1 ? "" : "s"} to ${repo}` : `Pushed to ${repo}`;
    }
    case "CreateEvent":
      return e.payload.ref_type === "repository" ? `Created repository ${repo}` : `Created ${e.payload.ref_type} ${e.payload.ref ?? ""} in ${repo}`.trim();
    case "PullRequestEvent":
      return `${e.payload.action === "closed" ? "Closed" : "Opened"} a pull request in ${repo}`;
    case "IssuesEvent":
      return `${e.payload.action === "closed" ? "Closed" : "Opened"} an issue in ${repo}`;
    case "ForkEvent":
      return `Forked ${repo}`;
    case "ReleaseEvent":
      return `Published a release in ${repo}`;
    case "PublicEvent":
      return `Made ${repo} public`;
    default:
      return null;
  }
}

async function getContributions(): Promise<Contributions | null> {
  // The contribution calendar is only available through GraphQL, which requires a token.
  if (!process.env.GITHUB_TOKEN) return null;
  try {
    const res = await fetch(`${API}/graphql`, {
      method: "POST",
      headers: { ...headers(), "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `query($login:String!){user(login:$login){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`,
        variables: { login: github.username },
      }),
      next: { revalidate: REVALIDATE, tags: ["github"] },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
    if (!cal) return null;
    const levels: Record<string, ContributionDay["level"]> = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
    return {
      total: cal.totalContributions,
      weeks: cal.weeks.map((w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
        w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: levels[d.contributionLevel] ?? 0 })),
      ),
    };
  } catch {
    return null;
  }
}

export async function getGitHubData(): Promise<GitHubData> {
  const [user, rawRepos, rawEvents, contributions] = await Promise.all([
    getJson<{ public_repos: number; followers: number }>(`/users/${github.username}`),
    getJson<RawRepo[]>(`/users/${github.username}/repos?per_page=100&sort=updated&type=owner`),
    getJson<RawEvent[]>(`/users/${github.username}/events/public?per_page=30`),
    getContributions(),
  ]);

  const repos = (rawRepos ?? []).filter((r) => !r.private).map(toRepo);
  const featuredNames = new Set(projects.map((p) => p.repoName.toLowerCase()));
  const excluded = new Set(github.exclude.map((n) => n.toLowerCase()));

  const featured: Record<string, Repo | undefined> = {};
  for (const p of projects) featured[p.repoName] = repos.find((r) => r.name.toLowerCase() === p.repoName.toLowerCase());

  // New public software projects: not featured, not the profile README, not forks, not archived.
  const others = (rawRepos ?? [])
    .filter((r) => !r.private && !r.fork && !r.archived)
    .map(toRepo)
    .filter((r) => !featuredNames.has(r.name.toLowerCase()) && !excluded.has(r.name.toLowerCase()))
    .sort((a, b) => +new Date(b.pushedAt) - +new Date(a.pushedAt));

  const activity: ActivityItem[] = (rawEvents ?? [])
    .filter((e) => e.public && !excluded.has((e.repo.name.split("/")[1] ?? e.repo.name).toLowerCase()))
    .map((e) => {
      const summary = summarize(e);
      return summary ? { id: e.id, type: e.type, repo: e.repo.name, createdAt: e.created_at, summary, url: `https://github.com/${e.repo.name}` } : null;
    })
    .filter((a): a is ActivityItem => a !== null)
    .slice(0, 6);

  return {
    ok: rawRepos !== null,
    publicRepos: user?.public_repos ?? null,
    followers: user?.followers ?? null,
    featured,
    others,
    activity,
    contributions,
    fetchedAt: new Date().toISOString(),
  };
}
