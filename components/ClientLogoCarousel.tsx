import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Info, ArrowRight } from "lucide-react";
import { clients, type ClientEntry } from "@/data/clients";

const row1 = clients.slice(0, 15);
const row2 = [...clients.slice(15)].reverse();

function MarqueeTile({
  client,
  isDuplicate,
}: {
  client: ClientEntry;
  isDuplicate: boolean;
}) {
  const hiddenClass = isDuplicate ? "motion-reduce:hidden" : "";
  const isLinked = Boolean(client.url);

  const inner = client.logo ? (
    <Image
      src={client.logo}
      alt={`${client.name} logo`}
      width={120}
      height={48}
      className="max-h-10 w-auto object-contain grayscale opacity-80 group-hover/tile:grayscale-0 group-hover/tile:opacity-100 group-focus-visible/tile:grayscale-0 group-focus-visible/tile:opacity-100 transition-all duration-300"
    />
  ) : (
    <span
      className={`text-[11px] font-semibold text-abis-navy leading-tight line-clamp-3 transition-colors duration-300 ${
        isLinked
          ? "opacity-85 group-hover/tile:opacity-100 group-hover/tile:text-abis-blue group-focus-visible/tile:opacity-100 group-focus-visible/tile:text-abis-blue"
          : "opacity-85"
      }`}
    >
      {client.name}
    </span>
  );

  const baseClass = client.logo
    ? `group/tile flex shrink-0 items-center justify-center h-16 w-36 px-4 rounded-xl bg-white border border-abis-light shadow-card transition-all ${hiddenClass}`
    : `group/tile flex shrink-0 items-center justify-center h-16 w-36 px-3 rounded-xl bg-abis-pale border border-abis-light shadow-card text-center transition-all ${hiddenClass}`;

  if (client.url) {
    const interactiveClass = client.logo
      ? "hover:shadow-card-hover hover:border-abis-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:border-abis-blue"
      : "hover:bg-white hover:shadow-card-hover hover:border-abis-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-blue focus-visible:bg-white focus-visible:border-abis-blue";

    return (
      <a
        href={client.url}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isDuplicate ? -1 : 0}
        aria-hidden={isDuplicate || undefined}
        aria-label={
          isDuplicate ? undefined : `Visit ${client.name} website (opens in a new tab)`
        }
        className={`${baseClass} ${interactiveClass}`}
      >
        {inner}
      </a>
    );
  }

  return (
    <div
      aria-hidden={isDuplicate || undefined}
      className={baseClass}
    >
      {inner}
    </div>
  );
}

export default function ClientLogoCarousel() {
  return (
    <section className="section-bg-pale py-16 border-b border-abis-light overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-abis-light text-xs font-semibold text-abis-blue mb-4">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          Clients
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-3">
          Trusted by Industry Leaders
        </h2>
        <p className="text-sm sm:text-base text-fg-muted max-w-3xl mx-auto leading-relaxed">
          ABIS proudly partners with Fortune 500 organisations, EDA, Digital, AI, Global Capability Centres (GCCs), Semiconductor Companies, Product Engineering Firms, Automotive Leaders, Healthcare Enterprises, and Technology Innovators.
        </p>
      </div>

      {/* Row 1 (scrolls left to right) */}
      <div className="relative">
        <div className="motion-reduce:hidden absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-abis-offwhite to-transparent z-10 pointer-events-none" />
        <div className="motion-reduce:hidden absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-abis-offwhite to-transparent z-10 pointer-events-none" />
        <div className="flex overflow-hidden motion-reduce:overflow-visible motion-reduce:max-w-7xl motion-reduce:mx-auto motion-reduce:px-6 py-3 select-none group">
          <div className="flex shrink-0 items-center gap-5 pr-5 animate-marquee-reverse motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:shrink motion-reduce:pr-0 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
            {[...row1, ...row1].map((client, idx) => (
              <MarqueeTile
                key={`r1-${client.slug}-${idx}`}
                client={client}
                isDuplicate={idx >= row1.length}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 (reverse order, scrolls right to left) */}
      <div className="relative mt-4">
        <div className="motion-reduce:hidden absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-abis-offwhite to-transparent z-10 pointer-events-none" />
        <div className="motion-reduce:hidden absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-abis-offwhite to-transparent z-10 pointer-events-none" />
        <div className="flex overflow-hidden motion-reduce:overflow-visible motion-reduce:max-w-7xl motion-reduce:mx-auto motion-reduce:px-6 py-3 select-none group">
          <div className="flex shrink-0 items-center gap-5 pr-5 animate-marquee motion-reduce:animate-none motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:shrink motion-reduce:pr-0 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
            {[...row2, ...row2].map((client, idx) => (
              <MarqueeTile
                key={`r2-${client.slug}-${idx}`}
                client={client}
                isDuplicate={idx >= row2.length}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Link to /clients */}
      <div className="mt-8 text-center">
        <Link
          href="/clients"
          className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group"
        >
          View All Clients
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {/* Pending Case Studies placeholder block */}
      <div className="max-w-4xl mx-auto px-6 mt-8">
        <div className="rounded-2xl bg-white border border-abis-light p-5 flex items-start gap-3 text-sm text-fg-muted shadow-card">
          <Info className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <span className="font-semibold text-fg">Case Studies — Content pending from ABIS.</span>{" "}
            Approved client case studies will be published here once finalised by ABIS leadership.
          </div>
        </div>
      </div>
    </section>
  );
}
