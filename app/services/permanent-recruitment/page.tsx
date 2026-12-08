import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Permanent Recruitment & Executive Search",
  description:
    "Direct Hire, Permanent Staffing, and Executive Search solutions by Akshaya Business IT Solutions (ABIS) across Software, Cloud, Data & AI, Cybersecurity, SAP, Semiconductor, and Automotive Engineering.",
  robots: { index: false, follow: false },
};

export default function PermanentRecruitmentPage() {
  return (
    <ServiceDetailTemplate
      title="Permanent Recruitment & Executive Search"
      tagline="Direct Hire / Permanent Staffing and Executive Leadership Search"
      image="/brand/Recruitment-Services.png"
      imageAlt="Permanent Recruitment and Executive Search"
      intro="ABIS helps organizations attract, assess and engage talent across technology and business-critical functions. Our recruitment solutions are aligned to the role, skill requirements, hiring volume and delivery timelines."
      highlights={[
        "Software Development and Product Engineering",
        "Cloud, DevOps and Infrastructure",
        "Data Engineering and Analytics",
        "AI and Machine Learning",
        "Cybersecurity",
        "SAP and ERP",
        "Semiconductor and VLSI",
        "Embedded and Automotive Engineering",
      ]}
      bodyBlocks={[
        {
          heading: "Direct Hire / Permanent Staffing",
          text: "We support permanent hiring through requirement understanding, talent mapping, sourcing, screening, interview coordination and offer-to-joining engagement across key technology and engineering hiring areas.",
        },
        {
          heading: "Executive Search",
          text: "We support leadership and senior-level hiring through targeted search, market mapping and candidate engagement. Illustrative positions include CEO, CTO, CIO, VP Engineering, Delivery Head, Business Unit Head and Practice Director.",
        },
      ]}
      relatedLinks={[
        { label: "Contract Staffing & Workforce Solutions", href: "/services/contract-staffing" },
        { label: "RPO & Managed Hiring", href: "/services/executive-search-rpo" },
        { label: "Akshaya Semiconductor Tech", href: "/semiconductor" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
