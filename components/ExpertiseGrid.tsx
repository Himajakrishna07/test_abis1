import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const expertiseList = [
  { title: "Permanent Recruitment & Executive Search", href: "/services/permanent-recruitment" },
  { title: "Contract Staffing & Workforce Solutions", href: "/services/contract-staffing" },
  { title: "Recruitment Process Outsourcing (RPO)", href: "/services/executive-search-rpo" },
  { title: "IT & Digital Technology", href: "/it-digital-technology" },
  { title: "IMS & Networking / Infrastructure Management", href: "/it-digital-technology#ims-networking" },
  { title: "Akshaya SemiCon Tech (Semiconductor & Embedded)", href: "/semiconductor" },
  { title: "Automotive & Mobility Solutions", href: "/automotive" },
  { title: "AI, Data & Intelligent Technology", href: "/ai-data-technology" },
  { title: "Model N Consulting & Managed Services", href: "/model-n" },
  { title: "Application Development & Managed Services", href: "/services/application-development" },
  { title: "Corporate Training & Skill Development", href: "/services/corporate-training" },
  { title: "Industries We Serve", href: "/industries" },
];

export default function ExpertiseGrid() {
  return (
    <section className="section-bg-pale py-16 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-10">
          <span className="accent-line" />
          <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-3">
            Practices &amp; Solutions
          </h2>
          <p className="text-base text-fg-muted leading-relaxed">
            Integrated workforce, specialized engineering, and technology solutions spanning every core practice at ABIS.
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
