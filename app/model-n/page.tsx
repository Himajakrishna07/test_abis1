import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { CheckCircle2, Layers, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Model N Consulting & Managed Services",
  description:
    "ABIS offers a dedicated Model N consulting and managed services practice covering consulting, implementation support, configuration, integration, application support, and managed services.",
  robots: { index: false, follow: false },
};

const practiceAreas = [
  "Consulting",
  "Implementation Support",
  "Configuration",
  "Integration",
  "Application Support",
  "Managed Services",
];

export default function ModelNPage() {
  return (
    <>
      <PageHeader
        title="Model N Consulting & Managed Services"
        subtitle="Dedicated Model N consulting and managed services practice supporting organizations using the Model N platform and related business processes."
        breadcrumbs={[{ label: "Model N Consulting & Managed Services" }]}
      />

      {/* Practice Overview */}
      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-4">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight">
              Dedicated Model N Practice
            </h2>
            <p className="text-base sm:text-lg text-fg-muted leading-relaxed">
              ABIS offers a dedicated Model N consulting and managed services practice to support organizations using the Model N platform and related business processes. The practice can be positioned around consulting, implementation support, configuration, integration, application support and managed services.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {practiceAreas.map((area) => (
              <div key={area} className="card p-6 card-top-accent flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-abis-pale shrink-0">
                  <Layers className="w-5 h-5 text-abis-blue" />
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0" />
                  <h3 className="text-base font-bold text-fg">{area}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="section-bg-pale py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Related Services &amp; Practices</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Application Development & Managed Services", href: "/services/application-development" },
              { label: "IT & Digital Technology", href: "/it-digital-technology" },
              { label: "Permanent Recruitment & Executive Search", href: "/services/permanent-recruitment" },
              { label: "Contract Staffing & Workforce Solutions", href: "/services/contract-staffing" },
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
        title="Discuss Your Model N Requirements"
        subtitle="Connect with ABIS to discuss Model N consulting, implementation support, configuration, integration, or managed services."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
