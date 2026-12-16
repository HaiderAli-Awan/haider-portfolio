import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects", description: "Selected AI, business intelligence, and full-stack development projects by Haider Ali." };

export default function ProjectsPage() {
  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">PROJECTS / SELECTED WORK</span>
        <h1 className="page-title">Ideas made <em>tangible.</em></h1>
        <p className="page-intro">A collection of applications, analytics work, and applied AI explorations. Each project reflects a problem, a set of engineering decisions, and lessons learned through implementation.</p>
      </section>
      <section className="page-content container">
        <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}</div>
      </section>
    </>
  );
}
