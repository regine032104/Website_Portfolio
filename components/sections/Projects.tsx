"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projectFilters, projects } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectCard, type RepoMeta } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

export function Projects({ meta = {}, children }: { meta?: Record<string, RepoMeta>; children?: React.ReactNode }) {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.filters.includes(filter));
  const regularCount = filter === "All" ? list.length - 1 : list.length;
  const threeCols = regularCount >= 3;

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative border-b border-line pt-24 md:pt-32">
      <div className="container-x">
        <SectionHeading
          spacious
          index="05"
          label="Work"
          id="projects-title"
          title={
            <>
              Selected projects<span className="text-signal">.</span>
            </>
          }
          aside="Explore my academic and personal projects, showcasing my experience in project management, quality assurance, UI/UX design, and frontend development."
        />

        <div role="group" aria-label="Filter projects by category" className="mb-10 flex flex-wrap gap-2">
          {projectFilters.map((f) => {
            const count = f === "All" ? projects.length : projects.filter((p) => p.filters.includes(f)).length;
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f)}
                className={cn(
                  "relative rounded-full border px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors",
                  active ? "border-fg text-bg" : "border-line text-muted hover:border-line-strong hover:text-fg",
                )}
              >
                {active ? <motion.span layoutId="filter-pill" className="absolute inset-0 -z-0 rounded-full bg-fg" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} /> : null}
                <span className="relative">
                  {f} <span className={active ? "text-bg/60" : "text-muted/70"}>{count}</span>
                </span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {list.length} project{list.length === 1 ? "" : "s"}
          {filter === "All" ? "" : ` in ${filter}`}.
        </p>

        {/* Three columns only when there are enough regular cards to fill a row; otherwise two, so no gap is left. */}
        <motion.div layout className={cn("grid gap-5 md:grid-cols-2", threeCols && "lg:grid-cols-3")}>
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => {
              const featured = filter === "All" && i === 0;
              return (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className={featured ? cn("md:col-span-2", threeCols && "lg:col-span-3") : undefined}
                >
                  <Reveal delay={featured ? 0 : (i % 2) * 0.1} y={40} className="h-full">
                    <ProjectCard project={p} meta={meta[p.repoName]} featured={featured} />
                  </Reveal>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {children}
      </div>
    </section>
  );
}
