import { ArrowUpRight, GitCommitHorizontal, Star } from "lucide-react";
import type { GitHubData } from "@/lib/github";
import { profile } from "@/content/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";

const dateFmt = new Intl.DateTimeFormat("en-PH", { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Manila" });

function timeAgo(iso: string): string {
  const s = (Date.now() - new Date(iso).getTime()) / 1000;
  const units: [number, Intl.RelativeTimeFormatUnit][] = [[60, "second"], [60, "minute"], [24, "hour"], [7, "day"], [4.345, "week"], [12, "month"], [Infinity, "year"]];
  let v = -s;
  for (const [n, u] of units) {
    if (Math.abs(v) < n) return new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(Math.round(v), u);
    v /= n;
  }
  return dateFmt.format(new Date(iso));
}

const levelClass = ["bg-line", "bg-signal/30", "bg-signal/55", "bg-signal/80", "bg-signal"];

/** Live data from GitHub's public API. Shows only what GitHub returns — nothing is estimated or invented. */
export function GitHubPanel({ data }: { data: GitHubData }) {
  if (!data.ok) {
    return (
      <div id="github" className="my-16 surface rounded-[22px] border border-line p-6 text-sm text-muted" role="status">
        Live GitHub data is unavailable right now. The projects above are always shown, and every repository is on{" "}
        <a className="text-fg underline underline-offset-4 hover:text-signal" href={profile.links.github} target="_blank" rel="noopener noreferrer">
          my GitHub profile
        </a>
        .
      </div>
    );
  }

  return (
    <div id="github" className="section-screen">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 md:mb-8">
        <div>
          <p className="eyebrow flex items-center gap-2">
            <span className="relative inline-flex size-1.5 rounded-full bg-signal">
              <span className="absolute inset-0 animate-pulse-dot rounded-full bg-signal" />
            </span>
            Live from GitHub
          </p>
          <h3 className="display mt-3 text-3xl font-light md:text-4xl">More on GitHub</h3>
        </div>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors hover:border-signal hover:text-signal"
        >
          <GitHubIcon className="size-3.5" /> @{profile.githubUsername}
          <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        {/* Other public repositories */}
        <div className="surface rounded-[22px] border border-line">
          <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-6">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">Other public repositories</p>
            {data.publicRepos !== null ? <p className="font-mono text-[0.68rem] text-muted">{data.publicRepos} public in total</p> : null}
          </div>
          {data.others.length ? (
            <ul className="divide-y divide-line">
              {data.others.slice(0, 3).map((r) => (
                <li key={r.name}>
                  <a href={r.htmlUrl} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-4 px-4 py-3 sm:px-6 transition-colors hover:bg-surface-hover">
                    <div className="min-w-0">
                      <p className="font-display text-lg tracking-tight group-hover:text-signal">{r.name}</p>
                      {r.description ? <p className="mt-1 text-sm text-muted">{r.description}</p> : null}
                      <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                        {r.language ? <span>{r.language}</span> : null}
                        {r.stars > 0 ? (
                          <span className="inline-flex items-center gap-1">
                            <Star className="size-3" aria-hidden /> {r.stars}
                          </span>
                        ) : null}
                        <span>Updated {dateFmt.format(new Date(r.updatedAt))}</span>
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-6 py-8 text-sm text-muted">
              No other repositories to show right now. New public repositories will appear here automatically, and the full list is on my GitHub profile.
            </p>
          )}
        </div>

        {/* Public activity */}
        <div className="surface rounded-[22px] border border-line">
          <div className="border-b border-line px-4 py-3 sm:px-6">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">Recent public activity</p>
          </div>
          {data.activity.length ? (
            <ol className="relative px-4 py-4 sm:px-6">
              {data.activity.slice(0, 3).map((a) => (
                <li key={a.id} className="relative flex gap-3 pb-3 last:pb-0">
                  <GitCommitHorizontal className="mt-0.5 size-4 shrink-0 text-signal" aria-hidden />
                  <div className="min-w-0">
                    <a href={a.url} target="_blank" rel="noopener noreferrer" className="text-sm text-fg-soft hover:text-fg">
                      {a.summary}
                    </a>
                    <p className="mt-0.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
                      <time dateTime={a.createdAt}>{timeAgo(a.createdAt)}</time>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <p className="px-6 py-8 text-sm text-muted">No recent public activity to show.</p>
          )}
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 border-t border-line px-4 py-3 text-sm font-medium text-fg hover:text-signal sm:px-6"
          >
            View on GitHub <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </div>
      </div>

      {data.contributions ? (
        <div className="mt-4 surface rounded-[22px] border border-line p-4">
          <p className="mb-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
            {data.contributions.total} contributions in the last year
          </p>
          <div className="flex max-w-3xl gap-0.5" role="img" aria-label={`GitHub contribution calendar: ${data.contributions.total} contributions in the last year`}>
            {data.contributions.weeks.map((w, wi) => (
              <div key={wi} className="flex flex-1 flex-col gap-0.5">
                {w.map((d) => (
                  <span key={d.date} title={`${d.count} on ${d.date}`} className={`aspect-square w-full max-w-2.5 rounded-[2px] ${levelClass[d.level]}`} />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function GitHubPanelSkeleton() {
  return (
    <div className="mt-20 animate-pulse" role="status" aria-label="Loading GitHub data">
      <div className="mb-8 h-10 w-64 rounded-full bg-line" />
      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="h-64 rounded-[22px] bg-line/60" />
        <div className="h-64 rounded-[22px] bg-line/60" />
      </div>
    </div>
  );
}
