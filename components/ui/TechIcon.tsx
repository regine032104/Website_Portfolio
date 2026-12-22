import {
  siCss, siDocker, siElectron, siExpo, siFastapi, siGit, siGithub, siGooglechrome, siHtml5, siJavascript, siLaravel,
  siMysql, siNextdotjs, siNodedotjs, siNpm, siOpencv, siPhp, siPostgresql, siPython, siReact, siReactrouter, siRender,
  siRust, siSqlite, siSupabase, siTailwindcss, siTidb, siTypescript, siUltralytics, siVercel, siVite,
} from "simple-icons";
import type { CSSProperties } from "react";
import { Code2, Database, Wrench } from "lucide-react";

type SimpleIcon = { title: string; path: string; hex: string };

const icons: Record<string, SimpleIcon> = {
  css: siCss, docker: siDocker, electron: siElectron, expo: siExpo, fastapi: siFastapi, git: siGit, github: siGithub,
  devtools: siGooglechrome, html5: siHtml5, javascript: siJavascript, laravel: siLaravel, mysql: siMysql,
  nextdotjs: siNextdotjs, nodedotjs: siNodedotjs, npm: siNpm, opencv: siOpencv, php: siPhp, postgresql: siPostgresql,
  python: siPython, react: siReact, reactrouter: siReactrouter, render: siRender, rust: siRust, sqlite: siSqlite, supabase: siSupabase,
  tailwindcss: siTailwindcss, tidb: siTidb, typescript: siTypescript, ultralytics: siUltralytics, vercel: siVercel,
  vite: siVite,
};

function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function saturation(hex: string) {
  const v = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return (Math.max(...v) - Math.min(...v)) / 255;
}

/**
 * Brand colour adjusted per theme so every logo stays legible:
 * very light brands are darkened on the light theme; very dark brands are lightened on the dark theme,
 * and black/grey logos (Next.js, Vercel, GitHub…) follow the text colour there.
 */
function brandStyle(hex: string): CSSProperties {
  const l = luminance(hex);
  const base = `#${hex}`;
  // Mixing with black in linear RGB caps luminance for 3:1 contrast on light skill chips.
  const limit = 0.2;
  const light = l > limit ? `color-mix(in srgb-linear, ${base} ${Math.floor((100 * limit) / l)}%, black)` : base;
  const dark = l >= 0.09 ? base : saturation(hex) < 0.15 ? "var(--fg)" : `color-mix(in oklab, ${base}, white 50%)`;
  return { "--tc-l": light, "--tc-d": dark } as CSSProperties;
}

const brandClass = "text-[var(--tc-l)] dark:text-[var(--tc-d)]";

/**
 * Brand logo (Simple Icons, CC0). Monochrome by default; `colored` paints it in the brand colour.
 * Falls back to a neutral icon when no logo exists.
 */
export function TechIcon({ name, className = "size-4", colored = false }: { name?: string; className?: string; colored?: boolean }) {
  const icon = name ? icons[name] : undefined;
  if (!icon) {
    const cls = colored ? `${className} text-signal` : className;
    if (name === "sql") return <Database className={cls} aria-hidden strokeWidth={1.75} />;
    // VS Code has no Simple Icons logo; tint the generic code icon in VS Code blue.
    if (name === "vscode")
      return colored ? (
        <Code2 className={`${className} ${brandClass}`} style={brandStyle("007ACC")} aria-hidden strokeWidth={2} />
      ) : (
        <Code2 className={className} aria-hidden strokeWidth={1.75} />
      );
    return name ? <Wrench className={cls} aria-hidden strokeWidth={1.75} /> : null;
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={colored ? `${className} ${brandClass}` : className}
      style={colored ? brandStyle(icon.hex) : undefined}
      aria-hidden
    >
      <path d={icon.path} />
    </svg>
  );
}

/** Finds a logo key for a technology name used in project badges. */
export function techKey(name: string): string | undefined {
  const map: Record<string, string> = {
    React: "react", "React Native": "react", TypeScript: "typescript", JavaScript: "javascript", "Tailwind CSS": "tailwindcss",
    Vite: "vite", Electron: "electron", Python: "python", Rust: "rust", FastAPI: "fastapi", PostgreSQL: "postgresql", SQLite: "sqlite",
    OpenCV: "opencv", YOLO11: "ultralytics", Docker: "docker", "React Router": "reactrouter", PHP: "php", Laravel: "laravel",
    MySQL: "mysql", "Next.js": "nextdotjs", Expo: "expo", Supabase: "supabase", "TiDB Cloud": "tidb", Vercel: "vercel",
    Render: "render", "Node.js": "nodedotjs", HTML5: "html5", CSS3: "css", Git: "git", GitHub: "github", npm: "npm",
  };
  return map[name];
}
