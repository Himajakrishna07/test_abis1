import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Users,
  Briefcase,
  Search,
  Cpu,
  BrainCircuit,
  Code2,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

export const servicesData = [
  {
    id: "permanent-recruitment",
    title: "1. Permanent Recruitment & Executive Search",
    shortTitle: "Permanent Recruitment & Executive Search",
    href: "/services/permanent-recruitment",
    image: "/brand/Recruitment-Services.png",
    tagline: "Direct Hire & Leadership Search",
    desc: "We help organisations identify and recruit qualified professionals across technology and business functions.",
    bullets: [
      "Software Development and Product Engineering",
      "Cloud, DevOps and Infrastructure",
      "Semiconductor, VLSI, Embedded & Automotive",
      "Executive Search (CEO, CTO, CIO, VP Engineering)",
    ],
    icon: Users,
    badge: "Recruitment",
  },
  {
    id: "contract-staffing",
    title: "2. Contract Staffing & Workforce Solutions",
    shortTitle: "Contract Staffing & Workforce Solutions",
    href: "/services/contract-staffing",
    image: "/brand/OS-1.png",
    tagline: "Flexible & Scalable Workforce Models",
    desc: "We provide flexible and scalable workforce solutions that enable clients to access skilled professionals while adapting to changing business demands.",
    bullets: [
      "Contract Staffing & Contract-to-Hire (C2H)",
      "Temporary and Project-Based Staffing",
      "Staff Augmentation & Dedicated Technical Teams",
      "Managed Workforce Solutions & Payroll Administration",
    ],
    icon: Briefcase,
    badge: "Workforce",
  },
  {
    id: "rpo",
    title: "3. Recruitment Process Outsourcing (RPO) & Managed Hiring",
    shortTitle: "Recruitment Process Outsourcing (RPO) & Managed Hiring",
    href: "/services/executive-search-rpo",
    image: "/brand/Executive-Search.png",
    tagline: "Dedicated Recruitment & Delivery Management",
    desc: "We provide dedicated recruitment support and scalable hiring solutions aligned with client workforce plans, hiring volumes and business objectives.",
    bullets: [
      "End-to-End & Project-Based Recruitment",
      "Dedicated Recruitment Teams",
      "Volume and Niche Hiring",
      "Recruitment Coordination, Delivery & Vendor Management",
    ],
    icon: Search,
    badge: "RPO",
  },
  {
    id: "semiconductor-engineering",
    title: "4. Semiconductor, VLSI, Embedded & Automotive Engineering",
    shortTitle: "Semiconductor, VLSI, Embedded & Automotive Engineering",
    href: "/semiconductor",
    image: "/brand/OS-1.png",
    tagline: "Akshaya Semicon Tech (AST)",
    desc: "Through our specialised engineering practice, Akshaya Semicon Tech (AST), we support semiconductor, embedded, Automotive, and engineering talent requirements across the product development lifecycle.",
    bullets: [
      "ASIC Design, RTL & Design Verification",
      "Physical Design, DFT & Analog/Mixed-Signal",
      "Embedded Systems, Firmware, Linux & Device Drivers",
      "Automotive Embedded, ADAS, EV & Mobility",
    ],
    icon: Cpu,
    badge: "Engineering",
  },
  {
    id: "ai-data-technology",
    title: "5. AI, Data & Digital Technology Solutions",
    shortTitle: "AI, Data & Digital Technology Solutions",
    href: "/ai-data-technology",
    image: "/brand/App_dev-1.png",
    tagline: "Intelligent & Data-Driven Capabilities",
    desc: "We support organisations in accessing specialised technology talent and developing capabilities across intelligent and data-driven technologies.",
    bullets: [
      "AI, Machine Learning, Generative AI & LLMs",
      "Data Engineering, Data Science & NLP",
      "AI Application Development & Integration",
      "Intelligent Automation, Cloud & MLOps",
    ],
    icon: BrainCircuit,
    badge: "AI & Data",
  },
  {
    id: "technology-consulting",
    title: "6. Technology Consulting, Application Development & Managed Services",
    shortTitle: "Technology Consulting, Application Development & Managed Services",
    href: "/services/application-development",
    image: "/brand/App_dev-1.png",
    tagline: "IT Operations, IMS, Cloud & Model N",
    desc: "We support organisations with technology consulting, application development and ongoing technology operations to strengthen business performance and operational efficiency.",
    bullets: [
      "Enterprise, Web & Mobile Application Development",
      "IT Infrastructure, Networking & IMS",
      "Application Support, Maintenance, Cloud & DevOps",
      "Model N Consulting & Technology Modernisation",
    ],
    icon: Code2,
    badge: "Technology",
  },
  {
    id: "corporate-training",
    title: "7. Corporate Training & Skill Development",
    shortTitle: "Corporate Training & Skill Development",
    href: "/services/corporate-training",
    image: "/brand/Corporate-Training.png",
    tagline: "Technical & Professional Upskilling",
    desc: "We help organisations and aspiring professionals strengthen technical and professional capabilities through structured learning and development programmes.",
    bullets: [
      "IT, Software Development, AI, ML & Data Science",
      "Cloud Computing, DevOps & Cybersecurity",
      "Semiconductor & Embedded Systems Training",
      "Corporate Upskilling, Leadership & Professional Development",
    ],
    icon: GraduationCap,
    badge: "L&D",
  },
];

