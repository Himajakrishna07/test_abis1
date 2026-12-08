import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Application Development & Managed Services",
  description:
    "Accelerating Digital Transformation — Application Development, Managed Services, and Cloud & DevOps Services by Akshaya Business IT Solutions (ABIS).",
  robots: { index: false, follow: false },
};

export default function ApplicationDevelopmentPage() {
  return (
    <ServiceDetailTemplate
      title="Application Development & Managed Services"
      tagline="Accelerating Digital Transformation"
      image="/brand/App_dev-1.png"
      imageAlt="Application Development and Managed Services"
      intro="ABIS supports technology initiatives through application development, application support and cloud-related services. Engagement scope is defined in collaboration with the client based on business objectives, technical requirements and delivery expectations."
      highlights={[
        "Enterprise, Web & Mobile Applications",
        "Application Enhancements and Modernization",
        "Application Support, Maintenance & Upgrades",
        "Performance Optimization & Production Support",
        "Microsoft Azure & AWS Cloud",
        "Cloud Migration Support & DevOps Automation",
        "Model N Consulting & Managed Services",
        "IT Infrastructure, Networking & IMS",
      ]}
      bodyBlocks={[
        {
          heading: "Application Development",
          text: "End-to-end engineering for Enterprise Applications, Web Applications, Mobile Applications, and Application Enhancements and Modernization aligned with client business objectives.",
        },
        {
          heading: "Managed Services",
          text: "Ongoing technology operations covering Application Support, Maintenance and Upgrades, Performance Optimization, and Production Support.",
        },
        {
          heading: "Cloud & DevOps Services",
          text: "Cloud engineering and automation across Microsoft Azure, AWS Cloud, Cloud Migration Support, and DevOps Automation.",
        },
      ]}
      relatedLinks={[
        { label: "IT & Digital | IMS & Networking", href: "/it-digital-technology" },
        { label: "Model N Consulting & Managed Services", href: "/model-n" },
        { label: "AI, Data & Intelligent Technology", href: "/ai-data-technology" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
