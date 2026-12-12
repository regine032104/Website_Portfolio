/**
 * Tracks whether the visitor is scrolling up or down, with one shared passive
 * listener. Reveal animations read it to enter and leave from the right side.
 */
export type ScrollDirection = "up" | "down";

let direction: ScrollDirection = "down";
let lastY = 0;
let attached = false;

function onScroll() {
  const y = window.scrollY;
  if (Math.abs(y - lastY) < 2) return;
  direction = y > lastY ? "down" : "up";
  lastY = y;
}

export function getScrollDirection(): ScrollDirection {
  if (typeof window === "undefined") return "down";
  if (!attached) {
    attached = true;
    lastY = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  return direction;
}
