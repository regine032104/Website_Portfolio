"use client";

import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { useState } from "react";
import type { ProjectImage } from "@/content/portfolio";
import { Lightbox } from "@/components/ui/Lightbox";
import { cn } from "@/lib/cn";

/** Interactive screenshot gallery; any image opens the full-screen viewer. */
export function Gallery({ images, title }: { images: ProjectImage[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const desktop = images.map((img, i) => ({ img, i })).filter(({ img }) => img.device !== "mobile");
  const mobile = images.map((img, i) => ({ img, i })).filter(({ img }) => img.device === "mobile");

  return (
    <>
      <div className={cn("grid gap-5", mobile.length ? "lg:grid-cols-[1fr_16rem]" : "")}>
        <div className="grid gap-5 sm:grid-cols-2">
          {desktop.map(({ img, i }, n) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setIndex(i)}
              className={cn(
                "group relative overflow-hidden rounded-2xl border border-line bg-bg-sunken text-left",
                n === 0 && "sm:col-span-2",
              )}
              aria-label={`View larger: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes={n === 0 ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 640px) 30vw, 100vw"}
                className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-bg/80 text-fg opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 className="size-3.5" aria-hidden />
              </span>
            </button>
          ))}
        </div>
        {mobile.length ? (
          <div className="grid content-start gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {mobile.map(({ img, i }) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setIndex(i)}
                className="group relative mx-auto w-full max-w-[16rem] overflow-hidden rounded-[2rem] border-[6px] border-fg/90 bg-bg-sunken shadow-[var(--shadow)]"
                aria-label={`View larger: ${img.alt}`}
              >
                <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes="16rem" className="h-auto w-full" />
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onIndex={setIndex} title={title} />
    </>
  );
}
