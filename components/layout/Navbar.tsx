"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownToLine, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, profile } from "@/content/portfolio";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view.
  useEffect(() => {
    if (!onHome) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current: string = navLinks[0].id;
      for (const l of navLinks) {
        const el = document.getElementById(l.id);
        if (el?.getClientRects().length && el.getBoundingClientRect().top <= line) current = l.id;
      }
      // At the very bottom, the last section is the one being read.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = navLinks[navLinks.length - 1].id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    // Streaming the hero and project list can move sections without a scroll.
    const observer = new ResizeObserver(onScroll);
    observer.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [onHome]);

  // Close the mobile menu with Escape; lock scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled || open
          ? "border-b border-line bg-bg/80 backdrop-blur-xl"
          : "border-b border-white/70 bg-white/35 backdrop-blur-xl dark:border-transparent dark:bg-transparent dark:backdrop-blur-none",
      )}
    >
      <nav aria-label="Main" className="container-x flex h-16 items-center gap-3 md:h-[4.5rem] xl:gap-6">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${profile.name} — home`} onClick={() => setOpen(false)}>
          <span className="grid size-8 shrink-0 grid-cols-3 gap-[3px] p-1" aria-hidden>
            {[1, 1, 0, 1, 0, 1, 1, 1, 1].map((on, i) => (
              <span key={i} className={cn("rounded-full transition-colors", on ? "bg-fg group-hover:bg-signal" : "bg-line-strong")} />
            ))}
          </span>
          <span className="whitespace-nowrap font-display text-xs font-medium uppercase tracking-[0.14em] min-[360px]:text-[0.95rem] xl:tracking-[0.18em]">{profile.name}</span>
        </Link>

        <span className="hidden h-6 w-px bg-line lg:block" aria-hidden />

        <ul className="hidden flex-1 items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={href(l.id)}
                aria-current={onHome && active === l.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-1.5 py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] transition-colors xl:px-3 xl:tracking-[0.16em]",
                  onHome && active === l.id ? "text-fg" : "text-muted hover:text-fg",
                )}
              >
                {onHome && active === l.id ? (
                  <motion.span layoutId="nav-dot" className="absolute left-1/2 top-0.5 size-1 -translate-x-1/2 rounded-full bg-signal" />
                ) : null}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ThemeToggle />
          <a
            href={profile.cv.file}
            download={profile.cv.downloadName}
            className="hidden items-center gap-3 rounded-full btn-signal py-1.5 pl-4 pr-1.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] transition-colors sm:inline-flex"
          >
            Download CV
            <span className="btn-icon grid size-6 place-items-center rounded-full border">
              <ArrowDownToLine className="size-3.5" aria-hidden />
            </span>
          </a>
          <button
            type="button"
            className="grid size-9 place-items-center rounded-full border border-line-strong lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-4" aria-hidden /> : <Menu className="size-4" aria-hidden />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg lg:hidden"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="container-x flex flex-col py-6">
              {navLinks.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i }}>
                  <a
                    href={href(l.id)}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b border-line py-4 font-display text-3xl font-light uppercase"
                  >
                    <span className="font-mono text-xs text-signal">{l.index}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-x flex flex-wrap items-center gap-3 pb-10">
              <a href={profile.cv.file} download={profile.cv.downloadName} className="inline-flex items-center gap-2 rounded-full btn-signal px-4 py-2 font-mono text-xs uppercase tracking-[0.16em]">
                <ArrowDownToLine className="size-3.5" aria-hidden /> Download CV
              </a>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="grid size-10 place-items-center rounded-full border border-line-strong">
                <GitHubIcon />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="grid size-10 place-items-center rounded-full border border-line-strong">
                <LinkedInIcon />
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
