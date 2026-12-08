import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { CheckCircle2, Car, Wrench, Users, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Automotive & Mobility Solutions",
  description:
    "Driving the Future of Connected Mobility — Embedded Automotive Software, EV Engineering, ADAS & Autonomous Driving, Standards, Tools, and Key Automotive Roles by ABIS.",
  robots: { index: false, follow: false },
};

const automotiveServices = [
  {
    title: "Embedded Automotive Software",
    items: [
      "AUTOSAR Development",
      "Embedded C and C++",
      "Diagnostics",
      "CAN and LIN Protocols",
      "Functional Safety",
      "ECU Development",
    ],
  },
  {
    title: "EV Engineering",
    items: [
      "Battery Management Systems (BMS)",
      "Power Electronics",
      "Motor Control",
      "Charging Systems",
      "Energy Storage Solutions",
    ],
  },
  {
    title: "ADAS & Autonomous Driving",
    items: [
      "Computer Vision",
      "Sensor Fusion",
      "Radar Integration",
      "LiDAR Technologies",
      "Autonomous Vehicle Software",
    ],
  },
];

const standards = [
  "AUTOSAR",
  "ISO 26262",
  "ASPICE",
  "Functional Safety",
  "MISRA-C",
];

const tools = [
  "MATLAB",
  "Simulink",
  "Vector CANoe",
  "CANalyzer",
  "ETAS",
  "dSPACE",
  "CATIA",
  "Creo",
];

const keyRoles = [
  "AUTOSAR Engineer",
  "Embedded Software Engineer",
  "ADAS Engineer",
  "BMS Engineer",
  "Functional Safety Engineer",
  "ECU Engineer",
  "Validation Engineer",
  "Mechanical Design Engineer",
];

export default function AutomotivePage() {
  return (
    <>
      <PageHeader
        title="Automotive & Mobility Solutions"
        subtitle="Driving the Future of Connected Mobility"
        breadcrumbs={[{ label: "Technology Practices" }, { label: "Automotive & Mobility Solutions" }]}
      />

      {/* Intro */}
      <section className="section-bg-white py-14 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl space-y-4">
            <span className="accent-line" />
            <p className="text-base sm:text-lg text-fg-muted leading-relaxed">
              ABIS supports automotive OEMs, electric vehicle companies and product engineering organizations with specialized talent and engineering workforce solutions across embedded automotive software, EV systems and advanced driver-assistance technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Automotive Engineering Services */}
      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-8">
            Automotive Engineering Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {automotiveServices.map((svc) => (
              <div key={svc.title} className="card p-7 card-top-accent space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-abis-pale shrink-0">
                    <Car className="w-5 h-5 text-abis-blue" />
                  </div>
                  <h3 className="text-lg font-bold text-fg">{svc.title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {svc.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                      <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Automotive Standards & Tools */}
      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-2">
              Automotive Standards &amp; Tools
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-7 space-y-4">
              <h3 className="text-lg font-bold text-fg">Standards &amp; Frameworks</h3>
              <div className="flex flex-wrap gap-2.5">
                {standards.map((std) => (
                  <span
                    key={std}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-abis-pale text-abis-blue border border-abis-light"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>

            <div className="card p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Wrench className="w-4 h-4 text-abis-blue" />
                <h3 className="text-lg font-bold text-fg">Engineering Tools</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 rounded-full text-sm font-medium bg-abis-offwhite text-fg-muted border border-abis-light"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Automotive Roles */}
      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-8">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight">
              Key Automotive Roles
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {keyRoles.map((role) => (
              <div key={role} className="card p-5 flex items-center gap-3">
                <Users className="w-4 h-4 text-abis-blue shrink-0" />
                <span className="text-sm font-semibold text-fg">{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="section-bg-white py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Related Services &amp; Practices</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Akshaya Semiconductor Tech", href: "/semiconductor" },
              { label: "IT & Digital Technology", href: "/it-digital-technology" },
              { label: "Permanent Recruitment & Executive Search", href: "/services/permanent-recruitment" },
              { label: "Contract Staffing & Workforce Solutions", href: "/services/contract-staffing" },
              { label: "Industries We Serve", href: "/industries" },
              { label: "Careers at ABIS", href: "/careers" },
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
        title="Build Your Automotive & Mobility Teams With ABIS"
        subtitle="Connect with ABIS to discuss AUTOSAR, EV engineering, ADAS, and embedded automotive workforce solutions."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
