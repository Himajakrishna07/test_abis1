import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Executive Search & RPO | Akshaya Business IT Solutions",
  description:
    "Discreet senior leadership placement and scalable Recruitment Process Outsourcing by ABIS across India and the USA.",
  robots: { index: false, follow: false },
};

export default function ExecutiveSearchRpoPage() {
  return (
    <ServiceDetailTemplate
      title="Executive Search & RPO"
      tagline="Senior leadership placement and scalable recruitment outsourcing"
      image="/brand/Executive-Search.png"
      imageAlt="Executive Search and RPO"
      intro="Identifying senior technology and business leaders requires a different approach from standard hiring. ABIS brings discreet, research-driven executive search for director and VP-level roles, combined with Recruitment Process Outsourcing (RPO) solutions that act as an institutional extension of your internal talent team — handling end-to-end recruitment operations at scale across India and the USA."
      highlights={[
        "Discreet search for senior technology and business leadership roles",
        "Full RPO engagement — embedded within your talent operations",
        "Market research, competitor benchmarking, and confidential outreach",
        "Replacement assurance on confirmed senior placements",
        "Coverage across India and the USA",
        "Structured candidate briefing and board-ready presentation formats",
      ]}
      bodyBlocks={[
        {
          heading: "Executive Search",
          text: "Our executive search practice focuses on director, VP, and senior engineering leadership positions. We conduct confidential market mapping, engage passive candidates through trusted relationships, and present rigorously assessed shortlists.",
        },
        {
          heading: "Recruitment Process Outsourcing",
          text: "For organisations with high-volume or ongoing hiring needs, our RPO model embeds ABIS consultants within your talent acquisition function — managing job briefings, sourcing, screening, scheduling, and offer management end to end.",
        },
        {
          heading: "Confidentiality & Compliance",
          text: "All executive searches are conducted with strict confidentiality protocols. Candidate data is handled in accordance with applicable data protection requirements across India and the USA.",
        },
        {
          heading: "Reporting & Accountability",
          text: "Clients receive structured progress updates, pipeline visibility, and time-to-fill tracking throughout the engagement — ensuring full transparency at every stage.",
        },
      ]}
      relatedLinks={[
        { label: "Permanent Recruitment", href: "/services/permanent-recruitment" },
        { label: "Contract Staffing", href: "/services/contract-staffing" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
