import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus, Target } from "lucide-react";
import { about, profile, services } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { LineGlyph } from "@/components/ui/Glyphs";

type Cell =
  | { kind: "image"; src: string; alt: string; label: string; caption: string; slug: string }
  | { kind: "glyph"; service: (typeof services)[number] }
  | { kind: "blank" };

const svc = (k: string) => services.find((s) => s.key === k)!;

// Reference section 02: a hairline grid mixing images and line glyphs.
const cells: Cell[] = [
  { kind: "image", src: "/projects/tanaw-1.webp", alt: "TANAW LGU web portal sign-in screen", label: "TANAW", caption: "Tourism monitoring", slug: "tanaw" },
  { kind: "blank" },
  { kind: "glyph", service: svc("pm") },
  { kind: "glyph", service: svc("uiux") },
  { kind: "blank" },
  { kind: "blank" },
  { kind: "glyph", service: svc("frontend") },
  { kind: "blank" },
  { kind: "glyph", service: svc("qa") },
  { kind: "image", src: "/projects/whisk-1.webp", alt: "Whisk & Reverie storefront home page", label: "Whisk & Reverie", caption: "Cake e-commerce", slug: "whisk-and-reverie" },
];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative border-b border-line py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="About"
          id="about-title"
          title={
            <>
              {about.title}<span className="text-signal">.</span>
            </>
          }
          aside={profile.tagline}
        />

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="space-y-5 text-[1.05rem] leading-relaxed text-fg-soft lg:col-span-7">
            {about.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-xl leading-relaxed text-fg md:text-2xl md:leading-snug" : "text-muted"}>
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <dl className="divide-y divide-line border-y border-line">
              {about.facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="text-right text-sm text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="glass mt-8 rounded-2xl p-6">
              <p className="eyebrow flex items-center gap-2">
                <Target className="size-3.5 text-signal" aria-hidden /> Career objective
              </p>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                {about.careerObjective.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Signal grid */}
        <Reveal delay={0.1} className="mt-20">
          <div className="grid grid-cols-2 border-l border-t border-line sm:grid-cols-5">
            {cells.map((c, i) => (
              <div
                key={i}
                className={`group relative aspect-square border-b border-r border-line ${c.kind === "blank" ? "hidden sm:block" : ""}`}
              >
                {c.kind === "image" ? (
                  <Link
                    href={`/projects/${c.slug}`}
                    className="flex h-full flex-col justify-between gap-3 p-4 transition-colors duration-500 hover:bg-bg-elev sm:p-5"
                    aria-label={`${c.label} case study`}
                  >
                    <span className="flex items-center justify-between font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
                      <span className="truncate">{c.label}</span>
                      <ArrowUpRight className="size-3.5 shrink-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" aria-hidden />
                    </span>
                    {/* Mini browser frame: the whole 16:10 screenshot fits, so nothing is cropped */}
                    <span className="block overflow-hidden rounded-md border border-line-strong bg-bg-sunken shadow-[var(--shadow)] transition-transform duration-700 group-hover:-translate-y-1">
                      <span className="flex h-3.5 items-center gap-1 border-b border-line px-2" aria-hidden>
                        <span className="size-1 rounded-full bg-line-strong" />
                        <span className="size-1 rounded-full bg-line-strong" />
                        <span className="size-1 rounded-full bg-line-strong" />
                      </span>
                      <span className="relative block aspect-[16/10]">
                        <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1280px) 15rem, (min-width: 640px) 18vw, 45vw" className="object-cover object-top grayscale transition-all duration-700 group-hover:grayscale-0" />
                      </span>
                    </span>
                    <span className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">{c.caption}</span>
                  </Link>
                ) : c.kind === "glyph" ? (
                  <div className="flex h-full flex-col items-center justify-center gap-4 p-4 text-center transition-colors duration-500 group-hover:bg-signal-soft">
                    <LineGlyph kind={c.service.key} className="size-12 text-fg transition-transform duration-700 group-hover:rotate-[30deg] group-hover:text-signal sm:size-16" />
                    <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted">{c.service.verb}</span>
                    <span className="sr-only">{c.service.title}</span>
                  </div>
                ) : (
                  <Plus className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 text-line-strong" strokeWidth={1} aria-hidden />
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
