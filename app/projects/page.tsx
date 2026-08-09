import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/cards";
import { SectionHeader } from "@/components/section-header";

export const metadata: Metadata = { title: "Projects / Portfolio", description: "Placeholder portfolio cards for educational, ICT, furniture, garments, stationery, packaging, and institutional supply." };

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-14">
      <SectionHeader title="Projects / Portfolio" subtitle="Placeholder projects only — replace with verified client projects and approved visuals." />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{projects.map((project, i) => <ProjectCard key={i} project={project} />)}</div>
    </section>
  );
}
