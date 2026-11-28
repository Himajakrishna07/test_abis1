const industries = [
  "Information Technology",
  "Banking & Financial Services",
  "Semiconductors & VLSI",
  "Embedded Systems",
  "Healthcare & Life Sciences",
  "Manufacturing & Industrial",
  "Retail & E-commerce",
  "Telecom & Networking",
  "Automotive",
  "Energy & Utilities",
  "Logistics & Supply Chain",
  "Media & Digital",
];

export default function IndustryEcosystem() {
  return (
    <section className="section-bg-blue py-16 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <span className="inline-block accent-line mx-auto" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-3">
            Industries We Serve
          </h2>
          <p className="text-sm text-fg-muted max-w-xl mx-auto">
            Our consultants work across a broad range of sectors, bringing specialist knowledge to every engagement.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {industries.map((ind) => (
            <span
              key={ind}
              className="px-4 py-2 rounded-full text-sm font-medium bg-white border border-abis-light text-fg-muted hover:border-abis-blue hover:text-abis-blue transition-colors"
            >
              {ind}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
