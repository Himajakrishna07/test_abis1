import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Industry-specific recruitment and engineering capabilities delivered by Akshaya Business IT Solutions (ABIS).",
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

export default function BusinessPracticesPage() {
  return (
    <>
      <PageHeader
        title="Industries We Serve"
        subtitle="Compliance-driven processes and industry-specific recruitment expertise across eight sectors."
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
          <h2 className="text-lg font-bold text-fg mb-4">Related Pages</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Industries Overview", href: "/industries" },
              { label: "Semiconductor Services", href: "/semiconductor" },
              { label: "Automotive Solutions", href: "/automotive" },
              { label: "All Services", href: "/services" },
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
        title="Need a Sector Specialist?"
        subtitle="Contact our team to discuss your talent and engineering requirements."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Our Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
