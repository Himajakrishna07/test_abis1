import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Staff Augmentation & Vendor On-Premise (VOP)",
  description:
    "Staff Augmentation (Contract Staffing, Contract-to-Hire, Dedicated Teams, Offshore Staffing, Managed Workforce) and Vendor On-Premise (VOP) by ABIS.",
  robots: { index: false, follow: false },
};

export default function ContractStaffingPage() {
  return (
    <ServiceDetailTemplate
      title="Staff Augmentation & Vendor On-Premise (VOP)"
      tagline="Scale teams quickly with highly skilled professionals deployed based on project requirements"
      image="/brand/OS-1.png"
      imageAlt="Staff Augmentation and Vendor On-Premise"
      intro="Scale teams quickly with highly skilled professionals deployed based on project requirements. ABIS delivers flexible workforce models — from contract staffing and dedicated teams to Vendor On-Premise (VOP) coordination for large-scale hiring."
      highlights={[
        "Contract Staffing",
        "Contract-to-Hire",
        "Dedicated Teams",
        "Offshore Staffing",
        "Managed Workforce",
        "Vendor On-Premise (VOP)",
      ]}
      bodyBlocks={[
        {
          heading: "Staff Augmentation Models",
          text: "Choose the engagement model that fits your delivery schedule: Contract Staffing, Contract-to-Hire, Dedicated Teams, Offshore Staffing, and Managed Workforce — all backed by compliance-driven processes and fast turnaround times.",
        },
        {
          heading: "Vendor On-Premise (VOP)",
          text: "Dedicated recruitment teams working directly with client stakeholders to support large-scale hiring operations and maintain continuous pipeline alignment.",
        },
      ]}
      relatedLinks={[
        { label: "Direct Hire / Permanent Staffing", href: "/services/permanent-recruitment" },
        { label: "Executive Search & RPO", href: "/services/executive-search-rpo" },
        { label: "Automotive Solutions", href: "/automotive" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
