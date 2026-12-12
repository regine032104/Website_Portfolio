"use client";

import { motion } from "motion/react";
import {
  Brain, ClipboardCheck, Clock, Code, Flag, Layers, MessageSquare, Network, PenTool, Puzzle, ScanSearch, Shuffle, Split,
  SquareKanban, SquareTerminal, Users, type LucideIcon,
} from "lucide-react";
import { deploymentPlatforms, mcpIntegrations, professionalSkills, projectTechnologies, technicalSkills, type SkillItem } from "@/content/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TechIcon } from "@/components/ui/TechIcon";

const groupIcons: Record<string, LucideIcon> = {
  code: Code, pen: PenTool, check: ClipboardCheck, kanban: SquareKanban, terminal: SquareTerminal, network: Network,
};
const softIcons: Record<string, LucideIcon> = {
  flag: Flag, users: Users, message: MessageSquare, puzzle: Puzzle, brain: Brain, clock: Clock, layers: Layers,
  shuffle: Shuffle, scan: ScanSearch, split: Split,
};

function Chip({ item, colored = false }: { item: SkillItem; colored?: boolean }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/40 px-3 py-1.5 text-[0.8rem] text-fg-soft transition-colors hover:border-signal/60 hover:text-fg">
      {item.icon ? <TechIcon name={item.icon} colored={colored} className={colored ? "size-4 shrink-0" : "size-3.5 shrink-0"} /> : <span className="size-1 rounded-full bg-signal" aria-hidden />}
      {item.name}
    </li>
  );
}

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative border-b border-line py-24 md:py-32">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Skills"
          id="skills-title"
          title={
            <>
              Technical skills<span className="text-signal">.</span>
            </>
          }
          aside="Grouped by discipline. No percentages — just the tools and practices I use."
        />

        {/* Personal technical skills */}
        <div className="surface grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {technicalSkills.map((g, i) => {
            const Icon = groupIcons[g.icon] ?? Code;
            return (
              <motion.div
                key={g.title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.7 }}
                className="group relative border-b border-r border-line p-6 transition-colors duration-500 hover:bg-bg-elev md:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-full border border-line-strong text-fg transition-colors group-hover:border-signal group-hover:text-signal">
                    <Icon className="size-4" strokeWidth={1.5} aria-hidden />
                  </span>
                  <span className="font-mono text-[0.65rem] text-muted">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 font-display text-xl uppercase tracking-tight">{g.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <Chip key={it.name} item={it} colored />
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* Professional skills */}
        <Reveal className="mt-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h3 className="display text-3xl font-light md:text-4xl">Professional skills</h3>
            <p className="eyebrow">How I work with people</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {professionalSkills.map((s) => {
              const Icon = softIcons[s.icon] ?? Flag;
              return (
                <li
                  key={s.name}
                  tabIndex={0}
                  className="surface group flex items-center gap-3 rounded-2xl border border-line p-4 outline-none transition-all duration-300 hover:-translate-y-0.5 hover:border-signal/60 hover:bg-signal-soft focus-visible:border-signal"
                >
                  <Icon className="size-4 shrink-0 text-muted transition-colors group-hover:text-signal group-focus-visible:text-signal" strokeWidth={1.5} aria-hidden />
                  <span className="text-sm">{s.name}</span>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Technologies across projects — clearly separated from personal skills */}
        <Reveal className="mt-20 grid gap-6 lg:grid-cols-3">
          <div className="surface rounded-[22px] border border-dashed border-line-strong p-6 md:p-8 lg:col-span-2">
            <p className="eyebrow">Project exposure</p>
            <h3 className="mt-3 font-display text-2xl uppercase tracking-tight">Technologies used across my projects</h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              These technologies appear in the projects I have worked on, including team projects where other members built parts of the system.
              They show what I have worked alongside — not a list of skills I claim to have mastered.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {projectTechnologies.map((t) => (
                <Chip key={t.name} item={t} colored />
              ))}
            </ul>
          </div>
          <div className="grid gap-6">
            <div className="surface rounded-[22px] border border-line p-6">
              <p className="eyebrow">Deployment platforms &amp; services</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {deploymentPlatforms.map((t) => (
                  <Chip key={t.name} item={t} colored />
                ))}
              </ul>
            </div>
            <div className="surface rounded-[22px] border border-line p-6">
              <p className="eyebrow">MCP integrations</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {mcpIntegrations.map((t) => (
                  <Chip key={t.name} item={t} colored />
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
