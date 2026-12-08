import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Contract Staffing, Staff Augmentation & Vendor On-Premise (VOP)",
  description:
    "Contract Staffing, Contract-to-Hire (C2H), Temporary & Project-Based Staffing, Staff Augmentation, Dedicated Technical Teams, Managed Workforce Solutions, Payroll Administration, and Vendor On-Premise (VOP) by ABIS.",
  robots: { index: false, follow: false },
};

export default function ContractStaffingPage() {
  return (
    <ServiceDetailTemplate
      title="Contract Staffing & Workforce Solutions"
      tagline="Flexible and scalable workforce solutions aligned to changing business demands"
      image="/brand/OS-1.png"
      imageAlt="Contract Staffing and Staff Augmentation"
      intro="We provide flexible and scalable workforce solutions that enable clients to access skilled professionals while adapting to changing business demands. We help clients scale project teams with qualified professionals for defined durations and skill requirements."
      highlights={[
        "Contract Staffing",
        "Contract-to-Hire (C2H)",
        "Temporary and Project-Based Staffing",
        "Staff Augmentation",
        "Dedicated Technical Teams",
        "Offshore Staffing Support",
        "Managed Workforce Solutions & Support",
        "Payroll and Workforce Administration",
      ]}
      bodyBlocks={[
        {
          heading: "Staff Augmentation & Engagement Models",
          text: "ABIS delivers flexible engagement models tailored to project timelines and technical scope: Contract Staffing, Contract-to-Hire (C2H), Dedicated Teams, Offshore Staffing Support, Managed Workforce Support, and Project-based Resource Deployment.",
        },
        {
          heading: "Vendor On-Premise (VOP)",
          text: "Dedicated recruitment resources can work in coordination with client stakeholders and hiring teams to support ongoing or large-scale recruitment operations.",
        },
      ]}
      relatedLinks={[
        { label: "Permanent Recruitment & Executive Search", href: "/services/permanent-recruitment" },
        { label: "RPO & Managed Hiring", href: "/services/executive-search-rpo" },
        { label: "Automotive & Mobility Solutions", href: "/automotive" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
