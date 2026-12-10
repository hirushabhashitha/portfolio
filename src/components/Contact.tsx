"use client";
import { useState } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./Icons";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

type Errors = { name?: string; email?: string; message?: string };

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [err, setErr] = useState("");

  const validate = () => {
    const e: Errors = {};
    if (form.name.trim().length < 2) e.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (form.message.trim().length < 10) e.message = "Write at least 10 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("ok");
      setForm({ name: "", email: "", message: "" });
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong.");
      setStatus("error");
    }
  };

  const field = "w-full rounded-xl border border-[var(--line)] bg-transparent px-4 py-3 outline-none transition focus:border-[var(--a2)]";
  const info = "flex items-center gap-3 text-[var(--muted)] transition hover:text-[var(--fg)]";

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-24">
      <SectionHeading title="Contact" subtitle="Open to internships, freelance work and collaborations." />
      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="space-y-5 md:col-span-2">
          <a className={info} href={`mailto:${site.email}`}><Mail size={20} />{site.email}</a>
          <a className={info} href={site.linkedin} target="_blank" rel="noopener noreferrer"><LinkedinIcon className="h-5 w-5" />LinkedIn</a>
          <a className={info} href={`https://github.com/${site.github}`} target="_blank" rel="noopener noreferrer"><GithubIcon className="h-5 w-5" />GitHub</a>
          <p className="flex items-center gap-3 text-[var(--muted)]"><MapPin size={20} />{site.location}</p>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-3">
          <form onSubmit={submit} noValidate className="glass space-y-5 p-6">
            <div>
              <label htmlFor="name" className="mb-1 block text-sm">Name</label>
              <input id="name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} aria-invalid={!!errors.name} />
              {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm">Email</label>
              <input id="email" type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} aria-invalid={!!errors.email} />
              {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm">Message</label>
              <textarea id="message" rows={5} className={field} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} aria-invalid={!!errors.message} />
              {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message}</p>}
            </div>
            <button disabled={status === "sending"} className="grad-bg flex items-center gap-2 rounded-full px-7 py-3 font-semibold text-white transition hover:scale-105 disabled:opacity-60">
              <Send size={18} />{status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === "ok" && <span className="text-emerald-400">Message sent. I’ll reply soon.</span>}
              {status === "error" && <span className="text-red-400">{err}</span>}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
