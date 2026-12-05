import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function AboutTeaser() {
  return (
    <section className="section-bg-pale py-20 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div className="space-y-5 order-2 lg:order-1">
            <span className="accent-line" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight">
              Who <span className="text-gradient-blue">We Are</span>
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              Akshaya Business IT Solutions (ABIS) is a trusted talent and technology partner delivering workforce solutions, engineering services, and digital transformation initiatives across diverse industries.
            </p>
            <p className="text-base text-fg-muted leading-relaxed">
              Since inception, we have successfully supported organizations ranging from startups to Fortune 500 companies in building high-performing teams, accelerating project delivery, and achieving business objectives.
            </p>
            <p className="text-sm text-fg-subtle leading-relaxed">
              Our expertise spans recruitment, staffing, engineering services, consulting, corporate learning, and technology solutions.
            </p>
            <div className="pt-2">
              <Link
                href="/who-we-are"
                className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group"
              >
                About ABIS, Vision &amp; Mission <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-card-hover border border-abis-light bg-white">
            <Image
              src="/brand/ABIS_Office.jpg"
              alt="Akshaya Business IT Solutions office"
              width={650}
              height={430}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
