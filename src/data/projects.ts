export type Project = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  description: string;
  stack: string[];
  highlights: string[];
  repository?: string;
  liveUrl?: string;
  featured: boolean;
  status: "Built" | "In progress" | "Exploration";
};

export const projects: Project[] = [
  {
    slug: "insightflow-ai",
    name: "InsightFlow AI",
    category: "AI · Business Intelligence",
    summary: "A full-stack business intelligence platform with KPI reporting and a conversational data assistant.",
    description:
      "A full-stack AI-powered business intelligence dashboard built with Next.js 14. InsightFlow brings operational KPIs, transaction analytics, forecast views, and a conversational assistant into one cohesive workspace. Its demo experience is backed by seeded SQLite transactions, so the dashboard can be explored without connecting a live business data source.",
    stack: ["Next.js", "TypeScript", "SQLite", "JWT", "Recharts", "Rule-based Assistant"],
    highlights: [
      "Built 7 application routes and 14 API endpoints across authentication, KPI reporting, analytics, predictions, assistant conversations, and settings.",
      "Implemented JWT sessions in httpOnly cookies with jose and password hashing with bcryptjs.",
      "Bootstrapped the demo workspace with 240 realistic transactions, 5 AI insight cards, and 4 forecast predictions.",
      "Created a data-aware assistant that pattern-matches questions against seeded transaction data and returns chart-ready responses.",
      "Structured the assistant boundary so its response contract can later be connected to a hosted LLM provider.",
    ],
    repository: "https://github.com/HaiderAli-Awan/insightflow-ai",
    featured: true,
    status: "Built",
  },
  {
    slug: "autofix-pro",
    name: "AutoFix Pro",
    category: "Full-Stack · MERN",
    summary: "An automobile service and sales platform with booking workflows and searchable vehicle inventory.",
    description:
      "A MERN application combining vehicle discovery with an automobile service booking experience.",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB Atlas"],
    highlights: [
      "Created 5 Mongoose data models and a 9-endpoint REST API.",
      "Implemented booking-slot conflict detection and generated booking reference codes.",
      "Added request validation, Helmet, CORS controls, and rate limiting.",
      "Built a searchable, filterable, mobile-first vehicle inventory interface.",
    ],
    liveUrl: "https://autofix-pro-frontend.vercel.app/",
    featured: true,
    status: "Built",
  },
  {
    slug: "lumiere-clinic",
    name: "Lumière Clinic",
    category: "Full-Stack · Healthcare",
    summary: "A multi-page healthcare web platform with validated booking and contact flows.",
    description:
      "A responsive healthcare platform focused on clear information architecture, booking interactions, and technical SEO.",
    stack: ["Next.js 15", "React", "TypeScript", "shadcn/ui", "Zod"],
    highlights: [
      "Developed a 10+ page Next.js App Router experience.",
      "Implemented validated booking and contact flows using React Hook Form and Zod.",
      "Built custom interactive components and responsive page layouts.",
      "Added structured data, sitemap support, and accessibility considerations.",
    ],
    liveUrl: "https://lumiere-clinic-chi.vercel.app/",
    featured: true,
    status: "Built",
  },
  {
    slug: "axion-systems",
    name: "Axion Systems",
    category: "Web Engineering · B2B",
    summary: "An enterprise B2B website with a hardware catalog and multi-step RFP submission flow.",
    description:
      "A statically rendered B2B platform designed to present products, communicate technical information, and collect structured enquiries.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
    highlights: [
      "Built a 10-page statically prerendered website.",
      "Created a filterable hardware catalog.",
      "Implemented a multi-step RFP form with file upload.",
      "Added interactive uptime and ROI visualizations.",
    ],
    liveUrl: "https://axion-systems-fawn.vercel.app/",
    featured: true,
    status: "Built",
  },
  {
    slug: "agentic-workflows",
    name: "Applied AI & Agentic Workflows",
    category: "AI Engineering · RAG",
    summary: "Experiments and implementations involving document retrieval, agent orchestration, and tool integrations.",
    description:
      "A collection of applied AI engineering work exploring retrieval-augmented generation, stateful multi-agent workflows, and external tools.",
    stack: ["LangChain", "LangGraph", "Chroma", "MCP", "Python"],
    highlights: [
      "Built a document RAG pipeline using LangChain and Chroma vector search.",
      "Explored stateful LangGraph multi-agent workflows with human-in-the-loop checkpoints.",
      "Connected external APIs and databases through MCP integrations.",
      "Explored automated data visualization workflows.",
    ],
    featured: true,
    status: "Exploration",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
