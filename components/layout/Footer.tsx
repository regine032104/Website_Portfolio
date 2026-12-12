import { ArrowUp, Mail } from "lucide-react";
import { navLinks, profile } from "@/content/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_auto]">
        <div>
          <p className="font-display text-xl font-medium uppercase tracking-[0.16em]">{profile.name}</p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{profile.focusLine}</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-signal">{profile.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Quick links</p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`/#${l.id}`} className="text-muted transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <p className="eyebrow">Connect</p>
          <div className="flex gap-2">
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-signal hover:text-signal">
              <GitHubIcon />
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-signal hover:text-signal">
              <LinkedInIcon />
            </a>
            <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-signal hover:text-signal">
              <Mail className="size-4" aria-hidden strokeWidth={1.6} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
            © {year} {profile.name}. All rights reserved.
          </p>
          <a href="#main" className="group inline-flex items-center gap-3 font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted transition-colors hover:text-fg">
            Back to top
            <span className="grid size-8 place-items-center rounded-full border border-line-strong transition-all group-hover:-translate-y-0.5 group-hover:border-signal group-hover:text-signal">
              <ArrowUp className="size-3.5" aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
