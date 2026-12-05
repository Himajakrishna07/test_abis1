import { CheckCircle2 } from "lucide-react";

const reasons = [
  "Industry-Specific Recruitment Expertise",
  "Chip-to-Cloud Engineering Solutions",
  "PAN-India Talent Network presence in multiple locations",
  "Dedicated Recruitment Teams",
  "Fast Turnaround Time",
  "Scalable Workforce Models",
  "Compliance-Driven Processes",
  "Trusted by Leading Enterprises",
];

export default function WhyChooseAbis() {
  return (
    <section className="section-bg-white py-16 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <span className="accent-line" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight mb-3">
            Why <span className="text-gradient-blue">ABIS?</span>
          </h2>
          <p className="text-base text-fg-muted leading-relaxed">
            Built to deliver reliable talent, engineering capability, and scalable workforce models across India and the USA.
          </p>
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
