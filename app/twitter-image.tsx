import { ImageResponse } from "next/og";
import { OgCard } from "@/lib/og";
import { profile } from "@/content/portfolio";

export const alt = `${profile.name} — Personal Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<OgCard eyebrow="Portfolio" title={profile.name} subtitle={profile.focusLine} />, size);
}
