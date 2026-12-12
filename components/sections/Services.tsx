"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { services } from "@/content/portfolio";
import { DotGlyph } from "@/components/ui/Glyphs";

const targets: Record<string, { href: string; label: string }> = {
  pm: { href: "/projects/tanaw", label: "See TANAW, where I lead the project" },
  qa: { href: "#skills", label: "See my quality assurance skills" },
  uiux: { href: "/projects/promise", label: "See Promise, where I designed the interface" },
  frontend: { href: "#projects", label: "See my frontend projects" },
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="liquid-bg noise relative isolate overflow-hidden py-24 md:py-32">
      {/* light streak */}
      <div className="signal-streak pointer-events-none absolute -right-1/4 top-0 h-px w-[140%] origin-right rotate-[14deg] opacity-80" aria-hidden />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg via-transparent to-bg" aria-hidden />

      <div className="container-x relative">
        <p className="eyebrow mb-5">
          <span className="text-signal">03</span> / What I do
        </p>
        <h2 id="services-title" className="display max-w-4xl text-[clamp(2.25rem,6vw,4.75rem)] font-light">
          From idea to interface<span className="text-accent">.</span>
        </h2>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <motion.article
              key={s.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="glass group relative flex min-h-[22rem] flex-col rounded-[22px] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-signal/50"
            >
              <span className="font-mono text-[0.65rem] text-muted">{s.code}</span>
              <DotGlyph kind={s.key} className="mt-6 size-14 text-fg transition-transform duration-700 group-hover:scale-110" />
              <h3 className="mt-12 min-h-[3.75rem] font-display text-2xl font-normal uppercase leading-tight tracking-tight">{s.title}</h3>
              <p className="mb-8 mt-3 text-sm leading-relaxed text-muted">{s.description}</p>
              <Link
                href={targets[s.key].href}
                aria-label={targets[s.key].label}
                className="mt-auto grid size-10 place-items-center rounded-full border border-line-strong transition-all duration-300 group-hover:border-signal group-hover:bg-signal group-hover:text-bg"
              >
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
