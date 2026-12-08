import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import ClientTileGrid from "@/components/ClientTileGrid";
import { clients } from "@/data/clients";
import { Info, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Clients & Case Studies",
  description:
    "Trusted by Industry Leaders — Enterprises, GCCs, Semiconductor, Automotive, and Technology organisations partnering with Akshaya Business IT Solutions (ABIS).",
  robots: { index: false, follow: false },
};

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        title="Trusted by Industry Leaders"
        subtitle="ABIS works with organizations across IT services, digital technology, semiconductor, EDA, AI, Global Capability Centres, product engineering, automotive and other technology-driven sectors."
        breadcrumbs={[{ label: "Clients & Case Studies" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-2xl">
              <span className="accent-line" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight">
                Our Client Network
              </h2>
              <p className="mt-2 text-sm sm:text-base text-fg-muted leading-relaxed">
                We aim to build long-term client relationships through responsive delivery, domain-focused talent solutions and a collaborative engagement model. Select any verified client tile to visit their official website.
              </p>
            </div>
            <div className="inline-flex items-center self-start sm:self-auto px-4 py-1.5 rounded-full bg-abis-pale border border-abis-light text-xs font-semibold text-abis-navy shrink-0">
              {clients.length} clients
            </div>
          </div>

          <ClientTileGrid />

          {/* Case Studies placeholder */}
          <div className="rounded-2xl bg-abis-offwhite border border-abis-light p-5 flex items-start gap-3 text-sm text-fg-muted shadow-card">
            <Info className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="font-semibold text-fg">Case Studies — Content pending from ABIS.</span>{" "}
              Approved client case studies covering Client/Industry, Business Challenge, ABIS Solution, Skills/Services Delivered, and Outcome will be published here once client approvals are finalised.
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
              { label: "Akshaya Semiconductor Tech", href: "/semiconductor" },
              { label: "Automotive & Mobility Solutions", href: "/automotive" },
              { label: "Industries We Serve", href: "/industries" },
              { label: "About ABIS", href: "/who-we-are" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-white text-abis-blue border border-abis-light hover:bg-abis-pale transition-colors"
              >
                {link.label}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's Build the Future Together"
        subtitle="Connect with ABIS to discuss your talent acquisition, workforce, engineering and technology requirements."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
