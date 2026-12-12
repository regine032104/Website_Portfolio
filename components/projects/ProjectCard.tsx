import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ImageOff } from "lucide-react";
import type { Project } from "@/content/portfolio";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";

export type RepoMeta = { language: string | null; updatedAt: string } | undefined;

const fmt = new Intl.DateTimeFormat("en-PH", { month: "short", day: "numeric", year: "numeric", timeZone: "Asia/Manila" });

export function ProjectCard({ project, meta, featured = false }: { project: Project; meta?: RepoMeta; featured?: boolean }) {
  const cover = project.images[0];
  const shownTech = project.technologies.slice(0, featured ? 8 : 5);
  const extra = project.technologies.length - shownTech.length;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-bg-elev shadow-[var(--surface-shadow)] transition-all duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[var(--shadow)]",
        featured && "lg:grid lg:grid-cols-[1.35fr_1fr]",
      )}
    >
      <Link href={`/projects/${project.slug}`} className="relative block overflow-hidden bg-bg-sunken" tabIndex={-1} aria-hidden>
        <div className={cn("relative aspect-[16/10]", featured && "lg:aspect-auto lg:h-full lg:min-h-[26rem]")}>
          {cover ? (
            <Image
              src={cover.src}
              alt=""
              fill
              sizes={featured ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
              className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
            />
          ) : (
            <div className="grid h-full place-items-center text-muted">
              <ImageOff className="size-6" aria-hidden />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg-elev/70 via-transparent to-transparent opacity-80" />
          <span className="absolute left-4 top-4 rounded-full bg-bg/80 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-fg backdrop-blur">
            {project.category}
          </span>
        </div>
      </Link>

      <div className={cn("flex flex-1 flex-col p-6", featured && "lg:p-10")}>
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[0.65rem] text-signal">{project.number}</span>
          {meta ? (
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-muted">
              Updated {fmt.format(new Date(meta.updatedAt))}
            </span>
          ) : null}
        </div>
        <h3 className={cn("mt-4 font-display uppercase leading-[1.05] tracking-tight", featured ? "text-3xl md:text-4xl" : "text-2xl")}>
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-fg-soft">{project.type}</p>
        {project.role ? (
          <p className="mt-1 text-sm text-muted">
            <span className="text-fg-soft">Role:</span> {project.role}
          </p>
        ) : null}
        <p className={cn("mt-4 text-sm leading-relaxed text-muted", !featured && "line-clamp-3")}>{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {shownTech.map((t) => (
            <li key={t} className="rounded-full border border-line px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.08em] text-fg-soft">
              {t}
            </li>
          ))}
          {extra > 0 ? <li className="rounded-full px-2 py-1 font-mono text-[0.62rem] text-muted">+{extra} more</li> : null}
        </ul>

        <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 pt-7">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 font-mono text-[0.65rem] font-medium uppercase tracking-[0.14em] text-bg transition-colors hover:bg-signal"
          >
            Case study <ArrowRight className="size-3.5" aria-hidden />
          </Link>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] transition-colors hover:border-fg"
            aria-label={`${project.shortName} source code on GitHub (opens in a new tab)`}
          >
            <GitHubIcon className="size-3.5" /> Code
          </a>
          {project.live ? (
            <a
              href={project.live.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-fg transition-colors hover:text-signal"
              aria-label={`${project.shortName} ${project.live.label} (opens in a new tab)`}
            >
              {project.live.label === "Live website" ? "Live demo" : "Live portal"} <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
