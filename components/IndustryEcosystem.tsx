import Link from "next/link";
import { ArrowRight } from "lucide-react";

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

export default function IndustryEcosystem() {
  return (
    <section className="section-bg-blue py-16 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-2">
              Industries We Serve
            </h2>
            <p className="text-sm text-fg-muted max-w-xl">
              Specialized recruitment, engineering, and workforce solutions across eight core sectors.
            </p>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors shrink-0 group"
          >
            View All Industries
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((ind) => (
            <div key={ind.name} className="card p-5 flex flex-col gap-2">
              <h3 className="text-sm font-bold text-fg">{ind.name}</h3>
              <p className="text-xs text-fg-muted leading-relaxed">{ind.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
