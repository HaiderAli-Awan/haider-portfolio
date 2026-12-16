import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { skillGroups } from "@/data/skills";
import { education, certifications } from "@/data/experience";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">ABOUT / THE PERSON BEHIND THE WORK</span>
        <h1 className="page-title">Business context.<br /><em>Engineering mindset.</em></h1>
        <p className="page-intro">I&apos;m Haider Ali, a technology professional working across AI engineering, business intelligence, and full-stack development. I enjoy understanding a problem end-to-end and building a practical solution around it.</p>
      </section>
      <section className="page-content container">
        <div className="prose-card">
          <p>My experience spans business reporting, data analysis, SEO analytics, cybersecurity monitoring, and web application development. In a healthcare reporting role, I worked with clinical revenue data across four branches, using SQL, Azure, Bitrix CRM, Excel, and Power BI to support reporting and performance visibility.</p>
          <p>Alongside professional work, I build full-stack applications and explore applied AI systems — including retrieval-augmented generation, stateful agent workflows, and tool integrations. I am currently pursuing an MS in Artificial Intelligence at FAST-NUCES.</p>
          <p>I value clear communication, thoughtful engineering decisions, maintainable code, and technology that serves a real purpose.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="EDUCATION" title="Learning is part of the work." />
          <div className="timeline">
            {education.map((item) => <div className="timeline-item" key={item.qualification}><span className="eyebrow">{item.period}</span><h3>{item.qualification}</h3><p>{item.institution}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="TECHNICAL TOOLKIT" title="A broad, practical foundation." />
          <div className="skill-groups">
            {skillGroups.map((group) => <div className="skill-group" key={group.title}><h3>{group.title}</h3><div className="tag-list-large">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="CERTIFICATIONS" title="Structured learning." />
          <ul className="cert-list">{certifications.map((cert) => <li key={cert}>{cert}</li>)}</ul>
        </div>
      </section>
    </>
  );
}
