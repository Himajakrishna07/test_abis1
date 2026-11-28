import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Contract Staffing | Akshaya Business IT Solutions",
  description:
    "Agile contract technical staffing by ABIS. Deploy pre-vetted engineers and specialists rapidly across India and the USA.",
  robots: { index: false, follow: false },
};

export default function ContractStaffingPage() {
  return (
    <ServiceDetailTemplate
      title="Contract Staffing"
      tagline="Elastic engineering bandwidth, deployed when you need it"
      image="/brand/OS-1.png"
      imageAlt="Contract Staffing Solutions"
      intro="Modern technology initiatives demand flexible capacity. When critical release milestones, legacy modernisation projects, or specialised verification cycles require immediate expertise, ABIS provides pre-screened technical specialists on contract — handling recruitment, payroll administration, legal compliance, and ongoing performance governance so your team can stay focused on delivery."
      highlights={[
        "Rapid deployment of domain specialists",
        "End-to-end payroll and statutory compliance management",
        "Coverage across India and the USA",
        "Flexible engagement durations — project-based or ongoing",
        "IP confidentiality and background verification included",
        "Single point of accountability for contractor quality",
      ]}
      bodyBlocks={[
        {
          heading: "Demand Specification",
          text: "We define precise skill requirements, tooling proficiencies, project duration, and target onboarding timelines in a clear SLA before mobilisation begins.",
        },
        {
          heading: "Pre-Vetted Contractor Bench",
          text: "ABIS maintains an active bench of pre-screened specialists across IT, semiconductor, embedded systems, and BFSI — reducing time-to-deploy significantly compared to open-market sourcing.",
        },
        {
          heading: "Compliance & Payroll Management",
          text: "We handle all statutory obligations, tax withholding, benefits administration, and invoicing, removing administrative overhead from your internal teams.",
        },
        {
          heading: "Ongoing Performance Governance",
          text: "Regular check-ins, structured feedback loops, and clear escalation paths ensure contractor performance remains aligned with project expectations throughout the engagement.",
        },
      ]}
      relatedLinks={[
        { label: "Permanent Recruitment", href: "/services/permanent-recruitment" },
        { label: "Executive Search & RPO", href: "/services/executive-search-rpo" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
