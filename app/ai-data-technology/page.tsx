import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { CheckCircle2, BrainCircuit, Users, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "AI, Data & Intelligent Technology",
  description:
    "Turning Data and Intelligence into Business Value — AI & Machine Learning, Generative AI & LLMs, Data Engineering & Data Science, MLOps, AI-Enabled Business Solutions, and AI Talent by ABIS.",
  robots: { index: false, follow: false },
};

const aiCategories = [
  {
    title: "AI & Machine Learning",
    items: [
      "AI and Machine Learning Engineering",
      "Deep Learning",
      "Predictive Analytics and Forecasting",
      "Model Development and Optimization",
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Intelligent Automation",
    ],
  },
  {
    title: "Generative AI & Large Language Models",
    items: [
      "Generative AI Application Development",
      "Large Language Model (LLM) Engineering",
      "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "AI Assistants and Copilots",
      "AI Agent and Agentic Application Development",
      "LLM Integration and Fine-Tuning Support",
    ],
  },
  {
    title: "Data Engineering & Data Science",
    items: [
      "Data Engineering and Data Pipelines",
      "Data Science and Statistical Analysis",
      "Big Data Technologies",
      "Data Warehousing and Data Modeling",
      "Business Intelligence and Reporting",
      "Power BI and Analytics Solutions",
    ],
  },
  {
    title: "AI Engineering & MLOps",
    items: [
      "AI Application Engineering",
      "Model Deployment and Integration",
      "MLOps and Model Lifecycle Management",
      "Model Monitoring and Optimization",
      "Cloud-based AI Platforms",
      "AI Workflow Automation",
    ],
  },
  {
    title: "AI-Enabled Business Solutions",
    items: [
      "Intelligent Process Automation",
      "Enterprise AI Integration",
      "Document Intelligence",
      "Knowledge Management Solutions",
      "AI-Enabled Application Modernization",
    ],
  },
];

const aiRoles = [
  "AI / ML Engineers",
  "Generative AI Engineers",
  "LLM Engineers",
  "Data Scientists",
  "Data Engineers",
  "NLP Engineers",
  "Computer Vision Engineers",
  "MLOps Engineers",
  "AI Architects and Technical Leads",
];

export default function AiDataTechnologyPage() {
  return (
    <>
      <PageHeader
        title="AI, Data & Intelligent Technology"
        subtitle="Turning Data and Intelligence into Business Value"
        breadcrumbs={[{ label: "Technology Practices" }, { label: "AI, Data & Intelligent Technology" }]}
      />

      {/* Intro */}
      <section className="section-bg-white py-14 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl space-y-4">
            <span className="accent-line" />
            <p className="text-base sm:text-lg text-fg-muted leading-relaxed">
              ABIS supports organizations in accessing specialized AI, machine learning, data and intelligent technology capabilities. Our workforce and technology solutions are designed to help clients strengthen AI teams, develop data capabilities and advance intelligent digital initiatives.
            </p>
          </div>
        </div>
      </section>

      {/* AI & Data Capabilities */}
      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-8">
            AI, Generative AI, Data &amp; MLOps Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {aiCategories.map((cat) => (
              <div key={cat.title} className="card p-7 card-top-accent space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-abis-pale shrink-0">
                    <BrainCircuit className="w-5 h-5 text-abis-blue" />
                  </div>
                  <h3 className="text-lg font-bold text-fg">{cat.title}</h3>
                </div>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                      <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Talent & Workforce Solutions */}
      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-8">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight">
              AI Talent &amp; Workforce Solutions
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {aiRoles.map((role) => (
              <div key={role} className="card p-5 flex items-center gap-3">
                <Users className="w-4 h-4 text-abis-blue shrink-0" />
                <span className="text-sm font-semibold text-fg">{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="section-bg-pale py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Related Practices &amp; Services</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "IT & Digital Technology", href: "/it-digital-technology" },
              { label: "Application Development & Managed Services", href: "/services/application-development" },
              { label: "Model N Consulting & Managed Services", href: "/model-n" },
              { label: "Corporate Training (AI, ML & Data Science)", href: "/services/corporate-training" },
              { label: "Industries We Serve", href: "/industries" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-white text-abis-blue border border-abis-light hover:bg-abis-pale transition-colors"
              >
                {link.label}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Accelerate Your AI & Data Initiatives With ABIS"
        subtitle="Connect with our team to discuss AI/ML, Generative AI, Data Engineering, and MLOps talent solutions."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
