import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Application Development | Akshaya Business IT Solutions",
  description:
    "Custom software development, system integration, testing, and maintenance services by ABIS for enterprise and product organisations.",
  robots: { index: false, follow: false },
};

export default function ApplicationDevelopmentPage() {
  return (
    <ServiceDetailTemplate
      title="Application Development"
      tagline="Custom software engineering for enterprise and product teams"
      image="/brand/Application-Development.png"
      imageAlt="Application Development"
      intro="ABIS provides dependable software engineering services covering application development, system integration, quality testing, and ongoing maintenance. Whether the goal is building a customer-facing portal, integrating fragmented internal systems, or maintaining business-critical applications with structured SLA governance, our engineering teams provide accountable delivery aligned to your business priorities."
      highlights={[
        "Custom web and enterprise application development",
        "System integration and API development",
        "Quality assurance and functional testing",
        "Legacy application maintenance and support",
        "SLA-governed incident response and defect management",
        "Scalable resourcing for release milestones and backlog clearance",
      ]}
      bodyBlocks={[
        {
          heading: "Requirements & Architecture",
          text: "We begin with structured discovery — analysing business workflows, data models, integration touchpoints, performance targets, and security expectations — before any development begins.",
        },
        {
          heading: "Iterative Engineering",
          text: "Development follows structured iteration cycles with regular client reviews, ensuring alignment at each stage and reducing rework. Quality testing is integrated throughout — not bolted on at the end.",
        },
        {
          heading: "Integration & Data Interoperability",
          text: "Many enterprise environments operate multiple disconnected systems. ABIS designs and builds integration layers that eliminate data silos and enable consistent operational workflows.",
        },
        {
          heading: "Maintenance & Support",
          text: "Post-launch, ABIS provides structured maintenance retainers — covering defect resolution, performance monitoring, minor enhancements, and incident response with agreed response SLAs.",
        },
      ]}
      relatedLinks={[
        { label: "Contract Staffing", href: "/services/contract-staffing" },
        { label: "Permanent Recruitment", href: "/services/permanent-recruitment" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
