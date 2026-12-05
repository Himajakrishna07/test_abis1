import Link from "next/link";
import { ShieldCheck, Info, ArrowRight } from "lucide-react";
import ClientTileGrid from "./ClientTileGrid";

export default function ClientLogoCarousel() {
  return (
    <section className="section-bg-pale py-16 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6 space-y-10">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-abis-light text-xs font-semibold text-abis-blue">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Clients
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight">
            Trusted by Industry Leaders
          </h2>
          <p className="text-sm sm:text-base text-fg-muted max-w-3xl mx-auto leading-relaxed">
            ABIS proudly partners with Fortune 500 organisations, EDA, Digital, AI, Global Capability Centres (GCCs), Semiconductor Companies, Product Engineering Firms, Automotive Leaders, Healthcare Enterprises, and Technology Innovators.
          </p>
        </div>

        {/* Full client grid */}
        <ClientTileGrid />

        {/* Link to /clients */}
        <div className="text-center">
          <Link
            href="/clients"
            className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group"
          >
            View All Clients
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Pending Case Studies placeholder block */}
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl bg-white border border-abis-light p-5 flex items-start gap-3 text-sm text-fg-muted shadow-card">
            <Info className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <span className="font-semibold text-fg">Case Studies — Content pending from ABIS.</span>{" "}
              Approved client case studies will be published here once finalised by ABIS leadership.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
