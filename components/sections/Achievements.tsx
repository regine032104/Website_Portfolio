"use client";

import Image from "next/image";
import { Award, ExternalLink, FileBadge, Medal } from "lucide-react";
import { useState } from "react";
import { certificates, honors, type Certificate } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Modal } from "@/components/ui/Modal";

export function Achievements() {
  const [open, setOpen] = useState<Certificate | null>(null);
  const isPdf = open?.file?.toLowerCase().endsWith(".pdf");

  return (
    <section id="achievements" aria-labelledby="achievements-title" className="relative border-b border-line">
      <div className="container-x section-screen">
        <SectionHeading
          index="07"
          label="Recognition"
          id="achievements-title"
          title={
            <>
              Honors &amp; training<span className="text-signal">.</span>
            </>
          }
        />

        <h3 className="eyebrow mb-6">Honors and awards</h3>
        <div className="grid gap-5 md:grid-cols-2">
          {honors.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.08}>
              <article className="group relative h-full overflow-hidden surface rounded-[22px] border border-line p-5 transition-all md:p-8 duration-500 hover:-translate-y-1 hover:border-signal/50">
                <div className="absolute -right-16 -top-16 size-48 rounded-full bg-signal/10 blur-3xl transition-opacity duration-700 group-hover:opacity-100 md:opacity-0" aria-hidden />
                <div className="flex items-start justify-between gap-4">
                  {i === 0 ? <Medal className="size-7 text-signal" strokeWidth={1.4} aria-hidden /> : <Award className="size-7 text-signal" strokeWidth={1.4} aria-hidden />}
                  <span className="font-mono text-xs tracking-[0.08em] text-muted">{h.period}</span>
                </div>
                <h4 className="mt-5 font-display text-2xl md:mt-10 md:text-3xl uppercase leading-none tracking-tight">{h.title}</h4>
                {h.subtitle !== h.title ? <p className="mt-2 text-fg-soft">{h.subtitle}</p> : null}
                {h.detail ? <p className="mt-1 text-sm text-muted">{h.detail}</p> : null}
                <p className="mt-4 border-t border-line pt-3 md:mt-6 md:pt-4 text-sm text-muted">{h.institution}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <div id="seminars" className="container-x section-screen">
        <h3 className="display section-title mb-6 font-light md:mb-8">Seminars and training</h3>
        <div className="grid gap-5 md:grid-cols-2">
          {certificates.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <button
                type="button"
                onClick={() => setOpen(c)}
                className="surface group flex h-full w-full flex-col rounded-[22px] border border-line p-4 text-left md:p-6 transition-all duration-500 hover:-translate-y-1 hover:border-line-strong hover:shadow-[var(--shadow)] dark:bg-bg-elev"
                aria-haspopup="dialog"
              >
                {/* Certificate "paper" preview — shows the real file when provided */}
                <div className="relative mb-4 grid h-20 w-full place-items-center md:h-[clamp(10rem,30svh,21rem)] overflow-hidden rounded-xl border border-line bg-bg-sunken">
                  {c.file && !c.file.endsWith(".pdf") ? (
                    <Image src={c.file} alt="" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-contain" />
                  ) : (
                    <div className="flex items-center gap-3 px-6 text-center md:flex-col">
                      <FileBadge className="size-8 text-muted transition-colors group-hover:text-signal" strokeWidth={1.2} aria-hidden />
                      <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">{c.recognition}</span>
                    </div>
                  )}
                  <span className="absolute inset-3 rounded-lg border border-dashed border-line" aria-hidden />
                </div>
                <p className="font-mono text-xs tracking-[0.08em] text-signal">{c.date}</p>
                <h4 className="mt-2 font-display text-lg leading-snug md:text-xl tracking-tight">{c.title}</h4>
                <p className="mt-2 text-sm text-muted">{c.organizer}</p>
                <span className="mt-auto pt-3 font-mono md:pt-6 text-[0.65rem] uppercase tracking-[0.14em] text-fg-soft group-hover:text-signal">
                  View details →
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal
        open={open !== null}
        onClose={() => setOpen(null)}
        label={open ? `Certificate: ${open.title}` : "Certificate"}
        title={open?.recognition}
        className="max-w-4xl"
        toolbar={
          open?.file ? (
            <a href={open.file} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 items-center gap-2 rounded-full border border-white/25 px-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white hover:bg-white hover:text-black">
              Open file <ExternalLink className="size-3.5" aria-hidden />
            </a>
          ) : null
        }
      >
        {open ? (
          <div className="flex h-full flex-col items-center justify-center gap-6 overflow-y-auto px-4 pb-8 text-white">
            {open.file ? (
              isPdf ? (
                <iframe src={open.file} title={`${open.title} certificate`} className="h-[70vh] w-full rounded-xl bg-white" />
              ) : (
                <Image src={open.file} alt={`${open.recognition} — ${open.title}`} width={1600} height={1131} className="h-auto max-h-[65vh] w-auto rounded-xl" />
              )
            ) : null}
            <div className="w-full max-w-xl rounded-2xl border border-white/15 bg-white/5 p-6">
              <p className="font-mono text-xs tracking-[0.08em] text-blue-300 dark:text-signal">{open.date}</p>
              <h4 className="mt-2 font-display text-2xl leading-snug">{open.title}</h4>
              <dl className="mt-5 grid gap-3 text-sm">
                <div className="flex justify-between gap-6 border-t border-white/10 pt-3">
                  <dt className="text-white/60">Organizer</dt>
                  <dd className="text-right">{open.organizer}</dd>
                </div>
                <div className="flex justify-between gap-6 border-t border-white/10 pt-3">
                  <dt className="text-white/60">Recognition</dt>
                  <dd className="text-right">{open.recognition}</dd>
                </div>
              </dl>
              {!open.file ? <p className="mt-5 text-xs text-white/50">The certificate file has not been added to the portfolio yet.</p> : null}
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
