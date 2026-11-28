import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
  primaryButtonText?: string;
  primaryButtonHref?: string;
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

export default function CtaBanner({
  title = "Ready to Work Together?",
  subtitle = "Whether you need the right talent or a technology partner, ABIS is ready to help you move forward.",
  primaryButtonText = "Get in Touch",
  primaryButtonHref = "/contact",
  secondaryButtonText = "Explore Services",
  secondaryButtonHref = "/services",
}: CtaBannerProps) {
  return (
    <section className="section-bg-deep py-20">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">{title}</h2>
        <p className="text-lg text-blue-200 leading-relaxed max-w-2xl mx-auto">{subtitle}</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            href={primaryButtonHref}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-abis-blue bg-white hover:bg-abis-pale transition-colors shadow-btn active:scale-95"
          >
            {primaryButtonText}
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href={secondaryButtonHref}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white border-2 border-blue-400 hover:border-white hover:bg-white/10 transition-colors active:scale-95"
          >
            {secondaryButtonText}
          </Link>
        </div>
      </div>
    </section>
  );
}
