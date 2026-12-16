import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <div className={`project-art project-art-${(index % 4) + 1}`}>
        <span className="project-index">0{index + 1} / SELECTED WORK</span>
        <div className="project-art-mark">{project.name.split(" ").map((part) => part[0]).join("").slice(0, 3)}</div>
        <span className="project-art-category">{project.category}</span>
      </div>
      <div className="project-card-content">
        <div className="project-card-top">
          <div>
            <span className="eyebrow">{project.category}</span>
            <h3>{project.name}</h3>
          </div>
          <span className="status-dot" title={project.status} />
        </div>
        <p>{project.summary}</p>
        <div className="tag-list">{project.stack.slice(0, 4).map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="project-links">
          <Link href={`/projects/${project.slug}`}>View case study <ArrowUpRight size={15} /></Link>
          {project.repository && <a href={project.repository} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub repository`}><Github size={16} /></a>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`${project.name} live website`}><ArrowUpRight size={16} /></a>}
        </div>
      </div>
    </article>
  );
}
