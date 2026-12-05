import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import ClientTileGrid from "@/components/ClientTileGrid";
import { Info, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Clients",
  description:
    "Trusted by Industry Leaders — Enterprises, GCCs, Semiconductor, Automotive, and Technology organisations partnering with Akshaya Business IT Solutions (ABIS).",
  robots: { index: false, follow: false },
};

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        title="Trusted by Industry Leaders"
        subtitle="ABIS proudly partners with Fortune 500 organisations, EDA, Digital, AI, Global Capability Centres (GCCs), Semiconductor Companies, Product Engineering Firms, Automotive Leaders, Healthcare Enterprises, and Technology Innovators."
        breadcrumbs={[{ label: "Clients" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-2xl">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight">
              Our Client Network
            </h2>
          </div>

          <ClientTileGrid />

          {/* Pending Case Studies placeholder */}
          <div className="rounded-2xl bg-abis-offwhite border border-abis-light p-5 flex items-start gap-3 text-sm text-fg-muted shadow-card">
            <Info className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="font-semibold text-fg">Case Studies — Content pending from ABIS.</span>{" "}
              Approved client case studies will be published here once finalised by ABIS leadership.
            </div>
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Related Pages</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Our Services", href: "/services" },
              { label: "Semiconductor Services", href: "/semiconductor" },
              { label: "Automotive Solutions", href: "/automotive" },
              { label: "Industries We Serve", href: "/industries" },
              { label: "Who We Are", href: "/who-we-are" },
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
        title="Let's Build the Future Together"
        subtitle="Partner with Akshaya Business IT Solutions (ABIS) for specialized staffing, engineering delivery, and technology services."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
