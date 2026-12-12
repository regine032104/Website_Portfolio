"use client";

import { createElement, useEffect, useRef } from "react";
import { useAnimate, useInView, useReducedMotion } from "motion/react";
import { getScrollDirection } from "@/lib/scroll-direction";

type RevealProps = React.HTMLAttributes<HTMLElement> & {
  delay?: number;
  /** Distance in px the content travels while entering or leaving. */
  y?: number;
  as?: "div" | "li";
  /** Share of the element that must be visible before it animates in. */
  amount?: number;
};

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Animates content every time it enters or leaves the viewport, in both directions:
 * scrolling down, it rises in from below and drifts up as it leaves the top;
 * scrolling up, it drops in from above and sinks as it leaves the bottom.
 * With reduced motion turned on, content is simply shown.
 */
export function Reveal({ delay = 0, y = 28, as = "div", amount = 0.15, style, children, ...rest }: RevealProps) {
  const [scope, animate] = useAnimate<HTMLElement>();
  const reduce = useReducedMotion();
  const inView = useInView(scope, { amount, margin: "-4% 0px -4% 0px" });
  const hidden = useRef(true);

  useEffect(() => {
    getScrollDirection(); // attaches the shared listener on first mount
  }, []);

  useEffect(() => {
    const el = scope.current;
    if (!el) return;
    if (reduce) {
      animate(el, { opacity: 1, transform: "none" }, { duration: 0 });
      hidden.current = false;
      return;
    }
    const dir = getScrollDirection();
    if (inView) {
      const from = dir === "up" ? -y : y;
      // Fully hidden: start from the side the visitor is scrolling towards.
      // Mid-exit: continue from wherever it is, so nothing jumps.
      const keyframes = hidden.current ? { opacity: [0, 1], y: [from, 0] } : { opacity: 1, y: 0 };
      hidden.current = false;
      animate(el, keyframes, { duration: 0.8, delay, ease });
    } else if (!hidden.current) {
      const to = dir === "down" ? -y : y;
      animate(el, { opacity: 0, y: to }, { duration: 0.45, ease }).then(() => {
        hidden.current = true;
      });
    }
  }, [inView, reduce, y, delay, animate, scope]);

  return createElement(
    as,
    { ref: scope, style: { opacity: 0, transform: `translateY(${y}px)`, ...style }, ...rest },
    children,
  );
}
