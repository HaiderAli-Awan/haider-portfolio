import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { InsightFlowArchitecture } from "@/components/insightflow-architecture";
import { InsightFlowPreview } from "@/components/insightflow-preview";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.name, description: project.summary } : { title: "Project not found" };
}

function InsightFlowCaseStudy() {
  const project = projects.find((item) => item.slug === "insightflow-ai");
  if (!project?.repository) notFound();
  return (
    <>
      <section className="page-hero container case-hero">
        <Link href="/projects" className="text-link"><ArrowLeft size={15} /> Back to projects</Link>
        <span className="eyebrow">FEATURED CASE STUDY / AI + BUSINESS INTELLIGENCE</span>
        <h1 className="page-title">InsightFlow <em>AI.</em></h1>
        <p className="page-intro">A full-stack business intelligence workspace that brings KPI visibility, transaction exploration, forecasting, and conversational data queries together.</p>
        <div className="case-meta">
          <div><span>ROLE</span><strong>Full-Stack Developer</strong></div>
          <div><span>FRAMEWORK</span><strong>Next.js 14 · TypeScript</strong></div>
          <div><span>DATA LAYER</span><strong>SQLite · better-sqlite3</strong></div>
          <div><span>PROJECT STATE</span><strong>Built · Demo dataset</strong></div>
        </div>
      </section>

      <section className="case-section container">
        <div className="case-section-heading"><span className="eyebrow">01 / PRODUCT OVERVIEW</span><h2>Make business data easier to explore.</h2><p>InsightFlow was built as a self-contained BI product experience. It combines dashboard summaries with deeper analytics views and a conversational interface over a seeded transactional dataset.</p></div>
        <InsightFlowPreview />
        <p className="case-caption">This is a designed portfolio preview based on the documented product modules, not a screenshot or a live capture from the deployed application. Replace it with verified screenshots before presenting it as product evidence.</p>
      </section>

      <section className="case-section case-alt">
        <div className="container">
          <div className="case-section-heading"><span className="eyebrow">02 / THE CHALLENGE</span><h2>One workspace, several ways to understand performance.</h2><p>Business users need a quick overview without losing the ability to inspect transactions, review forecast signals, or ask focused questions about the underlying data.</p></div>
          <div className="case-problem-grid">
            <article><span>01</span><h3>Visibility</h3><p>Surface revenue and operational KPIs in a concise dashboard rather than scattering them across disconnected reports.</p></article>
            <article><span>02</span><h3>Exploration</h3><p>Provide filters, paginated transaction views, and analytics summaries for deeper investigation.</p></article>
            <article><span>03</span><h3>Interpretation</h3><p>Offer insight cards, forecast views, and a conversational interface to make seeded data easier to query.</p></article>
          </div>
        </div>
      </section>

      <section className="case-section container">
        <div className="case-section-heading"><span className="eyebrow">03 / SYSTEM ARCHITECTURE</span><h2>From interface to persisted data.</h2><p>The simplified architecture below follows the repository README: a Next.js App Router application, API handlers, domain logic, and a local SQLite data store.</p></div>
        <InsightFlowArchitecture />
        <div className="case-note"><strong>Deployment consideration:</strong> the repository documents SQLite as a local file in <code>data/insightflow.db</code>. A conventional Vercel deployment has ephemeral/serverless filesystem constraints, so production persistence should be moved to a managed database or a compatible hosted SQLite service before treating this as a multi-user production deployment.</div>
      </section>

      <section className="case-section case-alt">
        <div className="container">
          <div className="case-section-heading"><span className="eyebrow">04 / IMPLEMENTATION</span><h2>Product modules and engineering work.</h2><p>The repository documents seven route areas and fourteen API endpoints across the core experience.</p></div>
          <div className="case-module-grid">
            <article><span className="eyebrow">01 / AUTHENTICATION</span><h3>Account & session flow</h3><p>Signup, login, logout, current-user lookup, password handling, and route protection. JWT sessions are stored in httpOnly cookies; passwords are hashed with bcryptjs.</p></article>
            <article><span className="eyebrow">02 / DASHBOARD</span><h3>Operational overview</h3><p>KPI summaries, sales velocity, segments, and insight cards provide the top-level view of the demo business dataset.</p></article>
            <article><span className="eyebrow">03 / ANALYTICS</span><h3>Transaction exploration</h3><p>Analytics summary and paginated transaction endpoints support department and stream filtering.</p></article>
            <article><span className="eyebrow">04 / PREDICTIONS</span><h3>Forecast experience</h3><p>Prediction views present forecast values, confidence context, risk factors, and recommendations from the seeded demo data.</p></article>
            <article><span className="eyebrow">05 / ASSISTANT</span><h3>Conversational data interface</h3><p>Assistant conversations persist in SQLite. The documented assistant currently uses pattern matching over seeded transactions and returns chart payloads for the UI.</p></article>
            <article><span className="eyebrow">06 / SETTINGS</span><h3>Account configuration</h3><p>Profile and password updates, organization settings, and API-key creation/revocation are part of the documented settings area.</p></article>
          </div>
        </div>
      </section>

      <section className="case-section container">
        <div className="case-section-heading"><span className="eyebrow">05 / TECHNICAL DECISIONS</span><h2>Why this stack?</h2></div>
        <div className="decision-table">
          <div><strong>Next.js 14 App Router</strong><p>One framework for routed UI and server-side API handlers.</p></div>
          <div><strong>TypeScript + React</strong><p>Typed application code and reusable interface components.</p></div>
          <div><strong>SQLite + better-sqlite3</strong><p>A low-friction, zero-cloud-account local demo database.</p></div>
          <div><strong>jose + bcryptjs</strong><p>JWT session handling and password hashing for the authentication flow.</p></div>
          <div><strong>Recharts</strong><p>Charts for sales velocity, segments, forecasts, and assistant-generated visual responses.</p></div>
          <div><strong>Pattern-matched assistant</strong><p>Deterministic demo responses over seeded data; a real hosted LLM is a future extension, not a claim about the current implementation.</p></div>
        </div>
      </section>

      <section className="case-section case-alt">
        <div className="container">
          <div className="case-section-heading"><span className="eyebrow">06 / WHAT I LEARNED</span><h2>Demo-ready is not the same as production-ready.</h2><p>The project demonstrates end-to-end product implementation: UI routes, API design, authentication, data modeling, charting, and conversational interaction. The next engineering step is to harden persistence and operational controls for a real hosted environment.</p></div>
          <div className="case-problem-grid">
            <article><span>01</span><h3>Persistence</h3><p>Replace the local SQLite file with a managed production database for reliable serverless operation.</p></article>
            <article><span>02</span><h3>AI integration</h3><p>Connect a real model provider behind a secure server-side abstraction, with rate limits, observability, and prompt/data safeguards.</p></article>
            <article><span>03</span><h3>Verification</h3><p>Add integration tests, deployment checks, and representative real screenshots before making production claims.</p></article>
          </div>
        </div>
      </section>

      <section className="case-section container">
        <div className="case-cta">
          <div><span className="eyebrow">EXPLORE THE SOURCE</span><h2>See the implementation.</h2><p>Review the code and project documentation in the public repository.</p></div>
          <a className="button button-primary" href={project.repository} target="_blank" rel="noreferrer">View GitHub repository <Github size={16} /><ArrowUpRight size={15} /></a>
        </div>
        <div className="case-back"><Link href="/projects" className="text-link"><ArrowLeft size={15} /> All projects</Link></div>
      </section>
    </>
  );
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  if (slug === "insightflow-ai") return <InsightFlowCaseStudy />;

  return (
    <>
      <section className="page-hero container">
        <Link href="/projects" className="text-link"><ArrowLeft size={15} /> Back to projects</Link>
        <span className="eyebrow">{project.category} / CASE STUDY</span>
        <h1 className="page-title">{project.name}</h1>
        <p className="page-intro">{project.description}</p>
      </section>
      <section className="page-content container">
        <div className="project-detail-grid">
          <div>
            <h2 className="detail-heading">Implementation highlights</h2>
            <ul className="detail-list">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            <h2 className="detail-heading">Technology</h2>
            <div className="tag-list-large">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </div>
          <aside className="prose-card">
            <span className="eyebrow">PROJECT DETAILS</span>
            <p><strong>Status</strong><br />{project.status}</p>
            {project.repository && <p><a href={project.repository} target="_blank" rel="noreferrer">Source repository <Github size={14} /></a></p>}
            {project.liveUrl && <p><a href={project.liveUrl} target="_blank" rel="noreferrer">Visit live project <ArrowUpRight size={14} /></a></p>}
            <p className="small-note">Detailed screenshots and architecture diagrams can be added as verified project assets become available.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
