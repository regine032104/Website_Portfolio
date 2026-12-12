import { Target } from "lucide-react";
import { about, profile } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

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

      </div>
    </section>
  );
}
