"use client";

import Image from "next/image";
import { ArrowDownToLine, ExternalLink, Maximize2 } from "lucide-react";
import { useRef, useState } from "react";
import { profile } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Modal } from "@/components/ui/Modal";
import { BtnIcon, buttonBase } from "@/components/ui/LinkButton";
import { cn } from "@/lib/cn";
import { CVPreview } from "./CVPreview";

export function CVSection() {
  const [open, setOpen] = useState(false);
  const viewer = useRef<HTMLDivElement>(null);

  function openViewer() {
    setOpen(true);
  }

  function navigateViewer(event: KeyboardEvent) {
    const container = viewer.current;
    if (!container || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const pages = Array.from(container.querySelectorAll("img"));
    const center = container.scrollTop + container.clientHeight / 2;
    const current = pages.findLastIndex((page) => page.offsetTop <= center);
    const next = pages[current + (event.key === "ArrowRight" ? 1 : -1)];
    if (next) container.scrollTop = next.offsetTop;
  }

  const toolbarBtn =
    "inline-flex h-10 items-center gap-2 rounded-full border border-white/25 px-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-black";

  return (
    <section id="cv" aria-labelledby="cv-title" className="section-screen relative border-b border-line">
      <div className="hairline-grid absolute inset-0 -z-10 opacity-40 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" aria-hidden />
      <div className="container-x grid items-center gap-5 lg:grid-cols-2 lg:gap-14">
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
            <div className="mt-4 flex flex-wrap items-center gap-2 lg:mt-8 lg:gap-3">
              <button type="button" onClick={openViewer} className={cn(buttonBase, "btn-signal max-sm:gap-2 max-sm:px-3 max-sm:tracking-wider")} aria-haspopup="dialog">
                View Full CV
                <BtnIcon className="border-signal/60">
                  <Maximize2 className="size-3.5" aria-hidden />
                </BtnIcon>
              </button>
              <a href={profile.cv.file} download={profile.cv.downloadName} className={cn(buttonBase, "border border-line-strong text-fg hover:border-fg max-sm:gap-2 max-sm:px-3 max-sm:tracking-wider")}>
                <BtnIcon className="-ml-2 mr-0 border-line-strong">
                  <ArrowDownToLine className="size-3.5" aria-hidden />
                </BtnIcon>
                Download CV
              </a>
              <a href={profile.cv.file} target="_blank" rel="noopener noreferrer" className={cn(buttonBase, "px-3 text-fg hover:text-signal")}>
                Open PDF <ExternalLink className="size-3.5" aria-hidden />
              </a>
              <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted lg:mt-3 lg:basis-full">PDF · {profile.cv.pages.length} pages</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative mx-auto w-full max-w-[clamp(12rem,27svh,18rem)] lg:max-w-[clamp(15rem,48svh,28rem)]">
          <CVPreview pages={profile.cv.pages} onOpen={openViewer} />
        </Reveal>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        onKeyDown={navigateViewer}
        label="Curriculum vitae viewer"
        title={<>{profile.name} — CV<span className="ml-5 hidden md:inline">← → Pages · Esc Close</span></>}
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
        <div
          ref={viewer}
          role="region"
          aria-label="CV pages. Use the left and right arrow keys to change pages."
          tabIndex={0}
          className="relative h-full overflow-y-auto overscroll-contain px-3 pb-6 focus-visible:-outline-offset-2"
        >
          <div className="mx-auto flex max-w-3xl flex-col gap-4">
            {profile.cv.pages.map((src, i) => (
              <Image key={src} src={src} alt={`CV page ${i + 1}`} width={1240} height={1754} sizes="(min-width: 768px) 768px, 100vw" quality={90} className="h-auto w-full rounded-md bg-white" />
            ))}
          </div>
        </div>
      </Modal>
    </section>
  );
}
