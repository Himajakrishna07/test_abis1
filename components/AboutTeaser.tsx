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
              Akshaya Business IT Solutions (ABIS) is a talent and technology solutions company delivering workforce solutions, engineering capabilities and technology services across multiple industries. Our service portfolio brings together recruitment and staffing, specialized engineering talent, consulting, corporate learning and technology solutions.
            </p>
            <p className="text-base text-fg-muted leading-relaxed">
              We support organizations in identifying the capabilities they need, accessing qualified professionals and scaling teams in line with project and business priorities. Our approach is built on collaboration, accountability, delivery discipline and long-term relationships.
            </p>
            <div className="pt-2">
              <Link
                href="/who-we-are"
                className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group"
              >
                About ABIS, Vision, Mission &amp; Values <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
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
