import type { Metadata } from "next";
import ServiceDetailTemplate from "@/components/ServiceDetailTemplate";

export const metadata: Metadata = {
  title: "Corporate Training | Akshaya Business IT Solutions",
  description:
    "Tailored corporate training and workforce upskilling programs by ABIS. Delivered by certified practitioners for engineering and leadership teams.",
  robots: { index: false, follow: false },
};

export default function CorporateTrainingPage() {
  return (
    <ServiceDetailTemplate
      title="Corporate Training"
      tagline="Practical upskilling programs delivered by industry practitioners"
      image="/brand/Corporate-Training.png"
      imageAlt="Corporate Training and Upskilling"
      intro="Workforce capability is a key determinant of competitive advantage. ABIS delivers high-impact corporate training programs tailored to enterprise project roadmaps, bridging knowledge gaps in emerging technology, cloud infrastructure, semiconductor methodologies, and engineering leadership. Programs are delivered by certified industry practitioners with active project experience, combining structured learning with hands-on lab environments."
      highlights={[
        "Curriculum aligned to your project roadmap and technology stack",
        "Hands-on lab and sandbox environments",
        "Coverage: cloud, semiconductor, embedded systems, agile practices",
        "Leadership and people-management workshops for engineering managers",
        "Flexible delivery — on-site, remote, or blended",
        "Post-training assessment and knowledge retention review",
      ]}
      bodyBlocks={[
        {
          heading: "Skills Gap Diagnostic",
          text: "We assess current competencies against forward-looking project milestones and co-create customised learning roadmaps with your team leads before any training begins.",
        },
        {
          heading: "Hands-On Lab Delivery",
          text: "Training modules combine structured theory with intensive lab work — ensuring engineers can apply new skills to real project scenarios immediately after each session.",
        },
        {
          heading: "Leadership & Soft Skills",
          text: "Beyond technical upskilling, ABIS offers workshops covering stakeholder communication, team management, and decision-making for high-performing individual contributors moving into engineering management.",
        },
        {
          heading: "Post-Training Support",
          text: "Knowledge retention is evaluated through structured assessments. Where required, refresher modules and Q&A sessions are offered to reinforce long-term competency uplift.",
        },
      ]}
      relatedLinks={[
        { label: "HR Services", href: "/services/hr-services" },
        { label: "Permanent Recruitment", href: "/services/permanent-recruitment" },
        { label: "All Services", href: "/services" },
      ]}
    />
  );
}
