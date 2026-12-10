"use client";
import { motion } from "framer-motion";
import { Database, Layout, Server, Wrench, type LucideIcon } from "lucide-react";
import { learning, skillGroups } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const icons: Record<string, LucideIcon> = { Frontend: Layout, Backend: Server, Databases: Database, Tools: Wrench };

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-24">
      <SectionHeading title="Skills" subtitle="Technologies I use to build things." />
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((g, gi) => {
          const Icon = icons[g.title] ?? Wrench;
          return (
            <Reveal key={g.title} delay={gi * 0.08}>
              <div className="glass h-full p-6">
                <h3 className="mb-5 flex items-center gap-3 text-lg font-semibold">
                  <span className="grad-bg grid h-9 w-9 place-items-center rounded-lg text-white"><Icon size={18} /></span>{g.title}
                </h3>
                <ul className="space-y-4">
                  {g.items.map(([name, level]) => (
                    <li key={name}>
                      <div className="mb-1 flex justify-between text-sm"><span>{name}</span><span className="text-[var(--muted)]">{level}%</span></div>
                      <div className="h-2 overflow-hidden rounded-full bg-[var(--line)]" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-label={name}>
                        <motion.div className="grad-bg h-full rounded-full" initial={{ width: 0 }} whileInView={{ width: `${level}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
      <Reveal className="mt-10">
        <p className="mb-3 text-sm text-[var(--muted)]">Currently learning</p>
        <div className="flex flex-wrap gap-3">
          {learning.map((l) => <span key={l} className="glass px-4 py-2 text-sm">{l}</span>)}
        </div>
      </Reveal>
    </section>
  );
}
