import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Recruitment Process Outsourcing (RPO) & Executive Search",
  description:
    "Recruitment Process Outsourcing (RPO), Managed Hiring, and Executive Search solutions by Akshaya Business IT Solutions (ABIS).",
  robots: { index: false, follow: false },
};

export default function ExecutiveSearchRpoPage() {
  return (
    <ServiceDetailTemplate
      title="RPO & Executive Search"
      tagline="Dedicated recruitment support, scalable hiring solutions, and leadership search"
      image="/brand/Executive-Search.png"
      imageAlt="Recruitment Process Outsourcing and Executive Search"
      intro="ABIS provides recruitment process support designed to improve hiring coordination, sourcing capacity and recruitment execution, alongside dedicated leadership search for senior management and executive roles."
      highlights={[
        "End-to-End & Project-Based Recruitment Outsourcing",
        "Dedicated Recruitment Teams",
        "Volume and Niche Hiring",
        "Talent acquisition and sourcing support",
        "Candidate screening, interview scheduling & coordination",
        "Recruitment marketing support & pipeline tracking",
        "Offer, onboarding & vendor coordination",
        "Executive Search: CEO, CTO, CIO, VP Engineering, Delivery Head",
      ]}
      bodyBlocks={[
        {
          heading: "Recruitment Process Outsourcing (RPO) & Managed Hiring",
          text: "We provide dedicated recruitment support and scalable hiring solutions aligned with client workforce plans, hiring volumes and business objectives — covering talent acquisition and sourcing support, candidate screening and shortlisting, interview scheduling and coordination, recruitment marketing support, hiring pipeline tracking and reporting, offer and onboarding coordination, and vendor and workforce coordination.",
        },
        {
          heading: "Executive Search",
          text: "We support leadership and senior-level hiring through targeted search, market mapping and candidate engagement. Illustrative positions include CEO, CTO, CIO, VP Engineering, Delivery Head, Business Unit Head and Practice Director.",
        },
      ]}
      relatedLinks={[
        { label: "Permanent Recruitment & Executive Search", href: "/services/permanent-recruitment" },
        { label: "Contract Staffing & Workforce Solutions", href: "/services/contract-staffing" },
        { label: "About ABIS", href: "/who-we-are" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
