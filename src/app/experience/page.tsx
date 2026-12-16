import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { experience, education } from "@/data/experience";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">EXPERIENCE / EDUCATION</span>
        <h1 className="page-title">The path behind<br /><em>the practice.</em></h1>
        <p className="page-intro">Professional experience across business intelligence, analytics, cybersecurity, and software — supported by ongoing study in artificial intelligence.</p>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="PROFESSIONAL EXPERIENCE" title="Work and contributions." />
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={item.organization}>
                <span className="eyebrow">{item.period} · {item.location}</span>
                <h3>{item.role}</h3><p><strong>{item.organization}</strong></p>
                <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="EDUCATION" title="Academic foundation." />
          <div className="timeline">
            {education.map((item) => <div className="timeline-item" key={item.qualification}><span className="eyebrow">{item.period}</span><h3>{item.qualification}</h3><p>{item.institution}</p></div>)}
          </div>
        </div>
      </section>
    </>
  );
}
