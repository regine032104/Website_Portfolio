"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { profile } from "@/content/portfolio";
import { DotMatrix } from "@/components/ui/DotMatrix";
import { DotDigits } from "@/components/ui/DotDigits";
import { BtnIcon, LinkButton } from "@/components/ui/LinkButton";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import styles from "./Hero.module.css";

const ease = [0.22, 1, 0.36, 1] as const;

function PortraitPhoto({ hidden = false }: { hidden?: boolean }) {
  return (
    <span className={styles.cutout} data-hidden={hidden}>
      <span className={styles.photo}>
        <Image src={profile.portrait} alt={`Portrait of ${profile.name}`} fill unoptimized loading="eager" fetchPriority="high" />
        <Image src={profile.portraitHair} alt="" className={styles.hair} fill unoptimized loading="eager" draggable={false} />
        <span className={styles.sheen} style={{ maskImage: `url(${profile.portraitHair})` }} aria-hidden />
      </span>
    </span>
  );
}

function HeroVisual({ mode }: { mode: "photo" | "avatar" | "hover" }) {
  const [greeting, setGreeting] = useState(false);
  const [wave, setWave] = useState(0);
  const [hovering, setHovering] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (mode === "photo") return <PortraitPhoto />;

  // Keep the avatar visible under the pointer even after the greeting ends.
  const showAvatar = mode === "avatar" || hovering || greeting;
  const message = `Hi, I’m ${profile.firstName}!`;

  function greet() {
    window.clearTimeout(timer.current);
    // Restart the wave only on entry. Let it finish while the avatar fades out.
    setWave((previous) => previous + 1);
    setGreeting(true);
    timer.current = window.setTimeout(() => setGreeting(false), 2800);
  }

  return (
    <button
      type="button"
      className={styles.avatar}
      data-mode={mode}
      aria-label={`Say hello to ${profile.firstName}`}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        setHovering(true);
        greet();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        setHovering(false);
        setGreeting(false);
      }}
      onClick={(event) => {
        // A mouse click follows hover. Touch and keyboard activation stand alone.
        if (!hovering || event.detail === 0) greet();
      }}
    >
      {mode === "hover" && <PortraitPhoto hidden={showAvatar} />}
      <span className={styles.cutout} data-hidden={!showAvatar}>
        <Image src={profile.avatar} alt="" className={styles.body} fill unoptimized loading="eager" fetchPriority="high" draggable={false} />
        <span
          key={wave}
          aria-hidden
          className={styles.hand}
          data-waving={wave > 0}
          style={{ backgroundImage: `url(${profile.avatar})` }}
        />
      </span>
      <span aria-hidden className={styles.bubble} data-hidden={!greeting}>{message}</span>
      <span role="status" className="sr-only">{greeting && message}</span>
    </button>
  );
}

