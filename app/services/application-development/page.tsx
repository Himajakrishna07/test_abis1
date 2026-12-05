import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Application Development & Managed Services",
  description:
    "Accelerating Digital Transformation — Application Development, Managed Services, and Cloud Services (Azure, AWS, Cloud Migration, DevOps Automation) by ABIS.",
  robots: { index: false, follow: false },
};

export default function ApplicationDevelopmentPage() {
  return (
    <ServiceDetailTemplate
      title="Application Development & Managed Services"
      tagline="Accelerating Digital Transformation"
      image="/brand/App_dev-1.png"
      imageAlt="Application Development and Managed Services"
      intro="ABIS delivers scalable technology solutions designed to improve operational efficiency and business performance — spanning Application Development, Managed Services, and Cloud Services."
      highlights={[
        "Application Development: Enterprise, Web & Mobile Applications",
        "Managed Services: Application Support & Maintenance",
        "Managed Services: Upgrades & Performance Optimization",
        "Cloud Services: Microsoft Azure & AWS Cloud",
        "Cloud Services: Cloud Migration & DevOps Automation",
      ]}
      bodyBlocks={[
        {
          heading: "Application Development",
          text: "End-to-end engineering for Enterprise Applications, Web Applications, and Mobile Applications tailored to your business requirements.",
        },
        {
          heading: "Managed Services",
          text: "Dedicated Application Support, Maintenance, Upgrades, and Performance Optimization to keep mission-critical software dependable.",
        },
        {
          heading: "Cloud Services",
          text: "Cloud engineering across Microsoft Azure, AWS Cloud, Cloud Migration, and DevOps Automation to accelerate digital transformation.",
        },
      ]}
      relatedLinks={[
        { label: "Semiconductor Services", href: "/semiconductor" },
        { label: "Automotive Solutions", href: "/automotive" },
        { label: "Corporate Training", href: "/services/corporate-training" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
