import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Permanent Recruitment | Akshaya Business IT Solutions",
  description:
    "End-to-end permanent recruitment services by ABIS. We identify, evaluate, and secure engineering and technical talent across IT, Semiconductor, BFSI, and Automotive sectors.",
  robots: { index: false, follow: false },
};

export default function PermanentRecruitmentPage() {
  return (
    <ServiceDetailTemplate
      title="Permanent Recruitment"
      tagline="Strategic talent acquisition for long-term organisational fit"
      image="/brand/Recruitment-Services.png"
      imageAlt="Permanent Recruitment Services"
      intro="Permanent hiring is about securing institutional knowledge, leadership potential, and technical velocity — not simply filling a headcount. ABIS partners with MNCs, captive R&D centres, and global innovators to identify and secure engineering and managerial talent across competitive verticals. Our consultants bring deep familiarity with semiconductor architectures, embedded systems, enterprise cloud, and BFSI platforms, enabling precise candidate matching that shortens onboarding ramps."
      highlights={[
        "Deep specialisation in IT, Semiconductor, BFSI, and Automotive sectors",
        "Passive talent sourcing through a two-decade proprietary network",
        "Multi-tier technical and cultural competency assessment",
        "Offer governance and post-joining engagement support",
        "India and USA hiring coverage",
        "Replacement assurance on confirmed placements",
      ]}
      bodyBlocks={[
        {
          heading: "Role Calibration",
          text: "We analyse the technical architecture, team dynamics, reporting structures, and exact competency matrix with your engineering leadership before sourcing begins.",
        },
        {
          heading: "Passive Talent Sourcing",
          text: "Leveraging our proprietary network and structured search methodologies, we engage high-performing passive candidates across target benchmark organisations.",
        },
        {
          heading: "Candidate Assessment",
          text: "Candidates go through rigorous screening covering technical problem-solving, domain depth, communication fluency, and career aspirations — so only well-matched profiles reach your interview stage.",
        },
        {
          heading: "Offer & Onboarding Support",
          text: "We manage offer negotiations, counter-offer mitigation, and post-acceptance engagement to reduce drop-offs and improve day-one joining rates.",
        },
      ]}
      relatedLinks={[
        { label: "Contract Staffing", href: "/services/contract-staffing" },
        { label: "Executive Search & RPO", href: "/services/executive-search-rpo" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
