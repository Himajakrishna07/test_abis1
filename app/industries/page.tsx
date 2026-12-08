import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "ABIS supports Information Technology, Semiconductor & Electronics, Automotive & Mobility, Banking & Financial Services, Healthcare & Life Sciences, Manufacturing, Retail & E-Commerce, and Telecom & Networking.",
  robots: { index: false, follow: false },
};

const industries = [
  {
    name: "Information Technology",
    desc: "Supporting IT Services, Product Engineering, SaaS, Cloud, and Digital Transformation companies.",
  },
  {
    name: "Semiconductor & Electronics",
    desc: "Supporting leading semiconductor companies across ASIC, FPGA, VLSI, Embedded Systems, and Product Engineering.",
  },
  {
    name: "Automotive & Mobility",
    desc: "Providing talent solutions for EV, ADAS, Connected Vehicle, and Automotive Software organizations.",
  },
  {
    name: "Banking, Financial Services & Insurance",
    desc: "Supporting banks, fintech firms, insurance companies, and financial institutions.",
  },
  {
    name: "Healthcare & Life Sciences",
    desc: "Delivering talent solutions for healthcare providers, pharmaceutical firms, biotech companies, and healthcare technology organizations.",
  },
  {
    name: "Manufacturing",
    desc: "Supporting Industry 4.0, Smart Manufacturing, Automation, and Supply Chain organizations.",
  },
  {
    name: "Retail & E-Commerce",
    desc: "Helping retailers and e-commerce businesses scale technology and operational teams.",
  },
  {
    name: "Telecom & Networking",
    desc: "Providing specialized recruitment support for 5G, Networking, Telecommunications, and Infrastructure projects.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        title="Industries We Serve"
        subtitle="Industry-specific recruitment expertise, engineering services, and workforce solutions across eight core verticals."
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind) => (
              <div key={ind.name} className="card p-6 card-top-accent flex flex-col gap-3">
                <h2 className="text-base font-bold text-fg">{ind.name}</h2>
                <p className="text-sm text-fg-muted leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Related Capabilities</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "IT & Digital Technology", href: "/it-digital-technology" },
              { label: "Akshaya Semiconductor Tech", href: "/semiconductor" },
              { label: "Automotive & Mobility Solutions", href: "/automotive" },
              { label: "AI, Data & Intelligent Technology", href: "/ai-data-technology" },
              { label: "Model N Consulting & Managed Services", href: "/model-n" },
              { label: "Recruitment & Staffing Services", href: "/services" },
              { label: "About ABIS", href: "/who-we-are" },
              { label: "Careers at ABIS", href: "/careers" },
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
        title="Looking for Domain-Focused Talent?"
        subtitle="Connect with ABIS to discuss recruitment, staffing, or engineering delivery in your industry."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
