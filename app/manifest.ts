import type { MetadataRoute } from "next";
import { profile, site } from "@/content/portfolio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: profile.initials,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#070708",
    theme_color: "#070708",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
