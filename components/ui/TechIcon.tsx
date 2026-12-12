import {
  siCss, siDocker, siElectron, siExpo, siFastapi, siGit, siGithub, siGooglechrome, siHtml5, siJavascript, siLaravel,
  siMysql, siNextdotjs, siNodedotjs, siNpm, siOpencv, siPhp, siPostgresql, siPython, siReact, siReactrouter, siRender,
  siSqlite, siSupabase, siTailwindcss, siTidb, siTypescript, siUltralytics, siVercel, siVite, siZap,
} from "simple-icons";
import { Code2, Database, Wrench } from "lucide-react";

type SimpleIcon = { title: string; path: string; hex: string };

const icons: Record<string, SimpleIcon> = {
  css: siCss, docker: siDocker, electron: siElectron, expo: siExpo, fastapi: siFastapi, git: siGit, github: siGithub,
  devtools: siGooglechrome, html5: siHtml5, javascript: siJavascript, laravel: siLaravel, mysql: siMysql,
  nextdotjs: siNextdotjs, nodedotjs: siNodedotjs, npm: siNpm, opencv: siOpencv, php: siPhp, postgresql: siPostgresql,
  python: siPython, react: siReact, reactrouter: siReactrouter, render: siRender, sqlite: siSqlite, supabase: siSupabase,
  tailwindcss: siTailwindcss, tidb: siTidb, typescript: siTypescript, ultralytics: siUltralytics, vercel: siVercel,
  vite: siVite, zap: siZap,
};

/** Monochrome brand logo (Simple Icons, CC0). Falls back to a neutral icon when no logo exists. */
export function TechIcon({ name, className = "size-4" }: { name?: string; className?: string }) {
  const icon = name ? icons[name] : undefined;
  if (!icon) {
    if (name === "sql") return <Database className={className} aria-hidden strokeWidth={1.5} />;
    if (name === "vscode") return <Code2 className={className} aria-hidden strokeWidth={1.5} />;
    return name ? <Wrench className={className} aria-hidden strokeWidth={1.5} /> : null;
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d={icon.path} />
    </svg>
  );
}

/** Finds a logo key for a technology name used in project badges. */
export function techKey(name: string): string | undefined {
  const map: Record<string, string> = {
    React: "react", "React Native": "react", TypeScript: "typescript", JavaScript: "javascript", "Tailwind CSS": "tailwindcss",
    Vite: "vite", Electron: "electron", Python: "python", FastAPI: "fastapi", PostgreSQL: "postgresql", SQLite: "sqlite",
    OpenCV: "opencv", YOLO11: "ultralytics", Docker: "docker", "React Router": "reactrouter", PHP: "php", Laravel: "laravel",
    MySQL: "mysql", "Next.js": "nextdotjs", Expo: "expo", Supabase: "supabase", "TiDB Cloud": "tidb", Vercel: "vercel",
    Render: "render", "Node.js": "nodedotjs", HTML5: "html5", CSS3: "css", Git: "git", GitHub: "github", npm: "npm",
  };
  return map[name];
}
