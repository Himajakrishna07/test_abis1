import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const benefits = [
  "Learning and Development",
  "Career Growth Opportunities",
  "Industry and Technology Exposure",
  "Leadership Mentorship",
  "Recognition and Performance Programs",
  "Collaborative and Diverse Work Environment",
  "Fun @ Work",
  "Festival and Birthday Celebrations",
];

export default function LifeTeaser() {
  return (
    <section className="section-bg-white py-20 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-card-hover border border-abis-light">
            <Image
              src="/brand/Life_AT_ABIS.webp"
              alt="Build your future with ABIS"
              width={700}
              height={460}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Copy */}
          <div className="space-y-5">
            <span className="accent-line" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight">
              Build Your Future <span className="text-gradient-blue">With ABIS</span>
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              Join a team focused on collaboration, learning and professional growth. At ABIS, we value people who take ownership, contribute ideas and are committed to delivering meaningful outcomes for clients and colleagues.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {benefits.map((b) => (
                <div key={b} className="flex items-center gap-2.5 text-sm text-fg-muted">
                  <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0" />
                  {b}
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-abis-blue hover:bg-abis-deep transition-colors shadow-btn"
              >
                Explore Careers <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/life-at-abis"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-abis-blue border-2 border-abis-blue hover:bg-abis-pale transition-colors"
              >
                Life at ABIS <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
