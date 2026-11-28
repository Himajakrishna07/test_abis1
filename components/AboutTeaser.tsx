import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const points = [
  "20+ years of experience in IT consulting and staffing",
  "Offices in Hyderabad, Bengaluru, and New Jersey",
  "Serving Fortune 500 enterprises and technology leaders",
  "Six service lines from recruitment to application development",
];

export default function AboutTeaser() {
  return (
    <section className="section-bg-pale py-20 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Copy */}
          <div className="space-y-6 order-2 lg:order-1">
            <span className="accent-line" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight">
              About <span className="text-gradient-blue">Akshaya Business IT Solutions</span>
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              ABIS is an established IT consulting and staffing partner with roots going back over two decades. We work with enterprises to find, develop, and retain the people and technology capabilities they need to grow.
            </p>
            <ul className="space-y-3">
              {points.map((pt, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-fg-muted">
                  <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                  {pt}
                </li>
              ))}
            </ul>
            <Link
              href="/who-we-are"
              className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group"
            >
              Our Story <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-card-hover">
            <Image
              src="/brand/ABIS_Office.jpg"
              alt="ABIS office"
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
