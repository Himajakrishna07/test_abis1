import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Direct Hire / Permanent Staffing",
  description:
    "Direct Hire and Permanent Staffing solutions by Akshaya Business IT Solutions (ABIS) across Software, Cloud, Data & AI, Semiconductor, Automotive, Cyber Security, SAP & ERP, and Product Development.",
  robots: { index: false, follow: false },
};

export default function PermanentRecruitmentPage() {
  return (
    <ServiceDetailTemplate
      title="Direct Hire / Permanent Staffing"
      tagline="Attract and retain top talent through specialized permanent recruitment solutions"
      image="/brand/Recruitment-Services.png"
      imageAlt="Direct Hire and Permanent Staffing"
      intro="We help organisations attract and retain top talent through specialized permanent recruitment solutions. Our dedicated recruitment teams deliver industry-specific hiring support with fast turnaround times and compliance-driven processes."
      highlights={[
        "Software Development",
        "Cloud & Infrastructure",
        "Data & AI",
        "Semiconductor",
        "Automotive Engineering",
        "Cyber Security",
        "SAP & ERP",
        "Product Development",
      ]}
      bodyBlocks={[
        {
          heading: "Industry-Specific Recruitment Expertise",
          text: "Our specialized recruitment teams understand the technical requirements of Software Development, Cloud & Infrastructure, Data & AI, Semiconductor, Automotive Engineering, Cyber Security, SAP & ERP, and Product Development roles.",
        },
        {
          heading: "PAN-India Network & Global Delivery",
          text: "With a PAN-India talent network presence across multiple locations and operations supporting Hyderabad, Bengaluru, and USA clients, we connect enterprises with vetted permanent professionals.",
        },
      ]}
      relatedLinks={[
        { label: "Staff Augmentation & VOP", href: "/services/contract-staffing" },
        { label: "Executive Search & RPO", href: "/services/executive-search-rpo" },
        { label: "Semiconductor Services", href: "/semiconductor" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
