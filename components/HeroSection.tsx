import Link from "next/link";
import { ArrowRight, Users, Briefcase, Cpu } from "lucide-react";

const focusAreas = [
  { label: "Permanent Recruitment & Executive Search", href: "/services/permanent-recruitment" },
  { label: "Contract Staffing & Workforce Solutions", href: "/services/contract-staffing" },
  { label: "RPO & Managed Hiring", href: "/services/executive-search-rpo" },
  { label: "IT & Digital | IMS & Networking", href: "/it-digital-technology" },
  { label: "Akshaya SemiCon Tech (Semiconductor & Embedded)", href: "/semiconductor" },
  { label: "Automotive & Mobility Solutions", href: "/automotive" },
  { label: "AI, Data & Intelligent Technology", href: "/ai-data-technology" },
  { label: "Model N Consulting & Managed Services", href: "/model-n" },
  { label: "Corporate Training & Skill Development", href: "/services/corporate-training" },
];

export default function HeroSection() {
  return (
    <section className="section-bg-white py-16 lg:py-24 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Copy */}
          <div className="lg:col-span-7 space-y-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-abis-pale border border-abis-light text-abis-blue text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-abis-blue" />
              Talent, Technology &amp; Workforce Solutions
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-[3rem] font-extrabold tracking-tight leading-[1.12] text-fg">
              Transforming Businesses Through{" "}
              <span className="text-gradient-blue">Talent, Technology &amp; Innovation</span>
            </h1>

            {/* CEO-approved Home intro paragraphs */}
            <div className="space-y-4 text-base sm:text-lg text-fg-muted leading-relaxed max-w-2xl">
              <p>
                Akshaya Business IT Solutions (ABIS) is a global workforce and technology solutions partner helping organizations build high-performing teams, accelerate innovation, and achieve business excellence.
              </p>
              <p className="text-base text-fg-subtle leading-relaxed">
                With deep expertise across Information Technology, Engineering, Semiconductor, Embedded Systems, Automotive Technologies, Artificial Intelligence, and Digital Transformation, we deliver specialised talent and scalable workforce solutions to Fortune 500 companies, Global Capability Centres (GCCs), Product Engineering firms, and fast-growing technology enterprises worldwide.
              </p>
            </div>

            {/* Specialized Division Callout */}
            <div className="rounded-2xl bg-abis-offwhite border border-abis-light p-5 space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-abis-blue uppercase tracking-wider">
                <Cpu className="w-4 h-4 shrink-0" aria-hidden="true" />
                Specialized Semiconductor &amp; Embedded Engineering Division
              </div>
              <p className="text-sm text-fg-muted leading-relaxed">
                <strong className="text-fg">Akshaya SemiCon Tech</strong>, the Semiconductor and Engineering Services division of ABIS, focuses on delivering niche talent and engineering solutions across the semiconductor product lifecycle.
              </p>
              <p className="text-xs font-semibold text-abis-navy italic">
                Because great businesses are built by great people.
              </p>
            </div>

            {/* Audience paths + Primary CTA */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/contact"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white bg-abis-blue hover:bg-abis-deep transition-colors shadow-btn hover:shadow-btn-hover active:scale-95"
              >
                <Users className="w-4 h-4" />
                Hire Talent
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/careers"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-abis-blue bg-white border-2 border-abis-blue hover:bg-abis-pale transition-colors active:scale-95"
              >
                <Briefcase className="w-4 h-4" />
                Find a Career
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm text-fg-muted bg-abis-offwhite border border-abis-light hover:text-abis-blue hover:bg-abis-pale transition-colors"
              >
                Explore Services
              </Link>
            </div>
          </div>

          {/* Right: Core Focus Areas card */}
          <div className="lg:col-span-5 relative">
            <div className="card card-top-accent p-7 space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xs font-semibold text-abis-blue uppercase tracking-wider">Services &amp; Practices</div>
                <span className="text-xs font-medium text-fg-subtle">India &bull; USA</span>
              </div>
              <div className="divide-y divide-abis-pale">
                {focusAreas.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center justify-between py-2.5 text-sm font-medium text-fg hover:text-abis-blue transition-colors group"
                  >
                    <span className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-abis-blue shrink-0" />
                      {item.label}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-abis-mid opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                ))}
              </div>
              <Link
                href="/services"
                className="flex items-center justify-between pt-2 border-t border-abis-light text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group"
              >
                Explore all services &amp; delivery models
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
