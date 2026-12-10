"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { animate, useInView } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { education, site, stats } from "@/data/site";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{n}+</span>;
}

export default function About() {
  const [broken, setBroken] = useState(false);
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24">
      <SectionHeading title="About me" subtitle="A little about who I am and where I study." />
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <Reveal className="relative mx-auto h-60 w-60">
            <div className="grad-bg absolute inset-0 rounded-full opacity-60 blur-2xl" aria-hidden="true" />
            <div className="grad-bg relative h-full w-full rounded-full p-1">
              {broken ? (
                <div className="grid h-full w-full place-items-center rounded-full bg-[var(--bg)] text-6xl font-bold"><span className="grad-text">{site.initials}</span></div>
              ) : (
                <Image src="/profile.jpg" alt={`Portrait of ${site.name}`} width={240} height={240} onError={() => setBroken(true)} className="h-full w-full rounded-full object-cover" />
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 space-y-4 text-[var(--muted)]">
            {site.story.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal delay={0.2} className="mt-8 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="glass p-4 text-center">
                <div className="grad-text text-3xl font-bold"><Counter to={s.value} /></div>
                <div className="mt-1 text-xs text-[var(--muted)]">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <ol className="relative space-y-8 border-l border-[var(--line)] pl-8" aria-label="Education timeline">
          {education.map((e, i) => (
            <li key={e.school} className="relative list-none">
              <span className="grad-bg absolute -left-[46px] top-1 grid h-8 w-8 place-items-center rounded-full text-white"><GraduationCap size={16} /></span>
              <Reveal delay={i * 0.15}>
                <div className="glass p-5">
                  <p className="text-sm text-[var(--muted)]">{e.period}</p>
                  <h3 className="mt-1 text-lg font-semibold">{e.degree}</h3>
                  <p className="text-[var(--a2)]">{e.school}</p>
                  {e.gpa && <p className="mt-2 text-sm">{e.gpa}</p>}
                  {e.modules.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {e.modules.map((m) => <span key={m} className="rounded-full border border-[var(--line)] px-3 py-1 text-xs">{m}</span>)}
                    </div>
                  )}
                  {e.achievements.length > 0 && <p className="mt-3 text-sm text-[var(--muted)]">{e.achievements.join(" · ")}</p>}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
