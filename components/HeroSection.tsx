import Link from "next/link";
import { ArrowRight, Users, Briefcase } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="section-bg-white py-20 lg:py-28 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Copy */}
          <div className="space-y-7">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-abis-pale border border-abis-light text-abis-blue text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-abis-blue animate-pulse" />
              IT Consulting &amp; Staffing — 20+ Years
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-fg">
              Building Businesses Through{" "}
              <span className="text-gradient-blue">People &amp; Technology.</span>
            </h1>

            {/* Sub-line */}
            <p className="text-lg text-fg-muted leading-relaxed max-w-xl">
              ABIS partners with enterprises across India and the USA to deliver talent solutions, workforce services, and application support — with over two decades of proven results.
            </p>

            {/* Audience paths */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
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
            </div>

            {/* Trust signals */}
            <div className="pt-4 border-t border-abis-light grid grid-cols-3 gap-4 text-xs text-fg-subtle">
              <div className="text-center">
                <div className="text-2xl font-extrabold text-abis-blue">20+</div>
                <div>Years of Experience</div>
              </div>
              <div className="text-center border-x border-abis-light">
                <div className="text-2xl font-extrabold text-abis-blue">3</div>
                <div>Office Locations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-extrabold text-abis-blue">6</div>
                <div>Service Lines</div>
              </div>
            </div>
          </div>

          {/* Right: Services preview card */}
          <div className="relative hidden lg:block">
            <div className="card card-top-accent p-8 space-y-4">
              <div className="text-xs font-semibold text-abis-blue uppercase tracking-wider mb-2">Our Services</div>
              {[
                "Permanent Recruitment",
                "Contract Staffing",
                "Executive Search & RPO",
                "Corporate Training & HR",
                "Application Development",
              ].map((svc, i) => (
                <div key={i} className="flex items-center gap-3 py-2 border-b border-abis-pale last:border-0">
                  <span className="w-2 h-2 rounded-full bg-abis-blue shrink-0" />
                  <span className="text-sm font-medium text-fg">{svc}</span>
                </div>
              ))}
              <Link
                href="/services"
                className="flex items-center justify-between pt-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group"
              >
                Explore all services
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
            {/* Decorative floating badge */}
            <div className="absolute -top-4 -right-4 bg-abis-blue text-white text-xs font-semibold px-4 py-2 rounded-full shadow-btn">
              India &amp; USA
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
