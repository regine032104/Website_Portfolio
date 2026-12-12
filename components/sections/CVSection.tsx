"use client";

import Image from "next/image";
import { ArrowDownToLine, ExternalLink, Maximize2 } from "lucide-react";
import { useState } from "react";
import { profile } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Modal } from "@/components/ui/Modal";
import { BtnIcon, buttonBase } from "@/components/ui/LinkButton";
import { cn } from "@/lib/cn";

export function CVSection() {
  const [open, setOpen] = useState(false);
  const [usePdf, setUsePdf] = useState(true);

  function openViewer() {
    // Phones and most tablets cannot show a PDF inside a page, so they get the rendered pages instead.
    setUsePdf(window.matchMedia("(min-width: 768px) and (pointer: fine)").matches);
    setOpen(true);
  }

  const toolbarBtn =
    "inline-flex h-10 items-center gap-2 rounded-full border border-white/25 px-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black";

  return (
    <section id="cv" aria-labelledby="cv-title" className="relative overflow-hidden border-b border-line py-24 md:py-32">
      <div className="hairline-grid absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" aria-hidden />
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            index="08"
            label="Curriculum vitae"
            id="cv-title"
            title={
              <>
                My CV<span className="text-signal">.</span>
              </>
            }
          />
          <Reveal>
            <p className="max-w-md text-muted">
              The latest version of my curriculum vitae, in its original format. View it full screen, open it in a new tab, or download the PDF.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={openViewer} className={cn(buttonBase, "border border-signal text-fg hover:bg-signal hover:text-bg")} aria-haspopup="dialog">
                View CV
                <BtnIcon className="border-signal/60">
                  <Maximize2 className="size-3.5" aria-hidden />
                </BtnIcon>
              </button>
              <a href={profile.cv.file} download={profile.cv.downloadName} className={cn(buttonBase, "border border-line-strong text-fg hover:border-fg")}>
                <BtnIcon className="-ml-2 mr-0 border-line-strong">
                  <ArrowDownToLine className="size-3.5" aria-hidden />
                </BtnIcon>
                Download CV
              </a>
              <a href={profile.cv.file} target="_blank" rel="noopener noreferrer" className={cn(buttonBase, "px-3 text-fg hover:text-signal")}>
                Open PDF <ExternalLink className="size-3.5" aria-hidden />
              </a>
            </div>
            <p className="mt-6 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">PDF · 2 pages</p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-md">
          <button type="button" onClick={openViewer} className="group relative block w-full" aria-label="Open CV preview full screen" aria-haspopup="dialog">
            <span className="absolute inset-0 translate-x-5 translate-y-5 rotate-3 overflow-hidden rounded-lg border border-line bg-bg-elev shadow-[var(--shadow)] transition-transform duration-700 group-hover:translate-x-8 group-hover:rotate-6" aria-hidden>
              <Image src={profile.cv.pages[1]} alt="" fill sizes="28rem" className="object-cover object-top opacity-70" />
            </span>
            <span className="relative block overflow-hidden rounded-lg border border-line shadow-[var(--shadow)] transition-transform duration-700 group-hover:-translate-y-1 group-hover:-rotate-1">
              <Image src={profile.cv.pages[0]} alt="First page of Regine Javier's CV" width={1240} height={1754} sizes="(min-width: 1024px) 28rem, 90vw" className="h-auto w-full" />
              <span className="absolute inset-0 grid place-items-center bg-black/0 transition-colors duration-500 group-hover:bg-black/40">
                <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-black opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <Maximize2 className="size-3.5" aria-hidden /> Full screen
                </span>
              </span>
            </span>
          </button>
        </Reveal>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        label="Curriculum vitae viewer"
        title={`${profile.name} — CV`}
        toolbar={
          <>
            <a href={profile.cv.file} download={profile.cv.downloadName} className={toolbarBtn} aria-label="Download CV">
              <ArrowDownToLine className="size-3.5" aria-hidden /> <span className="hidden sm:inline">Download</span>
            </a>
            <a href={profile.cv.file} target="_blank" rel="noopener noreferrer" className={toolbarBtn} aria-label="Open CV in a new tab">
              <ExternalLink className="size-3.5" aria-hidden /> <span className="hidden sm:inline">New tab</span>
            </a>
          </>
        }
      >
        {usePdf ? (
          <div className="h-full px-2 pb-2 sm:px-6 sm:pb-6">
            <iframe src={`${profile.cv.file}#view=FitH`} title="Curriculum vitae (PDF)" className="h-full w-full rounded-lg bg-white" />
          </div>
        ) : (
          <div className="h-full overflow-y-auto overscroll-contain px-3 pb-6">
            <div className="mx-auto flex max-w-3xl flex-col gap-4">
              {profile.cv.pages.map((src, i) => (
                <Image key={src} src={src} alt={`CV page ${i + 1}`} width={1240} height={1754} sizes="100vw" className="h-auto w-full rounded-md bg-white" />
              ))}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
