"use client";

import { motion, type HTMLMotionProps } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & { delay?: number; y?: number; as?: "div" | "li" };

/** Fades and lifts content into view once, as it enters the viewport. */
export function Reveal({ delay = 0, y = 24, as = "div", children, ...rest }: RevealProps) {
  const props = {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  };
  if (as === "li") {
    return (
      <motion.li {...props} {...(rest as HTMLMotionProps<"li">)}>
        {children}
      </motion.li>
    );
  }
  return (
    <motion.div {...props} {...rest}>
      {children}
    </motion.div>
  );
}
