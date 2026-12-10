import Reveal from "./Reveal";

export default function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <Reveal className="mb-12">
      <h2 className="text-4xl font-bold sm:text-5xl"><span className="grad-text">{title}</span></h2>
      {subtitle && <p className="mt-3 max-w-xl text-[var(--muted)]">{subtitle}</p>}
      <div className="grad-bg mt-4 h-1 w-16 rounded-full" />
    </Reveal>
  );
}
