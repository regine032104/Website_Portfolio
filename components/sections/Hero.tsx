"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/content/portfolio";
import { DotMatrix } from "@/components/ui/DotMatrix";
import { DotDigits } from "@/components/ui/DotDigits";
import { BtnIcon, LinkButton } from "@/components/ui/LinkButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero({ publicRepos }: { publicRepos: number | null }) {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-24 md:pt-28">
      {/* Background: hairline grid fading out, warm red glow behind the portrait */}
      <div className="hairline-grid absolute inset-0 -z-10 [mask-image:radial-gradient(80%_70%_at_30%_30%,black,transparent)] opacity-60" aria-hidden />
      <div className="absolute right-[-10%] top-[10%] -z-10 size-[42rem] rounded-full bg-accent/20 blur-[120px] dark:bg-accent/25" aria-hidden />

      <div className="container-x grid gap-12 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        {/* Copy */}
        <div className="relative z-10 flex flex-col lg:col-span-7 lg:pt-6">
          <DotMatrix className="w-[clamp(7.5rem,18vw,12rem)] text-fg" />

          <motion.p
            className="eyebrow mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            BS Information Technology <span className="text-signal">/</span> {profile.universityShort}
          </motion.p>

          <h1 id="hero-title" className="mt-5">
            <motion.span
              className="block font-mono text-sm uppercase tracking-[0.3em] text-muted"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.7, ease }}
            >
              Hi, I&apos;m
            </motion.span>
            <span className="display mt-3 block text-[clamp(3.1rem,9.5vw,7.5rem)] font-light">
              {["Regine", "Javier."].map((w, i) => (
                <span key={w} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block"
                    initial={{ y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.65 + i * 0.12, duration: 1, ease }}
                  >
                    {w}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, ease }}>
            <p className="mt-6 text-lg text-fg-soft md:text-xl">{profile.degree}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Professional focus">
              {profile.focus.map((f) => (
                <li key={f} className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">{profile.heroDescription}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <LinkButton href="#projects" variant="signal">
                View my projects
                <BtnIcon>
                  <ArrowRight className="size-3.5" aria-hidden />
                </BtnIcon>
              </LinkButton>
              <LinkButton href={profile.cv.file} download={profile.cv.downloadName} variant="ghost">
                <BtnIcon className="-ml-2 mr-0">
                  <ArrowDownToLine className="size-3.5" aria-hidden />
                </BtnIcon>
                Download CV
              </LinkButton>
              <LinkButton href="#contact" variant="plain" className="px-3">
                Contact me <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </LinkButton>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="grid size-10 place-items-center rounded-full border border-line-strong transition-all hover:-translate-y-0.5 hover:border-signal hover:text-signal">
                <GitHubIcon />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" className="grid size-10 place-items-center rounded-full border border-line-strong transition-all hover:-translate-y-0.5 hover:border-signal hover:text-signal">
                <LinkedInIcon />
              </a>
              <span className="ml-2 inline-flex items-center gap-1.5 text-sm text-muted">
                <MapPin className="size-3.5" aria-hidden /> {profile.location}
              </span>
            </div>
          </motion.div>
        </div>

        {/* Portrait composition */}
        <motion.div
          className="relative lg:col-span-5"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 1.2, ease }}
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:ml-auto lg:mr-0">
            <div className="noise absolute inset-0 overflow-hidden rounded-[28px] border border-line bg-bg-sunken shadow-[var(--shadow)]">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 90vw"
                quality={90}
                className="object-cover object-[50%_30%]"
              />
              {/* Rim-light treatment: keeps the face natural and tints the backdrop, like the reference's red edge light */}
              <div
                className="absolute inset-0 mix-blend-multiply"
                style={{ background: "radial-gradient(80% 70% at 50% 40%, #fff 0%, #fff 48%, var(--portrait-edge) 110%)" }}
                aria-hidden
              />
              <div className="absolute inset-0 mix-blend-multiply dark:hidden" style={{ background: "linear-gradient(115deg, transparent 60%, rgb(229 53 42 / 0.16) 100%)" }} aria-hidden />
              <div className="absolute inset-0 hidden mix-blend-multiply dark:block" style={{ background: "linear-gradient(115deg, transparent 58%, rgb(255 61 48 / 0.45) 100%)" }} aria-hidden />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/90 to-transparent" aria-hidden />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-white/10 to-transparent" aria-hidden />

              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">Profile</p>
                  <p className="font-display text-lg font-medium uppercase tracking-wide">{profile.name}</p>
                </div>
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">BSIT · PUP SPC</p>
              </div>
            </div>

            {/* HUD corner ticks */}
            {["left-0 top-0 border-l border-t", "right-0 top-0 border-r border-t", "left-0 bottom-0 border-l border-b", "right-0 bottom-0 border-r border-b"].map((c) => (
              <span key={c} className={`absolute -m-3 size-5 border-signal ${c}`} aria-hidden />
            ))}

            {/* Floating readouts: real data only */}
            <motion.div
              className="glass !bg-bg/75 absolute -left-4 top-10 w-40 rounded-2xl p-4 shadow-[var(--shadow)] sm:-left-10"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.8, ease }}
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">Public repos</p>
                <GitHubIcon className="size-3 text-muted" />
              </div>
              {publicRepos !== null ? (
                <DotDigits value={String(publicRepos).padStart(2, "0")} label={`${publicRepos} public repositories on GitHub`} className="mt-3 h-7 text-fg" />
              ) : (
                <p className="mt-3 font-mono text-xs text-muted">See GitHub</p>
              )}
              <div className="mt-3 flex h-3 items-end gap-[3px]" aria-hidden>
                {Array.from({ length: 18 }).map((_, i) => (
                  <span key={i} className={`w-px flex-1 ${i === 12 ? "h-full bg-signal" : "h-1.5 bg-line-strong"}`} />
                ))}
              </div>
            </motion.div>

            <motion.div
              className="glass !bg-bg/75 absolute -right-3 bottom-24 w-48 rounded-2xl p-4 shadow-[var(--shadow)] sm:-right-8"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4, duration: 0.8, ease }}
            >
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">Status</p>
              <p className="mt-2 flex items-start gap-2 text-sm leading-snug">
                <span className="relative mt-1.5 inline-flex size-2 shrink-0">
                  <span className="absolute inline-flex size-full animate-pulse-dot rounded-full bg-signal" />
                </span>
                {profile.availability}
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Spec strip of focus areas */}
      <div className="border-y border-line">
        <ul className="container-x grid grid-cols-2 md:grid-cols-4">
          {profile.focus.map((f, i) => (
            <li key={f} className={`flex items-center gap-3 py-5 ${i % 2 === 1 ? "border-l border-line pl-4 md:pl-6" : ""} ${i >= 2 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l md:pl-6" : ""}`}>
              <span className="font-mono text-[0.65rem] text-signal">0{i + 1}</span>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-fg-soft">{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
