"use client";

import { motion } from "motion/react";

/** 5×7 dot glyphs for the RJ monogram. */
const GLYPHS: Record<string, string[]> = {
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  J: ["00111", "00010", "00010", "00010", "00010", "10010", "01100"],
};

type Dot = { x: number; y: number; r: number; o: number; i: number; trail?: boolean };

function buildDots(text: string): { dots: Dot[]; cols: number } {
  const dots: Dot[] = [];
  let offset = 0;
  let i = 0;
  for (const ch of text) {
    const g = GLYPHS[ch];
    if (!g) continue;
    g.forEach((row, y) =>
      row.split("").forEach((cell, x) => {
        if (cell === "1") dots.push({ x: offset + x, y, r: 0.42, o: 1, i: i++ });
      }),
    );
    offset += 6;
  }
  // A dissolving trail of smaller dots, echoing the reference's scattering monogram.
  const trail: Array<[number, number, number, number]> = [
    [offset - 0.2, 0.2, 0.22, 0.55], [offset + 0.7, -0.4, 0.16, 0.4], [offset + 1.6, 0.5, 0.12, 0.3],
    [offset + 0.4, 6.6, 0.2, 0.5], [offset + 1.3, 7.3, 0.14, 0.35], [offset + 2.1, 6.9, 0.1, 0.25],
    [offset + 2.9, 0, 0.08, 0.2],
  ];
  trail.forEach(([x, y, r, o]) => dots.push({ x, y, r, o, i: i++, trail: true }));
  return { dots, cols: offset + 3.5 };
}

export function DotMatrix({ text = "RJ", className }: { text?: string; className?: string }) {
  const { dots, cols } = buildDots(text);
  return (
    <svg viewBox={`-0.6 -0.8 ${cols} 8.8`} className={className} role="img" aria-label="RJ monogram">
      {dots.map((d) => (
        <motion.circle
          key={d.i}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill="currentColor"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: d.o, scale: 1 }}
          transition={{ delay: 0.15 + d.i * 0.018, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: `${d.x}px ${d.y}px` }}
          className={d.trail ? "text-muted" : undefined}
        />
      ))}
    </svg>
  );
}
