import type { ServiceKey } from "@/content/portfolio";

/** Dot-built glyphs used on the glass cards (reference section 03). Chartreuse dots mark the focal point. */
export function DotGlyph({ kind, className = "size-14" }: { kind: ServiceKey; className?: string }) {
  if (kind === "pm") {
    return (
      <svg viewBox="0 0 56 56" className={className} aria-hidden>
        {Array.from({ length: 14 }).map((_, i) => {
          const a = (Math.PI * 2 * i) / 14;
          return <circle key={i} cx={28 + Math.cos(a) * 22} cy={28 + Math.sin(a) * 22} r="1.6" fill="currentColor" />;
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = (Math.PI * 2 * i) / 8 + 0.2;
          return <circle key={`i${i}`} cx={28 + Math.cos(a) * 12} cy={28 + Math.sin(a) * 12} r="1.3" fill="currentColor" opacity={0.7} />;
        })}
        <circle cx="28" cy="28" r="3.6" className="fill-signal" />
      </svg>
    );
  }
  if (kind === "qa") {
    const on = new Set([5, 10, 15]);
    return (
      <svg viewBox="0 0 56 56" className={className} aria-hidden>
        {Array.from({ length: 16 }).map((_, i) => (
          <circle key={i} cx={10 + (i % 4) * 12} cy={10 + Math.floor(i / 4) * 12} r="2.4" className={on.has(i) ? "fill-signal" : "fill-current"} />
        ))}
      </svg>
    );
  }
  if (kind === "uiux") {
    return (
      <svg viewBox="0 0 56 56" className={className} aria-hidden>
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
          const x = 28 + Math.cos(a) * 20;
          const y = 28 + Math.sin(a) * 20;
          return (
            <g key={i}>
              <line x1="28" y1="28" x2={x} y2={y} stroke="currentColor" strokeWidth="1.2" />
              <circle cx={x} cy={y} r="3" fill="currentColor" />
            </g>
          );
        })}
        <circle cx="28" cy="28" r="3.6" className="fill-signal" />
        <circle cx="28" cy="48" r="3" className="fill-signal" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 56 56" className={className} aria-hidden>
      {[
        [18, 12], [12, 20], [6, 28], [12, 36], [18, 44],
        [38, 12], [44, 20], [50, 28], [44, 36], [38, 44],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" fill="currentColor" />
      ))}
      <circle cx="31" cy="18" r="2.2" className="fill-signal" />
      <circle cx="28" cy="28" r="2.2" className="fill-signal" />
      <circle cx="25" cy="38" r="2.2" className="fill-signal" />
    </svg>
  );
}
