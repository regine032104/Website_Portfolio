/** Shared layout for generated social preview images (1200×630). */
const R = ["11110", "10001", "10001", "11110", "10100", "10010", "10001"];
const J = ["00111", "00010", "00010", "00010", "00010", "10010", "01100"];

function Monogram() {
  const dot = 16;
  const gap = 8;
  const cell = dot + gap;
  return (
    <div style={{ display: "flex", gap: cell }}>
      {[R, J].map((g, gi) => (
        <div key={gi} style={{ display: "flex", flexDirection: "column", gap }}>
          {g.map((row, y) => (
            <div key={y} style={{ display: "flex", gap }}>
              {row.split("").map((c, x) => (
                <div key={x} style={{ width: dot, height: dot, borderRadius: 999, background: c === "1" ? "#f4f4f1" : "transparent" }} />
              ))}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export function OgCard({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "radial-gradient(60% 80% at 100% 0%, rgba(255,61,48,0.45), transparent 60%), #070708",
        color: "#f4f4f1",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <Monogram />
        <div style={{ display: "flex", fontSize: 20, letterSpacing: 6, color: "#e3f264", textTransform: "uppercase" }}>{eyebrow}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: -2, textTransform: "uppercase" }}>{title}</div>
        <div style={{ marginTop: 24, fontSize: 28, color: "#9a9aa2" }}>{subtitle}</div>
      </div>
    </div>
  );
}
