import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function LifeTeaser() {
  return (
    <section className="section-bg-pale py-20 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-card-hover">
            <Image
              src="/brand/Life_AT_ABIS.webp"
              alt="Life at ABIS — our team at work"
              width={700}
              height={460}
              className="w-full h-auto object-cover"
            />
          </div>
          {/* Copy */}
          <div className="space-y-5">
            <span className="accent-line" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight">
              Life at <span className="text-gradient-blue">ABIS</span>
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              At ABIS, we believe that the best work comes from people who feel supported, valued, and challenged. Our team is a close-knit group of professionals who bring energy, expertise, and care to every engagement.
            </p>
            <p className="text-base text-fg-muted leading-relaxed">
              We invest in our people — through learning opportunities, a collaborative culture, and meaningful work that makes a difference to the businesses and candidates we serve.
            </p>
            <div className="flex gap-4 pt-2">
              <Link
                href="/life-at-abis"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-abis-blue border-2 border-abis-blue hover:bg-abis-pale transition-colors"
              >
                Our Culture <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-abis-blue hover:bg-abis-deep transition-colors shadow-btn"
              >
                Open Roles <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
