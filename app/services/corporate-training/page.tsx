import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Corporate Training | Learning & Development Solutions",
  description:
    "Corporate Training and Learning & Development Solutions by Akshaya Business IT Solutions (ABIS) across Technical Training and Professional Development.",
  robots: { index: false, follow: false },
};

export default function CorporateTrainingPage() {
  return (
    <ServiceDetailTemplate
      title="Corporate Training"
      tagline="Learning & Development Solutions — Empowering organizations to build future-ready talent"
      image="/brand/Corporate-Training.png"
      imageAlt="Corporate Training and Learning Solutions"
      intro="Empowering organizations to build future-ready talent. ABIS delivers structured Technical Training and Professional Development programmes aligned to modern enterprise technology stacks and leadership expectations."
      highlights={[
        "Java Full Stack & Python",
        "Data Science & AI & Machine Learning",
        "Cloud Computing, DevOps & Cybersecurity",
        "Semiconductor Technologies",
        "Leadership Training & Team Management",
        "Communication Skills, Project Management & Business Etiquette",
      ]}
      bodyBlocks={[
        {
          heading: "Technical Training",
          text: "Focused programmes covering Java Full Stack, Python, Data Science, AI & Machine Learning, Cloud Computing, DevOps, Cybersecurity, and Semiconductor Technologies.",
        },
        {
          heading: "Professional Development",
          text: "Capability building across Leadership Training, Communication Skills, Team Management, Project Management, and Business Etiquette.",
        },
      ]}
      relatedLinks={[
        { label: "Direct Hire / Permanent Staffing", href: "/services/permanent-recruitment" },
        { label: "Application Development & Managed Services", href: "/services/application-development" },
        { label: "Careers at ABIS", href: "/careers" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
