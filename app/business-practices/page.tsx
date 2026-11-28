import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description: "ABIS delivers IT consulting and staffing solutions across a broad range of industries and technology sectors.",
};

const industries = [
  { name: "Information Technology", desc: "Software engineering, cloud, infrastructure, and enterprise applications." },
  { name: "Banking & Financial Services", desc: "Fintech, banking operations, compliance, and digital finance." },
  { name: "Semiconductors & VLSI", desc: "Chip design, embedded firmware, and silicon verification." },
  { name: "Embedded Systems", desc: "Real-time systems, firmware, and hardware-software integration." },
  { name: "Healthcare & Life Sciences", desc: "Clinical systems, medical devices, and regulatory compliance." },
  { name: "Manufacturing & Industrial", desc: "Automation, quality systems, and operational technology." },
  { name: "Retail & E-commerce", desc: "Digital commerce, supply chain, and customer platforms." },
  { name: "Telecom & Networking", desc: "Network engineering, OSS/BSS, and telecommunications." },
  { name: "Automotive", desc: "ADAS, embedded automotive, and vehicle software." },
  { name: "Energy & Utilities", desc: "Smart grid, energy management, and operations technology." },
  { name: "Logistics & Supply Chain", desc: "Warehousing, distribution, and supply chain platforms." },
  { name: "Media & Digital", desc: "Content technology, streaming, and digital platforms." },
];

export default function BusinessPracticesPage() {
  return (
    <>
      <PageHeader
        title="Industries We Serve"
        subtitle="Our consultants bring specialist knowledge across a broad range of sectors."
        breadcrumbs={[{ label: "Industries" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-12">
            <span className="accent-line" />
            <p className="text-base text-fg-muted leading-relaxed">
              ABIS works with clients across a wide range of sectors. Our recruitment and consulting teams understand the specific roles, skills, and challenges within each vertical — allowing us to identify the right talent quickly and accurately.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((ind) => (
              <div key={ind.name} className="card p-6 group">
                <h3 className="font-bold text-fg mb-2 group-hover:text-abis-blue transition-colors">{ind.name}</h3>
                <p className="text-sm text-fg-muted leading-relaxed">{ind.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Need a Sector Specialist?"
        subtitle="Contact our team to find out how we can support your specific industry requirement."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Our Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
