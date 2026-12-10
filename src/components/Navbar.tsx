"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks, site } from "@/data/site";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  return (
    <header className={`fixed inset-x-0 top-1 z-50 transition-all duration-300 ${scrolled ? "py-1" : "py-3"}`}>
      <div className="mx-auto max-w-6xl px-4">
        <nav aria-label="Main" className={`glass flex items-center justify-between px-5 transition-all ${scrolled ? "py-2 shadow-xl" : "py-3"}`}>
          <a href="#home" className="grad-text text-xl font-bold">{site.initials}</a>
          <ul className="hidden items-center gap-7 md:flex">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className={`group relative py-1 text-sm font-medium ${active === l.id ? "" : "text-[var(--muted)]"}`}>
                  {l.label}
                  <span className={`grad-bg absolute -bottom-0.5 left-0 h-0.5 transition-all duration-300 ${active === l.id ? "w-full" : "w-0 group-hover:w-full"}`} />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button className="glass grid h-9 w-9 place-items-center rounded-full md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={18} /></button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 bg-black/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} />
            <motion.aside className="fixed inset-y-0 right-0 flex w-64 flex-col gap-2 border-l border-[var(--line)] bg-[var(--bg)] p-6"
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 260 }}>
              <button className="mb-6 self-end" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
              {navLinks.map((l) => (
                <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-3 text-lg font-medium ${active === l.id ? "grad-text" : "text-[var(--muted)]"}`}>{l.label}</a>
              ))}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
