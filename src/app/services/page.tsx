import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Services",
  description: "AI engineering, business intelligence, and full-stack development capabilities by Haider Ali.",
};

const offerings = [
  {
    number: "01",
    title: "AI applications & workflow automation",
    intro: "Apply language models and automation to focused business workflows.",
    items: ["RAG and document assistants", "LLM API integrations", "Agentic workflow prototypes", "Process automation and API integrations"],
  },
  {
    number: "02",
    title: "Business intelligence & analytics",
    intro: "Make operational data easier to understand and act on.",
    items: ["Power BI dashboards and DAX", "SQL reporting and data preparation", "KPI and conversion reporting", "Excel reporting workflows"],
  },
  {
    number: "03",
    title: "Full-stack web development",
    intro: "Build responsive web experiences backed by reliable application logic.",
    items: ["Next.js and React applications", "Backend APIs and integrations", "Database-backed workflows", "Forms, validation, and responsive interfaces"],
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero container">
        <span className="eyebrow">SERVICES / AREAS OF CONTRIBUTION</span>
        <h1 className="page-title">Useful technology.<br /><em>Clear outcomes.</em></h1>
        <p className="page-intro">I work across AI, analytics, and web engineering. These are the types of projects and technical challenges I can help explore and deliver.</p>
      </section>
      <section className="page-content container">
        <div className="capability-grid">
          {offerings.map((offering) => (
            <article className="capability-card" key={offering.number}>
              <span className="capability-number">{offering.number} / CAPABILITY</span>
              <h3>{offering.title}</h3>
              <p>{offering.intro}</p>
              <ul className="service-list">{offering.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="cta-panel">
            <div><span className="eyebrow">LET&apos;S DISCUSS THE PROBLEM</span><h2>Have a workflow, data challenge, or product idea?</h2></div>
            <Link href="/contact" className="button button-primary">Get in touch <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
