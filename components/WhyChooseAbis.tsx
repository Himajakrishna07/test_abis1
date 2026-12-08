import { CheckCircle2 } from "lucide-react";

const reasons = [
  "Industry-Specialized Talent Expertise",
  "Dedicated Semiconductor & Engineering Practice",
  "AI-Powered Talent Acquisition",
  "Centralized Delivery Model (CDM)",
  "Scalable Workforce Solutions",
  "Global Talent Reach",
  "Quality-Focused Hiring Excellence",
  "Strategic Client Partnerships",
  "End-to-End Workforce Lifecycle Support",
  "Business-Driven Recruitment Approach",
  "People-First Culture",
];

export default function WhyChooseAbis() {
  return (
    <section className="section-bg-white py-16 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <span className="accent-line" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight mb-3">
              Why <span className="text-gradient-blue">ABIS?</span>
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              Domain expertise, flexible engagement models, structured delivery, and a people-first approach across India and the USA.
            </p>
          </div>
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-abis-pale border border-abis-light text-xs font-semibold text-abis-navy w-fit">
            Trusted Delivery, Lasting Partnerships
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reasons.map((reason) => (
            <div key={reason} className="card p-5 card-top-accent flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-abis-blue shrink-0 mt-0.5" />
              <h3 className="text-sm font-bold text-fg leading-snug">{reason}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
