import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HomeHero } from "@/components/home-hero";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { featuredProjects } from "@/data/projects";
import { skillGroups } from "@/data/skills";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="section">
        <div className="container">
          <div className="intro-grid">
            <div><span className="intro-label">01 / THE APPROACH</span></div>
            <div>
              <p className="intro-copy">
                I work across <strong>AI engineering, business intelligence, and full-stack development</strong> — connecting technical execution with the needs of real teams. My focus is not technology for its own sake; it&apos;s building systems that make information more useful and work more effective.
              </p>
              <Link href="/about" className="text-link">More about me <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="02 / SELECTED EXPERIENCE" title="Turning complexity into clarity." description="A few measurable details from my professional experience and current learning journey." />
          <div className="metrics-grid">
            <div className="metric"><strong>AED 4M+</strong><span>Clinical revenue data supported</span></div>
            <div className="metric"><strong>4</strong><span>Clinic branches covered</span></div>
            <div className="metric"><strong>14</strong><span>REST endpoints in InsightFlow AI</span></div>
            <div className="metric"><strong>MS AI</strong><span>Currently pursuing at FAST-NUCES</span></div>
          </div>
          <p className="small-note">Experience figures are based on work and project details in my CV; they are not claims of independently generated business outcomes.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="03 / SELECTED WORK" title="Projects built to solve practical problems." description="A selection of software, analytics, and applied AI work. Open a case study to explore the challenge, implementation, and technical decisions." />
          <div className="project-grid">
            {featuredProjects.slice(0, 4).map((project, index) => <ProjectCard key={project.slug} project={project} index={index} />)}
          </div>
          <Link href="/projects" className="text-link">Explore all projects <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="04 / CAPABILITIES" title="Where I can contribute." description="A practical combination of engineering, analytics, and automation skills." />
          <div className="capability-grid">
            <article className="capability-card"><span className="capability-number">01 / AI</span><h3>AI & workflow automation</h3><p>LLM-powered applications, RAG pipelines, agent workflows, and integrations that connect AI capabilities to useful tasks.</p></article>
            <article className="capability-card"><span className="capability-number">02 / DATA</span><h3>Business intelligence</h3><p>SQL analysis, Power BI dashboards, KPI reporting, and data workflows that help teams understand operational performance.</p></article>
            <article className="capability-card"><span className="capability-number">03 / SOFTWARE</span><h3>Full-stack development</h3><p>Responsive web applications, backend APIs, database-backed workflows, and maintainable product experiences.</p></article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="05 / TOOLKIT" title="Tools I work with." description="A snapshot of the technologies I have used across projects, study, and professional experience." />
          <div className="skill-groups">
            {skillGroups.slice(0, 4).map((group) => (
              <div className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div className="tag-list-large">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              </div>
            ))}
          </div>
          <Link href="/about" className="text-link">View full skill set <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div><span className="eyebrow">HAVE A CHALLENGE IN MIND?</span><h2>Let&apos;s make something useful.</h2></div>
            <Link href="/contact" className="button button-primary">Start a conversation <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
