import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "HR Services & Advisory | Akshaya Business IT Solutions",
  description:
    "Strategic HR consulting, organisational development, and workforce policy structuring by ABIS across India and the USA.",
  robots: { index: false, follow: false },
};

export default function HrServicesPage() {
  return (
    <ServiceDetailTemplate
      title="HR Services & Advisory"
      tagline="People frameworks that support organisational growth"
      image="/brand/HR.jpg"
      imageAlt="HR Services and Advisory"
      intro="Sustainable scale depends on strong people architecture. As technology organisations expand across geographies, establishing clear organisational structures, equitable compensation frameworks, and productive employee cultures becomes essential. ABIS provides end-to-end HR advisory and consulting services — partnering with leadership teams to design and implement human capital frameworks that support both business performance and employee wellbeing."
      highlights={[
        "Organisational design and restructuring advisory",
        "Compensation benchmarking and grading frameworks",
        "HR policy development and compliance structuring",
        "Employee engagement and culture-building programmes",
        "Performance management framework design",
        "Coverage across India and the USA",
      ]}
      bodyBlocks={[
        {
          heading: "Organisational Design",
          text: "We help leadership teams design reporting structures, role hierarchies, and team charters that support growth without creating unnecessary complexity or duplication.",
        },
        {
          heading: "Compensation & Policy Frameworks",
          text: "ABIS benchmarks compensation structures against market data and helps organisations build transparent, legally compliant pay grading and policy documentation.",
        },
        {
          heading: "Employee Engagement",
          text: "We design and implement structured engagement programmes — covering feedback mechanisms, recognition frameworks, and culture initiatives — to improve retention and team morale.",
        },
        {
          heading: "Performance Management",
          text: "ABIS supports organisations in designing performance review cycles, goal-setting frameworks, and feedback processes that are fair, consistent, and aligned with business objectives.",
        },
      ]}
      relatedLinks={[
        { label: "Corporate Training", href: "/services/corporate-training" },
        { label: "Permanent Recruitment", href: "/services/permanent-recruitment" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