export function Hero({ publicRepos }: { publicRepos: number | null }) {
  return (
    <section id="home" aria-labelledby="hero-title" className={`${styles.hero} relative isolate pt-16 md:pt-[4.5rem]`}>
      <div className="hairline-grid absolute inset-0 -z-10 [mask-image:radial-gradient(80%_70%_at_30%_30%,black,transparent)] opacity-60" aria-hidden />

      <div className={`${styles.layout} container-x`}>
        {/* Copy */}
        <div className={styles.brand}>
          <DotMatrix className="w-14 shrink-0 text-signal lg:w-[clamp(5rem,10svh,7rem)]" />

          <motion.p
            className="eyebrow"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            BS Information Technology <span className="whitespace-nowrap"><span className="text-signal">/</span> {profile.universityShort}</span>
          </motion.p>
        </div>

        <h1 id="hero-title" className={styles.title}>
          <motion.span
            className="block font-mono text-sm uppercase tracking-[0.3em] text-muted"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease }}
          >
            Hi, I&apos;m
          </motion.span>
          <span className={`${styles.name} display mt-2 block font-light`}>
            {["Regine", "Javier"].map((w, i) => (
              <span key={w} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.65 + i * 0.12, duration: 1, ease }}
                >
                  {w}{i === 1 && <span className="text-accent">.</span>}
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.div className={styles.intro} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, ease }}>
          <p className="text-lg leading-snug text-fg-soft md:text-xl">{profile.degree}</p>
          <ul className={`${styles.chips} flex-wrap gap-2`} aria-label="Professional focus">
            {profile.focus.map((f) => (
              <li key={f} className="rounded-full border border-line px-3 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-muted">
                {f}
              </li>
            ))}
          </ul>
          <p className="max-w-xl text-base leading-normal text-muted md:leading-relaxed">{profile.heroDescription}</p>

          <div className={styles.actions}>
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
            <div className={styles.socials}>
              <a href={profile.links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)" className="grid size-10 place-items-center rounded-full border border-line-strong transition-all hover:-translate-y-0.5 hover:border-signal hover:text-signal">
                <GitHubIcon />
              </a>
              <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)" className="grid size-10 place-items-center rounded-full border border-line-strong transition-all hover:-translate-y-0.5 hover:border-signal hover:text-signal">
                <LinkedInIcon />
              </a>
              <span className="inline-flex items-center gap-1.5 text-sm text-muted" title={profile.location}>
                <MapPin className="size-3.5 shrink-0" aria-hidden />
                <span className="sm:hidden">{profile.locationShort}</span>
                <span className="hidden sm:inline">{profile.location}</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Portrait composition */}
        <div className={styles.composition}>
          <motion.div
            className={styles.portrait}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1.2, ease }}
          >
            <HeroVisual mode={profile.heroVisual} />
          </motion.div>

          {/* Floating readouts: real data only */}
          <div className={styles.metrics}>
            <motion.div
              className={`${styles.readout} glass lg:absolute lg:-left-10 lg:top-5 lg:w-36 lg:p-4`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.8, ease }}
            >
              <div className="flex items-center justify-between">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-muted sm:tracking-[0.2em]">Public repos</p>
                <GitHubIcon className="hidden size-3 text-muted lg:block" />
              </div>
              {publicRepos !== null ? (
                <DotDigits value={String(publicRepos).padStart(2, "0")} label={`${publicRepos} public repositories on GitHub`} className="h-4 shrink-0 text-fg lg:mt-3 lg:h-7" />
              ) : (
                <p className="font-mono text-xs text-muted lg:mt-3">See GitHub</p>
              )}
              <div className="mt-3 hidden h-3 items-end gap-[3px] lg:flex" aria-hidden>
                {Array.from({ length: 18 }).map((_, i) => (
                  <span key={i} className={`w-px flex-1 ${i === 12 ? "h-full bg-signal" : "h-1.5 bg-line-strong"}`} />
                ))}
              </div>
            </motion.div>

            <motion.div
              className={`${styles.readout} glass lg:absolute lg:-right-8 lg:bottom-9 lg:w-48 lg:p-4`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.4, duration: 0.8, ease }}
            >
              <p className="hidden font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted lg:block">Status</p>
              <p className="flex items-start gap-2 text-[0.8rem] leading-snug lg:mt-2 lg:text-sm">
                <span className="relative mt-1.5 inline-flex size-2 shrink-0">
                  <span className="absolute inline-flex size-full animate-pulse-dot rounded-full bg-signal" />
                </span>
                {profile.availability}
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Spec strip of focus areas */}
      <div className="border-y border-line">
        <ul className="container-x grid grid-cols-2 md:grid-cols-4">
          {profile.focus.map((f, i) => (
            <li key={f} className={`flex items-center gap-2 py-2 lg:gap-3 lg:py-4 ${i % 2 === 1 ? "border-l border-line pl-3 md:pl-6" : ""} ${i >= 2 ? "border-t border-line md:border-t-0" : ""} ${i === 2 ? "md:border-l md:pl-6" : ""}`}>
              <span className="font-mono text-[0.65rem] text-signal">0{i + 1}</span>
              <span className="font-mono text-[0.68rem] uppercase tracking-[0.14em] text-fg-soft">{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
