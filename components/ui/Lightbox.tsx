"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Modal } from "./Modal";
import type { ProjectImage } from "@/content/portfolio";

type Props = {
  images: ProjectImage[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  title: string;
};

/** Full-screen image viewer with arrow-key and button navigation. */
export function Lightbox({ images, index, onClose, onIndex, title }: Props) {
  const open = index !== null;
  const current = index !== null ? images[index] : null;
  const go = (d: number) => index !== null && onIndex((index + d + images.length) % images.length);

  return (
    <Modal
      open={open}
      onClose={onClose}
      label={`${title} screenshots`}
      title={
        current ? (
          <span>
            {title} — {String((index ?? 0) + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </span>
        ) : null
      }
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {current ? (
        <figure className="flex h-full flex-col items-center justify-center gap-4 px-4 pb-6 sm:px-16">
          <div className="relative flex min-h-0 w-full flex-1 items-center justify-center">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="100vw"
              className="h-auto max-h-full w-auto max-w-full rounded-lg object-contain shadow-2xl"
              priority
            />
          </div>
          <figcaption className="max-w-2xl text-center text-sm text-white/75">{current.alt}</figcaption>
          {images.length > 1 ? (
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="grid size-11 place-items-center rounded-full border border-white/25 text-white hover:bg-white hover:text-black">
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Next image" className="grid size-11 place-items-center rounded-full border border-white/25 text-white hover:bg-white hover:text-black">
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          ) : null}
        </figure>
      ) : null}
    </Modal>
  );
}
