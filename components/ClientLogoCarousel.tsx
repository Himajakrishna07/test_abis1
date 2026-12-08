import Link from "next/link";
import { ShieldCheck, Info, ArrowRight } from "lucide-react";
import { clients } from "@/data/clients";
import ClientTileCard from "@/components/ClientTileCard";

const midpoint = Math.ceil(clients.length / 2);
const row1 = clients.slice(0, midpoint);
const row2 = [...clients.slice(midpoint)].reverse();

export default function ClientLogoCarousel() {
  return (
    <section className="section-bg-pale py-16 border-b border-abis-light overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-abis-light text-xs font-semibold text-abis-blue mb-4">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          Clients &amp; Case Studies
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-3">
          Trusted by Industry Leaders
        </h2>
        <p className="text-sm sm:text-base text-fg-muted max-w-3xl mx-auto leading-relaxed">
          ABIS works with organizations across IT services, digital technology, semiconductor, EDA, AI, Global Capability Centres, product engineering, automotive and other technology-driven sectors. We aim to build long-term client relationships through responsive delivery, domain-focused talent solutions and a collaborative engagement model.
        </p>
        <div className="mt-6">
          <Link
            href="/clients"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-abis-light text-sm font-semibold text-abis-blue shadow-card hover:bg-abis-blue hover:text-white hover:border-abis-blue hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:ring-offset-2 transition-all duration-200 group"
          >
            View all clients
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Row 1 (scrolls left to right) */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="motion-reduce:hidden absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-abis-offwhite to-transparent z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="motion-reduce:hidden absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-abis-offwhite to-transparent z-10 pointer-events-none"
        />
        <div className="flex overflow-hidden motion-reduce:overflow-visible motion-reduce:max-w-7xl motion-reduce:mx-auto motion-reduce:px-6 py-4 select-none group">
          <div
            style={{ animationDuration: "85s" }}
            className="flex shrink-0 items-center gap-5 pr-5 animate-marquee-reverse motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:shrink motion-reduce:gap-4 motion-reduce:pr-0 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
          >
            {[...row1, ...row1].map((client, idx) => (
              <ClientTileCard
                key={`r1-${client.slug}-${idx}`}
                client={client}
                variant="marquee"
                isDuplicate={idx >= row1.length}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 (reverse order, scrolls right to left) */}
      <div className="relative mt-2">
        <div
          aria-hidden="true"
          className="motion-reduce:hidden absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-abis-offwhite to-transparent z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="motion-reduce:hidden absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-abis-offwhite to-transparent z-10 pointer-events-none"
        />
        <div className="flex overflow-hidden motion-reduce:overflow-visible motion-reduce:max-w-7xl motion-reduce:mx-auto motion-reduce:px-6 py-4 select-none group">
          <div
            style={{ animationDuration: "85s" }}
            className="flex shrink-0 items-center gap-5 pr-5 animate-marquee motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:shrink motion-reduce:gap-4 motion-reduce:pr-0 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]"
          >
            {[...row2, ...row2].map((client, idx) => (
              <ClientTileCard
                key={`r2-${client.slug}-${idx}`}
                client={client}
                variant="marquee"
                isDuplicate={idx >= row2.length}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Case Studies placeholder block */}
      <div className="max-w-4xl mx-auto px-6 mt-8">
        <div className="rounded-2xl bg-white border border-abis-light p-5 flex items-start gap-3 text-sm text-fg-muted shadow-card">
          <Info className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="font-semibold text-fg">Case Studies — Content pending from ABIS.</span>{" "}
            Approved client engagements covering Client/Industry, Business Challenge, ABIS Solution, Skills/Services Delivered, and Outcome will be published here once client approvals are finalised.
          </div>
        </div>
      </div>
    </section>
  );
}
