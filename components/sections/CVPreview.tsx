import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import styles from "./CVPreview.module.css";

type Props = {
  pages: readonly string[];
  onOpen: () => void;
};

type Origin = { id: number; x: number; y: number };

// Ignore tap jitter. A pull of ±1 represents 18% of the sheet width.
function measure(event: PointerEvent<HTMLButtonElement>, origin: Origin) {
  const dx = event.clientX - origin.x;
  const dy = event.clientY - origin.y;
  const moved = Math.hypot(dx, dy) >= 6;
  const horizontal = moved && Math.abs(dx) > Math.abs(dy);
  return { moved, distance: horizontal ? dx / (event.currentTarget.clientWidth * 0.18) : 0 };
}

export function CVPreview({ pages, onOpen }: Props) {
  const [active, setActive] = useState(0);
  const [pull, setPull] = useState(0);
  const stack = useRef<HTMLButtonElement>(null);
  const gesture = useRef<Origin | null>(null);
  const dragged = useRef(false);
  const flip = useRef<Animation | null>(null);
  const count = pages.length;

  function turn(step: number, direction = step) {
    if (count < 2 || gesture.current) return;
    flip.current?.cancel();
    const top = stack.current?.querySelector<HTMLElement>('[data-depth="0"]');
    if (top && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Pass behind the stack at the widest point, then settle into the new order.
      const out = `translateX(${direction * 96}%) rotate(${direction * 9}deg) scale(.94)`;
      flip.current = top.animate(
        [
          { transform: getComputedStyle(top).transform, zIndex: count + 1 },
          { transform: out, zIndex: count + 1, offset: 0.45 },
          { transform: out, zIndex: 0, offset: 0.46 },
          { zIndex: 0 },
        ],
        { duration: 520, easing: "ease-in-out" },
      );
    }
    setActive((index) => (index + step + count) % count);
  }

  function start(event: PointerEvent<HTMLButtonElement>) {
    if (!event.isPrimary || event.button !== 0 || gesture.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragged.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function move(event: PointerEvent<HTMLButtonElement>) {
    const origin = gesture.current;
    if (!origin || event.pointerId !== origin.id) return;
    const { moved, distance } = measure(event, origin);
    dragged.current ||= moved;
    setPull(Math.max(-1.5, Math.min(1.5, distance)));
  }

  function finish(event: PointerEvent<HTMLButtonElement>) {
    const origin = gesture.current;
    if (!origin || event.pointerId !== origin.id) return;
    gesture.current = null;
    setPull(0);
    const { moved, distance } = measure(event, origin);
    dragged.current ||= moved || event.type !== "pointerup";
    if (event.type === "pointerup" && Math.abs(distance) >= 1) turn(1, Math.sign(distance));
  }

  const lift = 1 - Math.min(1, Math.abs(pull));
  const transforms = [
    `translateX(${pull * 13}%) rotate(${pull * 4}deg)`,
    `translate(${lift * 20}px, ${lift * 20}px) rotate(${lift * 3}deg)`,
  ];
  const control = "inline-flex size-9 items-center justify-center rounded-full border border-line-strong transition-colors hover:border-signal hover:text-signal";
  return (
    <>
      <button
        ref={stack}
        type="button"
        aria-label="Open CV preview full screen"
        aria-haspopup="dialog"
        aria-keyshortcuts="ArrowLeft ArrowRight"
        className={styles.stack}
        data-dragging={pull !== 0}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={finish}
        onPointerCancel={finish}
        onLostPointerCapture={finish}
        onClick={(event) => {
          // Pointer capture can produce a click even when released outside the sheet.
          if (event.detail === 0 || !dragged.current) onOpen();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            turn(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        {pages.map((src, i) => {
          const depth = (i - active + count) % count;
          return (
            <span
              key={src}
              aria-hidden
              data-depth={depth}
              className={`${styles.sheet} overflow-hidden rounded-lg border border-line bg-bg-elev shadow-[var(--shadow)]`}
              style={{ zIndex: count - depth, transform: pull ? transforms[depth] : undefined }}
            >
              <Image src={src} alt="" fill draggable={false} sizes="(min-width: 500px) 28rem, 90vw" className="object-cover object-top" />
              {depth === 0 && (
                <span className={styles.overlay}>
                  <span className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-black">
                    <Maximize2 className="size-3.5" aria-hidden /> Full screen
                  </span>
                </span>
              )}
            </span>
          );
        })}
      </button>
      <div className="mt-14 flex items-center justify-center gap-4" role="group" aria-label="CV preview pages">
        <button type="button" className={control} aria-label="Previous CV page" onClick={() => turn(-1)}>
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        <span role="status" aria-atomic="true" className="font-mono text-xs text-muted">
          <span className="sr-only">CV page </span>{active + 1} / {count}
        </span>
        <button type="button" className={control} aria-label="Next CV page" onClick={() => turn(1)}>
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
    </>
  );
}
