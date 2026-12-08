import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Corporate Training | Learning & Development Solutions",
  description:
    "Corporate Training and Skill Development programmes by Akshaya Business IT Solutions (ABIS) covering Technical Training and Professional Development.",
  robots: { index: false, follow: false },
};

export default function CorporateTrainingPage() {
  return (
    <ServiceDetailTemplate
      title="Corporate Training"
      tagline="Learning & Development Solutions"
      image="/brand/Corporate-Training.png"
      imageAlt="Corporate Training and Learning & Development Solutions"
      intro="ABIS supports organizations in building future-ready capabilities through technical and professional development programs. Training can be structured around organizational needs, role requirements and learner experience levels."
      highlights={[
        "Java Full Stack & Python Programming",
        "Data Science, AI and Machine Learning",
        "Cloud Computing, DevOps & Cybersecurity",
        "Semiconductor Technologies & Embedded Systems",
        "Leadership Development & Communication Skills",
        "Team Management & Project Management",
        "Business Etiquette & Workplace Effectiveness",
      ]}
      bodyBlocks={[
        {
          heading: "Technical Training",
          text: "Focused programmes covering Java Full Stack, Python Programming, Data Science, AI and Machine Learning, Cloud Computing, DevOps, Cybersecurity, Semiconductor Technologies, and Embedded Systems.",
        },
        {
          heading: "Professional Development",
          text: "Capability building across Leadership Development, Communication Skills, Team Management, Project Management, Business Etiquette, and Workplace Effectiveness.",
        },
        {
          heading: "Delivery Formats",
          text: "Programs may be delivered through instructor-led, virtual, classroom or customized corporate formats, subject to trainer and program availability.",
        },
      ]}
      relatedLinks={[
        { label: "Permanent Recruitment & Executive Search", href: "/services/permanent-recruitment" },
        { label: "Application Development & Managed Services", href: "/services/application-development" },
        { label: "IT & Digital Technology", href: "/it-digital-technology" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
