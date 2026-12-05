import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Briefcase, Search, Building2, GraduationCap, Code2 } from "lucide-react";

export const servicesData = [
  {
    id: "permanent-recruitment",
    title: "Direct Hire / Permanent Staffing",
    href: "/services/permanent-recruitment",
    image: "/brand/Recruitment-Services.png",
    tagline: "Software, Cloud, Data & AI, Semiconductor, Automotive, Cyber Security",
    desc: "We help organisations attract and retain top talent through specialized permanent recruitment solutions.",
    icon: Users,
    badge: "Recruitment",
  },
  {
    id: "contract-staffing",
    title: "Staff Augmentation",
    href: "/services/contract-staffing",
    image: "/brand/OS-1.png",
    tagline: "Contract Staffing, Contract-to-Hire, Dedicated Teams & Managed Workforce",
    desc: "Scale teams quickly with highly skilled professionals deployed based on project requirements.",
    icon: Briefcase,
    badge: "Workforce",
  },
  {
    id: "rpo",
    title: "Recruitment Process Outsourcing (RPO)",
    href: "/services/executive-search-rpo#rpo",
    image: "/brand/Executive-Search.png",
    tagline: "Talent Acquisition, Employer Branding, Screening & Onboarding",
    desc: "End-to-end recruitment management designed to reduce cost-per-hire and improve recruiting efficiency.",
    icon: Search,
    badge: "RPO",
  },
  {
    id: "vop",
    title: "Vendor On-Premise (VOP)",
    href: "/services/contract-staffing#vop",
    image: "/brand/OS-1.png",
    tagline: "Large-scale on-site stakeholder coordination",
    desc: "Dedicated recruitment teams working directly with client stakeholders to support large-scale hiring operations.",
    icon: Building2,
    badge: "On-Premise",
  },
  {
    id: "executive-search",
    title: "Executive Search",
    href: "/services/executive-search-rpo#executive-search",
    image: "/brand/Executive-Search.png",
    tagline: "CEO, CTO, CIO, VP Engineering, Delivery & Practice Leadership",
    desc: "Leadership hiring solutions for senior management and executive positions.",
    icon: Search,
    badge: "Leadership",
  },
  {
    id: "corporate-training",
    title: "Corporate Training",
    href: "/services/corporate-training",
    image: "/brand/Corporate-Training.png",
    tagline: "Learning & Development Solutions",
    desc: "Empowering organizations to build future-ready talent across Technical Training and Professional Development.",
    icon: GraduationCap,
    badge: "L&D",
  },
  {
    id: "application-development",
    title: "Application Development & Managed Services",
    href: "/services/application-development",
    image: "/brand/App_dev-1.png",
    tagline: "Accelerating Digital Transformation",
    desc: "ABIS delivers scalable enterprise, web, mobile, cloud, and managed technology solutions designed to improve performance.",
    icon: Code2,
    badge: "Technology",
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
            Our <span className="text-gradient-blue">Services</span>
          </h2>
          <p className="text-base text-fg-muted leading-relaxed">
            Recruitment, staffing solutions, corporate learning, and application engineering built around enterprise delivery.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {servicesData.map((svc) => {
            const Icon = svc.icon;
            return (
              <div key={svc.id} className="card flex flex-col overflow-hidden group">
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
            Explore All Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