export const deliveryModels = [
  "Permanent and Direct-Hire Engagements",
  "Contract and Contract-to-Hire",
  "Time & Material (T&M)",
  "Project-Based Engagements",
  "Dedicated Offshore and Onsite Teams",
  "Recruitment Process Outsourcing",
  "Managed Services",
  "Application Development and Managed Services",
];

export default function ServicesGrid() {
  return (
    <section className="section-bg-white py-20 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <span className="accent-line" />
          <div className="text-xs font-semibold text-abis-blue uppercase tracking-wider">
            Integrated Workforce, Technology &amp; Business Solutions
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight">
            Our <span className="text-gradient-blue">Services</span>
          </h2>
          <p className="text-base text-fg-muted leading-relaxed">
            At Akshaya Business IT Solutions (ABIS), we deliver integrated workforce and technology solutions that help organisations access specialised talent, strengthen technology capabilities, optimise operations and accelerate business growth.
          </p>
          <p className="text-sm text-fg-subtle leading-relaxed">
            Our services combine domain expertise, flexible engagement models, structured delivery and a people-first approach to address evolving business requirements.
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
                    alt={svc.shortTitle}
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
                      <h3 className="text-base font-bold text-fg group-hover:text-abis-blue transition-colors">
                        {svc.title}
                      </h3>
                      <p className="text-xs font-medium text-abis-mid mt-0.5">{svc.tagline}</p>
                    </div>
                  </div>
                  <p className="text-sm text-fg-muted leading-relaxed">{svc.desc}</p>
                  <ul className="space-y-1.5 flex-1">
                    {svc.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-xs text-fg-subtle">
                        <CheckCircle2 className="w-3.5 h-3.5 text-abis-blue shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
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

        {/* Service Delivery Models */}
        <div className="mt-14 rounded-2xl bg-abis-offwhite border border-abis-light p-7 sm:p-8 space-y-5">
          <div>
            <h3 className="text-xl font-extrabold text-fg">Our Service Delivery Models</h3>
            <p className="text-sm text-fg-muted mt-1">
              ABIS offers flexible engagement models designed around client requirements:
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {deliveryModels.map((model) => (
              <div
                key={model}
                className="bg-white border border-abis-light rounded-xl px-4 py-3 flex items-center gap-2.5 text-sm font-medium text-fg shadow-card"
              >
                <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0" />
                <span>{model}</span>
              </div>
            ))}
          </div>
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
