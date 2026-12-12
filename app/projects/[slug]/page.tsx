import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Info } from "lucide-react";
import { projects } from "@/content/portfolio";
import { Gallery } from "@/components/projects/Gallery";
import { Reveal } from "@/components/ui/Reveal";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { TechIcon, techKey } from "@/components/ui/TechIcon";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.shortName} — Case Study`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.name} — Case Study`, description: p.summary, url: `/projects/${p.slug}`, type: "article" },
  };
}

function Block({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-6 border-t border-line py-14 md:grid-cols-[14rem_1fr] md:gap-12">
      <div>
        <p className="eyebrow">{label}</p>
        <h2 className="mt-3 font-display text-2xl uppercase tracking-tight">{title}</h2>
      </div>
      <div className="min-w-0">{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const cover = p.images[0];

  const facts = [
    { label: "Category", value: p.category },
    { label: "Type", value: p.type },
    ...(p.role ? [{ label: "My role", value: p.role }] : []),
    ...(p.date ? [{ label: "Timeline", value: p.date }] : []),
  ];

  return (
    <article className="pt-24 md:pt-28">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="hairline-grid absolute inset-0 -z-10 opacity-50 [mask-image:radial-gradient(70%_80%_at_20%_0%,black,transparent)]" aria-hidden />
        <div className="container-x pb-14 pt-8">
          <Link href="/#projects" className="group inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted hover:text-fg">
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden /> All projects
          </Link>
          <p className="eyebrow mt-10">
            <span className="text-signal">{p.number}</span> / Case study
          </p>
          <h1 className="display mt-4 max-w-5xl text-[clamp(2.5rem,8vw,6.5rem)] font-light">{p.name}</h1>
          {p.tagline ? <p className="mt-4 font-display text-xl italic text-fg-soft">{p.tagline}</p> : null}
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{p.summary}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-signal px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors hover:bg-signal hover:text-bg">
              <GitHubIcon className="size-4" /> GitHub repository
            </a>
            {p.live ? (
              <a href={p.live.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-accent-fg transition-all hover:brightness-110">
                {p.live.label} <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            ) : null}
            {p.originalRepo ? (
              <a href={p.originalRepo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] transition-colors hover:border-fg">
                Original team repository <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            ) : null}
          </div>
          {p.live?.note ? <p className="mt-3 text-xs text-muted">{p.live.note}</p> : null}

          <dl className="mt-12 grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label} className="border-b border-r border-line p-5">
                <dt className="eyebrow">{f.label}</dt>
                <dd className="mt-2 text-sm text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {cover ? (
        <div className="container-x">
          <Reveal className="overflow-hidden rounded-[26px] border border-line bg-bg-sunken shadow-[var(--shadow)]">
            <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} priority sizes="(min-width: 1280px) 78rem, 100vw" className="h-auto w-full" />
          </Reveal>
        </div>
      ) : null}

      <div className="container-x mt-16">
        <Block label="01" title="Overview">
          <div className="space-y-4 text-lg leading-relaxed text-fg-soft">
            {p.overview.map((o) => (
              <p key={o}>{o}</p>
            ))}
          </div>
        </Block>

        <Block label="02" title="Purpose">
          <p className="text-lg leading-relaxed text-fg-soft">{p.purpose}</p>
        </Block>

        <Block label="03" title="Problem & solution">
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-line p-6">
              <p className="eyebrow text-accent-ink">Problem addressed</p>
              <p className="mt-3 leading-relaxed text-fg-soft">{p.problem}</p>
            </div>
            <div className="rounded-2xl border border-signal/40 bg-signal-soft p-6">
              <p className="eyebrow text-signal">Proposed solution</p>
              <p className="mt-3 leading-relaxed text-fg-soft">{p.solution}</p>
            </div>
          </div>
        </Block>

        <Block label="04" title="Main features">
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-fg-soft">
                <Check className="mt-1 size-4 shrink-0 text-signal" aria-hidden /> {f}
              </li>
            ))}
          </ul>
          {p.featureDetails ? (
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {p.featureDetails.map((d) => (
                <div key={d.title} className="rounded-2xl border border-line p-5 transition-colors hover:border-line-strong hover:bg-bg-elev">
                  <p className="font-display text-lg tracking-tight">{d.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{d.text}</p>
                </div>
              ))}
            </div>
          ) : null}
        </Block>

        {p.contributions?.length ? (
          <Block label="05" title="My role & contributions">
            {p.role ? <p className="mb-6 text-lg text-fg">{p.role}</p> : null}
            <ol className="grid gap-3">
              {p.contributions.map((c, i) => (
                <li key={c} className="flex items-start gap-4 border-b border-line pb-3 text-fg-soft last:border-0">
                  <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                  {c}
                </li>
              ))}
            </ol>
          </Block>
        ) : null}

        <Block label={p.contributions?.length ? "06" : "05"} title="Technologies">
          <ul className="flex flex-wrap gap-2">
            {p.technologies.map((t) => (
              <li key={t} className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 text-sm text-fg-soft">
                {techKey(t) ? <TechIcon name={techKey(t)} className="size-3.5" /> : <span className="size-1 rounded-full bg-signal" aria-hidden />}
                {t}
              </li>
            ))}
          </ul>
          {p.stack ? (
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {p.stack.map((s) => (
                <div key={s.part} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr] sm:gap-6">
                  <dt className="eyebrow">{s.part}</dt>
                  <dd className="text-sm text-fg-soft">{s.tech}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </Block>

        {p.notes?.map((n) => (
          <Block key={n.title} label="Notes" title={n.title}>
            <ul className="grid gap-3">
              {n.items.map((it) => (
                <li key={it} className="flex items-start gap-3 text-fg-soft">
                  <Info className="mt-1 size-4 shrink-0 text-muted" aria-hidden /> {it}
                </li>
              ))}
            </ul>
          </Block>
        ))}

        {p.images.length ? (
          <Block label="Gallery" title="System screenshots">
            <Gallery images={p.images} title={p.shortName} />
            {p.imageNote ? <p className="mt-4 text-xs text-muted">{p.imageNote}</p> : null}
          </Block>
        ) : null}
      </div>

      {/* Next project */}
      <Link href={`/projects/${next.slug}`} className="group mt-10 block border-t border-line">
        <div className="container-x flex items-center justify-between gap-6 py-14">
          <div>
            <p className="eyebrow">Next project</p>
            <p className="display mt-3 text-[clamp(2rem,5vw,4rem)] font-light transition-colors group-hover:text-signal">{next.shortName}</p>
          </div>
          <span className="grid size-14 shrink-0 place-items-center rounded-full border border-line-strong transition-all group-hover:border-signal group-hover:bg-signal group-hover:text-bg">
            <ArrowRight className="size-5" aria-hidden />
          </span>
        </div>
      </Link>
    </article>
  );
}
