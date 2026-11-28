import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Briefcase, Search, GraduationCap, HeartHandshake, Code2 } from "lucide-react";

export const servicesData = [
  {
    id: "permanent-recruitment",
    title: "Permanent Recruitment",
    href: "/services/permanent-recruitment",
    image: "/brand/Recruitment-Services.png",
    tagline: "Precision hiring for long-term impact",
    desc: "End-to-end talent acquisition for key technical and managerial roles, optimised for quality, fit, and retention.",
    icon: Users,
    badge: "Full-Time Talent",
  },
  {
    id: "contract-staffing",
    title: "Contract Staffing",
    href: "/services/contract-staffing",
    image: "/brand/OS-1.png",
    tagline: "Scalable workforce for every project",
    desc: "Specialist technical talent delivered fast — for project sprints, peak demand, or long-term contracts.",
    icon: Briefcase,
    badge: "Agile Workforce",
  },
  {
    id: "executive-search-rpo",
    title: "Executive Search & RPO",
    href: "/services/executive-search-rpo",
    image: "/brand/Executive-Search.png",
    tagline: "Leadership search and outsourced hiring",
    desc: "Discreet senior leadership search and configurable Recruitment Process Outsourcing for enterprise teams.",
    icon: Search,
    badge: "Leadership",
  },
  {
    id: "corporate-training",
    title: "Corporate Training",
    href: "/services/corporate-training",
    image: "/brand/Corporate-Training.png",
    tagline: "Upskilling and capability building",
    desc: "Tailored training programmes that bridge skill gaps and build lasting organisational capability.",
    icon: GraduationCap,
    badge: "Learning",
  },
  {
    id: "hr-services",
    title: "HR Services & Advisory",
    href: "/services/hr-services",
    image: "/brand/HR.jpg",
    tagline: "Strategic HR and organisational development",
    desc: "HR policy design, performance frameworks, leadership coaching, and culture development.",
    icon: HeartHandshake,
    badge: "Advisory",
  },
  {
    id: "application-development",
    title: "Application Development",
    href: "/services/application-development",
    image: "/brand/App_dev-1.png",
    tagline: "Software engineering and support",
    desc: "Full-stack custom development, maintenance, modernisation, and dedicated technical support teams.",
    icon: Code2,
    badge: "Engineering",
  },
];

export default function ServicesGrid() {
  return (
    <section className="section-bg-white py-20 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="accent-line" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight mb-4">
            Specialized Services for{" "}
            <span className="text-gradient-blue">Enterprise Growth</span>
          </h2>
          <p className="text-base text-fg-muted leading-relaxed">
            Our end-to-end capabilities span the full talent and technology lifecycle, configured for the demands of modern businesses.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {servicesData.map((svc) => {
            const Icon = svc.icon;
            return (
              <div key={svc.id} className="card flex flex-col overflow-hidden group">
                {/* Image */}
                <div className="relative h-44 bg-abis-pale flex items-center justify-center overflow-hidden">
                  <Image
                    src={svc.image}
                    alt={svc.title}
                    width={380}
                    height={220}
                    className="h-full w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 text-[11px] font-semibold bg-white border border-abis-light text-abis-blue px-3 py-1 rounded-full">
                    {svc.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1 gap-3">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-abis-pale group-hover:bg-abis-light transition-colors shrink-0">
                      <Icon className="w-4 h-4 text-abis-blue" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-fg group-hover:text-abis-blue transition-colors">{svc.title}</h3>
                      <p className="text-xs font-medium text-abis-mid mt-0.5">{svc.tagline}</p>
                    </div>
                  </div>
                  <p className="text-sm text-fg-muted leading-relaxed flex-1">{svc.desc}</p>
                  <Link
                    href={svc.href}
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group/link"
                  >
                    Learn more
                    <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue border-2 border-abis-blue px-6 py-3 rounded-full hover:bg-abis-pale transition-colors"
          >
            Browse all services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
