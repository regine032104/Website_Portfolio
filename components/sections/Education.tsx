import { GraduationCap, MapPin } from "lucide-react";
import { education } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="relative border-b border-line section-screen">
      <div className="container-x">
        <SectionHeading
          index="06"
          label="Education"
          id="education-title"
          title={
            <>
              Educational background<span className="text-signal">.</span>
            </>
          }
        />

        <ol className="relative">
          <span className="absolute bottom-2 left-[0.6875rem] top-2 w-px bg-gradient-to-b from-signal via-line-strong to-transparent md:left-[12.6875rem]" aria-hidden />
          {education.map((e, i) => (
            <Reveal as="li" key={`${e.credential}`} delay={i * 0.08} className="relative grid gap-2 pb-4 pl-8 md:pb-6 last:pb-0 md:grid-cols-[12rem_1fr] md:gap-12 md:pl-0">
              <div className="flex flex-wrap items-baseline gap-x-3 md:block md:pr-10 md:text-right">
                <p className="font-mono text-sm tracking-[0.08em] text-fg">{e.period}</p>
                <p className="eyebrow md:mt-1">{e.level}</p>
              </div>
              <span
                className={`absolute left-0 top-0.5 grid size-[1.375rem] place-items-center rounded-full border bg-bg md:left-[12rem] ${e.current ? "border-signal" : "border-line-strong"}`}
                aria-hidden
              >
                <span className={`size-2 rounded-full ${e.current ? "animate-pulse-dot bg-signal" : "bg-muted"}`} />
              </span>
              <div className="surface group rounded-[22px] border border-line p-3 transition-colors duration-500 hover:border-line-strong hover:bg-surface-hover md:ml-4 md:p-5">
                <div className="flex items-start gap-2 md:gap-4">
                  <GraduationCap className="mt-1 size-5 shrink-0 text-muted transition-colors group-hover:text-signal" strokeWidth={1.5} aria-hidden />
                  <div>
                    <h3 className="font-display text-base uppercase leading-tight tracking-tight md:text-xl">{e.credential}</h3>
                    <p className="mt-1 text-sm text-fg-soft md:text-base">{e.school}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                      <MapPin className="size-3.5 shrink-0" aria-hidden /> {e.location}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
