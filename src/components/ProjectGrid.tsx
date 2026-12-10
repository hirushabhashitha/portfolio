"use client";
import { useState } from "react";
import { ExternalLink, Star } from "lucide-react";
import type { Project } from "@/lib/github";
import { GithubIcon } from "./Icons";
import Reveal from "./Reveal";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const langs = ["All", ...Array.from(new Set(projects.map((p) => p.language).filter(Boolean) as string[]))];
  const [lang, setLang] = useState("All");
  const shown = projects.filter((p) => lang === "All" || p.language === lang);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter by language">
        {langs.map((l) => (
          <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${lang === l ? "grad-bg border-transparent text-white" : "border-[var(--line)] text-[var(--muted)] hover:text-[var(--fg)]"}`}>{l}</button>
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <Reveal key={p.name} delay={(i % 3) * 0.08}>
            <article className="glass group flex h-full flex-col p-6 transition duration-300 hover:-translate-y-2 hover:shadow-[0_0_40px_-10px_var(--a1)]">
              <h3 className="text-xl font-semibold group-hover:text-[var(--a2)]">{p.name.replace(/[-_]/g, " ")}</h3>
              <p className="mt-2 flex-1 text-sm text-[var(--muted)]">{p.description}</p>
              {p.topics.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.topics.slice(0, 4).map((t) => <span key={t} className="rounded-full bg-[var(--line)] px-2.5 py-0.5 text-xs">{t}</span>)}
                </div>
              )}
              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="flex items-center gap-4 text-[var(--muted)]">
                  {p.language && <span>{p.language}</span>}
                  <span className="flex items-center gap-1"><Star size={14} />{p.stars}</span>
                </span>
                <span className="flex gap-3">
                  <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on GitHub`} className="hover:text-[var(--a2)]"><GithubIcon className="h-5 w-5" /></a>
                  {p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} live demo`} className="hover:text-[var(--a2)]"><ExternalLink size={18} /></a>}
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
