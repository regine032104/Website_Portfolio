import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#070708", color: "#f4f4f1", fontSize: 84, letterSpacing: -2, fontFamily: "sans-serif" }}>
        RJ<span style={{ color: "#ff5964" }}>.</span>
      </div>
    ),
    size,
  );
}
