import { getProjects } from "@/lib/github";
import SectionHeading from "./SectionHeading";
import ProjectGrid from "./ProjectGrid";

export default async function Projects() {
  const projects = await getProjects();
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 py-24">
      <SectionHeading title="Projects" subtitle="Live from my GitHub. Updated every hour." />
      <ProjectGrid projects={projects} />
    </section>
  );
}
