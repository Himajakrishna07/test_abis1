import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { CheckCircle2, Code2, Server, Users, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "IT & Digital Technology | IMS & Networking",
  description:
    "ABIS supports technology organizations across Software Engineering, Cloud, DevOps, QA, Security, Enterprise Platforms, and Infrastructure Management Services (IMS & Networking).",
  robots: { index: false, follow: false },
};

const technologyAreas = [
  "Java, .NET, Python and Full-Stack Development",
  "Frontend and Backend Engineering",
  "Enterprise Application Development",
  "Cloud Platforms and Cloud Engineering",
  "DevOps, SRE and Platform Engineering",
  "Data Engineering, Data Science and Analytics",
  "Quality Engineering and Test Automation",
  "Cybersecurity and Information Security",
  "SAP, ERP and Enterprise Platforms",
  "Application Support and Production Support",
];

const imsAreas = [
  "IT Infrastructure and Operations",
  "Network Engineering and Administration",
  "Systems and Server Administration",
  "Cloud and Infrastructure Support",
  "Desktop and End-User Support",
  "Database Administration",
  "Application and Production Support",
  "Monitoring, Observability and IT Service Operations",
];

const typicalImsRoles = [
  "Network Engineer",
  "Systems Administrator",
  "Cloud Engineer",
  "Infrastructure Lead",
  "Database Administrator",
  "Application Support Engineer",
  "Service Desk Engineer",
  "IT Operations Specialist",
];

export default function ItDigitalTechnologyPage() {
  return (
    <>
      <PageHeader
        title="IT & Digital Technology"
        subtitle="Talent acquisition, workforce solutions, and infrastructure capabilities across software engineering, enterprise applications, cloud, data, and digital transformation."
        breadcrumbs={[{ label: "Technology Practices" }, { label: "IT & Digital Technology" }]}
      />

      {/* IT & Digital Intro + Technology Areas */}
      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-4">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight">
              IT &amp; Digital Technology Solutions
            </h2>
            <p className="text-base sm:text-lg text-fg-muted leading-relaxed">
              ABIS supports technology organizations with talent acquisition and workforce solutions across software engineering, enterprise applications, cloud, data and digital transformation.
            </p>
          </div>

          <div className="card p-7 card-top-accent space-y-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-abis-pale shrink-0">
                <Code2 className="w-5 h-5 text-abis-blue" />
              </div>
              <h3 className="text-lg font-bold text-fg">Technology Areas</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {technologyAreas.map((area) => (
                <div key={area} className="flex items-start gap-2.5 text-sm text-fg-muted">
                  <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* IMS & Networking / Infrastructure Management */}
      <section id="ims-networking" className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-4">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight">
              IMS &amp; Networking / Infrastructure Management
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              ABIS supports infrastructure and IT operations requirements with talent across infrastructure management, enterprise networking and technology support environments.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card p-7 card-top-accent space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-abis-pale shrink-0">
                  <Server className="w-5 h-5 text-abis-blue" />
                </div>
                <h3 className="text-lg font-bold text-fg">Infrastructure &amp; Operations Areas</h3>
              </div>
              <ul className="space-y-2.5">
                {imsAreas.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                    <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card p-7 card-top-accent space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-abis-pale shrink-0">
                  <Users className="w-5 h-5 text-abis-blue" />
                </div>
                <h3 className="text-lg font-bold text-fg">Typical IMS &amp; Operations Roles</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {typicalImsRoles.map((role) => (
                  <div
                    key={role}
                    className="rounded-xl bg-abis-offwhite border border-abis-light px-4 py-3 text-sm font-medium text-fg flex items-center gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0" />
                    <span>{role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="section-bg-white py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Related Practices &amp; Services</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "AI, Data & Intelligent Technology", href: "/ai-data-technology" },
              { label: "Application Development & Managed Services", href: "/services/application-development" },
              { label: "Model N Consulting & Managed Services", href: "/model-n" },
              { label: "Akshaya Semiconductor Tech", href: "/semiconductor" },
              { label: "Corporate Training", href: "/services/corporate-training" },
              { label: "All Services", href: "/services" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-abis-pale text-abis-blue border border-abis-light hover:bg-abis-light transition-colors"
              >
                {link.label}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Scale Your IT, Cloud & Infrastructure Teams With ABIS"
        subtitle="Connect with our team to discuss IT & Digital Technology and IMS & Networking talent requirements."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
