"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Download, Mail } from "lucide-react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./Icons";

function useTyping(words: string[]) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i];
    const delay = !del && txt === w ? 1400 : del ? 40 : 80;
    const t = setTimeout(() => {
      if (!del && txt === w) setDel(true);
      else if (del && txt === "") { setDel(false); setI((i + 1) % words.length); }
      else setTxt(del ? w.slice(0, txt.length - 1) : w.slice(0, txt.length + 1));
    }, delay);
    return () => clearTimeout(t);
  }, [txt, del, i, words]);
  return txt;
}

const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

export default function Hero() {
  const typed = useTyping(site.roles);
  const social = "glass grid h-11 w-11 place-items-center rounded-full transition hover:-translate-y-1 hover:shadow-[0_0_24px_-4px_var(--a2)]";
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-24">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="blob left-[10%] top-[15%] h-72 w-72 bg-[var(--a1)]" aria-hidden="true" />
      <div className="blob bottom-[10%] right-[10%] h-80 w-80 bg-[var(--a2)]" style={{ animationDelay: "-6s" }} aria-hidden="true" />

      <motion.div className="relative z-10 max-w-3xl text-center" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.15 } } }}>
        <motion.p variants={item} className="text-[var(--muted)]">Hello, I’m</motion.p>
        <motion.h1 variants={item} className="mt-2 text-5xl font-bold leading-tight sm:text-7xl"><span className="grad-text">{site.name}</span></motion.h1>
        <motion.p variants={item} className="mt-4 h-9 text-2xl font-medium sm:text-3xl" aria-label={site.roles.join(", ")}>
          {typed}<span className="caret">|</span>
        </motion.p>
        <motion.p variants={item} className="mx-auto mt-5 max-w-xl text-[var(--muted)]">{site.tagline}</motion.p>
        <motion.div variants={item} className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="#projects" className="grad-bg rounded-full px-7 py-3 font-semibold text-white transition hover:scale-105 hover:shadow-[0_0_30px_-4px_var(--a1)]">View Projects</a>
          <a href={site.cv} download className="glass flex items-center gap-2 rounded-full px-7 py-3 font-semibold transition hover:scale-105"><Download size={18} />Download CV</a>
        </motion.div>
        <motion.div variants={item} className="mt-8 flex justify-center gap-3">
          <a className={social} href={`https://github.com/${site.github}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon className="h-5 w-5" /></a>
          <a className={social} href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon className="h-5 w-5" /></a>
          <a className={social} href={`mailto:${site.email}`} aria-label="Email"><Mail size={20} /></a>
        </motion.div>
      </motion.div>

      <motion.a href="#about" aria-label="Scroll down" className="absolute bottom-8 text-[var(--muted)]" animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
        <ArrowDown />
      </motion.a>
    </section>
  );
}
