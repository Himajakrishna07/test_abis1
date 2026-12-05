import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const expertiseList = [
  { title: "Permanent Staffing", href: "/services/permanent-recruitment" },
  { title: "Staff Augmentation", href: "/services/contract-staffing" },
  { title: "Recruitment Process Outsourcing (RPO)", href: "/services/executive-search-rpo#rpo" },
  { title: "Vendor On-Premise (VOP)", href: "/services/contract-staffing#vop" },
  { title: "Executive Search", href: "/services/executive-search-rpo#executive-search" },
  { title: "Semiconductor Engineering Services", href: "/semiconductor" },
  { title: "Automotive Engineering Solutions", href: "/automotive" },
  { title: "Corporate Training", href: "/services/corporate-training" },
  { title: "Application Development & Managed Services", href: "/services/application-development" },
];

export default function ExpertiseGrid() {
  return (
    <section className="section-bg-pale py-16 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <span className="accent-line" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-3">
            Our Expertise
          </h2>
          <p className="text-base text-fg-muted leading-relaxed">
            End-to-end talent, engineering, and technology capabilities across nine practice areas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {expertiseList.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="card p-5 flex items-center justify-between gap-3 group"
            >
              <span className="flex items-center gap-3 text-sm font-semibold text-fg group-hover:text-abis-blue transition-colors">
                <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0" />
                {item.title}
              </span>
              <ArrowRight className="w-4 h-4 text-abis-mid shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
