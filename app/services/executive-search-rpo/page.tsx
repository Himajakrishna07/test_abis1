import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Executive Search & RPO",
  description:
    "Recruitment Process Outsourcing (RPO) and Executive Search solutions by Akshaya Business IT Solutions (ABIS) for senior leadership and enterprise hiring.",
  robots: { index: false, follow: false },
};

export default function ExecutiveSearchRpoPage() {
  return (
    <ServiceDetailTemplate
      title="Executive Search & RPO"
      tagline="End-to-end recruitment management and leadership hiring solutions"
      image="/brand/Executive-Search.png"
      imageAlt="Executive Search and RPO"
      intro="ABIS partners with enterprises through Recruitment Process Outsourcing (RPO) and Executive Search — delivering end-to-end hiring management to improve recruiting efficiency alongside dedicated leadership search for senior management and executive positions."
      highlights={[
        "RPO: Talent Acquisition & Employer Branding",
        "RPO: Candidate Screening & Recruitment Marketing",
        "RPO: Hiring Analytics & Onboarding Support",
        "Executive Search: CEO, CTO, CIO",
        "Executive Search: VP Engineering & Delivery Head",
        "Executive Search: Business Unit Head & Practice Director",
      ]}
      bodyBlocks={[
        {
          heading: "Recruitment Process Outsourcing (RPO)",
          text: "End-to-end recruitment management designed to reduce cost-per-hire and improve recruiting efficiency. Our RPO Services cover Talent Acquisition, Employer Branding, Candidate Screening, Recruitment Marketing, Hiring Analytics, and Onboarding Support.",
        },
        {
          heading: "Executive Search",
          text: "Leadership hiring solutions for senior management and executive positions, including CEO, CTO, CIO, VP Engineering, Delivery Head, Business Unit Head, and Practice Director.",
        },
      ]}
      relatedLinks={[
        { label: "Direct Hire / Permanent Staffing", href: "/services/permanent-recruitment" },
        { label: "Staff Augmentation & VOP", href: "/services/contract-staffing" },
        { label: "Who We Are", href: "/who-we-are" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
