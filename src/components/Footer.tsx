import { site } from "@/data/site";
import { connection } from "next/server";
import { GithubIcon, LinkedinIcon } from "./Icons";

export default async function Footer() {
  await connection();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--line)] px-4 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-[var(--muted)] sm:flex-row">
        <p>© {year} {site.name}. All rights reserved.</p>
        <div className="flex gap-4">
          <a href={`https://github.com/${site.github}`} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GithubIcon className="h-5 w-5" /></a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedinIcon className="h-5 w-5" /></a>
        </div>
      </div>
    </footer>
  );
}
