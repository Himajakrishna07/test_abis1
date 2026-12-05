import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { CheckCircle2, Cpu, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Akshaya Semiconductor Services",
  description:
    "Chip to Cloud - End-to-End Silicon Engineering. Silicon Design, Verification, Physical Design, DFT, Analog & Mixed Signal, Embedded & Firmware, Edge & IoT, and Cloud Platforms.",
  robots: { index: false, follow: false },
};

const capabilities = [
  {
    title: "Silicon Design Services",
    items: [
      "Front-End Design",
      "SoC Architecture",
      "ASIC Design",
      "RTL Development",
      "FPGA Design",
      "IP Development",
      "Microcontroller Design",
    ],
  },
  {
    title: "Verification Engineering",
    items: [
      "Functional Verification",
      "UVM Verification",
      "Emulation",
      "FPGA Prototyping",
      "System Validation",
      "Post-Silicon Validation",
    ],
  },
  {
    title: "Physical Design",
    items: [
      "Floor Planning",
      "Physical Design",
      "Place & Route",
      "Clock Tree Synthesis",
      "Timing Closure",
      "Sign-Off Verification",
    ],
  },
  {
    title: "DFT Engineering",
    items: [
      "Scan Insertion",
      "ATPG",
      "BIST",
      "Test Coverage Analysis",
    ],
  },
  {
    title: "Analog & Mixed Signal Engineering",
    items: [
      "Analog Design",
      "Custom Layout Design",
      "PLL Design",
      "Mixed-Signal Verification",
      "RF Design",
      "Power Management IC Design",
    ],
  },
  {
    title: "Embedded Systems & Firmware",
    items: [
      "Embedded Software Engineering",
      "Embedded C",
      "Embedded C++",
      "Linux Device Drivers",
      "BSP Development",
      "RTOS Development",
      "Middleware Development",
      "Firmware Engineering",
    ],
  },
  {
    title: "Edge & IoT Solutions",
    items: [
      "Connected Devices",
      "Edge Computing",
      "Industrial IoT",
      "Smart Devices",
      "Device Security",
    ],
  },
  {
    title: "Cloud & Connected Platforms",
    items: [
      "Azure Cloud Integration",
      "AWS IoT",
      "Device Connectivity",
      "Telemetry Solutions",
      "Digital Twin Integration",
      "Data Analytics Platforms",
    ],
  },
];

const whySemicon = [
  "Chip-to-Cloud Expertise",
  "Silicon Lifecycle Support",
  "Specialized Semiconductor Recruiters",
  "Engineering Delivery Capability",
  "Flexible Staffing Models",
  "Accelerated Time-to-Market",
  "Access to Niche Engineering Talent",
  "Support for GCCs and Semiconductor Leaders",
];

export default function SemiconductorPage() {
  return (
    <>
      <PageHeader
        title="Akshaya Semiconductor Services"
        subtitle="Chip to Cloud - End-to-End Silicon Engineering. One Partner. Full Stack Engineering."
        breadcrumbs={[{ label: "Semiconductor Services" }]}
      />

      {/* Intro */}
      <section className="section-bg-white py-14 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl space-y-4">
            <span className="accent-line" />
            <p className="text-base sm:text-lg text-fg-muted leading-relaxed">
              Akshaya Semiconductor Services delivers comprehensive semiconductor engineering and talent solutions spanning the entire silicon design lifecycle.
            </p>
            <p className="text-base text-fg-muted leading-relaxed">
              Our Semiconductor Practice supports organizations from concept to commercialization by providing highly specialized engineering expertise across design, verification, implementation, embedded systems, firmware, and cloud-connected platforms.
            </p>
          </div>
        </div>
      </section>

      {/* Capabilities grid */}
      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-8">
            End-to-End Silicon &amp; Systems Capabilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap) => (
              <div key={cap.title} className="card p-6 card-top-accent space-y-4">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-abis-pale shrink-0">
                    <Cpu className="w-4 h-4 text-abis-blue" />
                  </div>
                  <h3 className="text-base font-bold text-fg">{cap.title}</h3>
                </div>
                <ul className="space-y-2">
                  {cap.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-fg-muted">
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

      {/* Why Akshaya Semiconductor Services */}
      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-2">
              Why Akshaya Semiconductor Services?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whySemicon.map((item) => (
              <div key={item} className="card p-5 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-abis-blue shrink-0 mt-0.5" />
                <span className="text-sm font-semibold text-fg">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="section-bg-pale py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Related Services &amp; Industries</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Automotive & Mobility Solutions", href: "/automotive" },
              { label: "Direct Hire / Permanent Staffing", href: "/services/permanent-recruitment" },
              { label: "Staff Augmentation & VOP", href: "/services/contract-staffing" },
              { label: "Industries We Serve", href: "/industries" },
              { label: "Explore Open Roles", href: "/careers" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-white text-abis-blue border border-abis-light hover:bg-abis-pale transition-colors"
              >
                {link.label}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Partner With Akshaya Semiconductor Services"
        subtitle="Connect with our team for chip-to-cloud engineering delivery and specialized semiconductor talent."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Careers at ABIS"
        secondaryButtonHref="/careers"
      />
    </>
  );
}
