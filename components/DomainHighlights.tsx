import Link from "next/link";
import { Cpu, Car, Code2, BrainCircuit, ArrowRight, CheckCircle2 } from "lucide-react";

const practices = [
  {
    eyebrow: "IT & Digital | IMS & Networking",
    title: "IT & Digital Technology",
    desc: "Talent acquisition and workforce solutions across software engineering, enterprise applications, cloud, infrastructure management, and technology support.",
    items: [
      "Java, .NET, Python, Full-Stack & Frontend/Backend",
      "Cloud Platforms, DevOps, SRE & QA Test Automation",
      "IMS, Network Engineering, Server & Database Administration",
      "Monitoring, Observability & IT Service Operations",
    ],
    href: "/it-digital-technology",
    cta: "Explore IT & Digital Technology",
    icon: Code2,
  },
  {
    eyebrow: "Chip to Cloud – End-to-End Silicon Engineering",
    title: "Akshaya Semiconductor Tech",
    desc: "Supporting semiconductor and product engineering organizations across silicon design, verification, implementation, embedded systems, firmware, and connected platforms.",
    items: [
      "SoC Architecture, ASIC Design, RTL, FPGA & IP",
      "Functional Verification, UVM, Emulation & Post-Silicon",
      "Physical Design, DFT & Analog/Mixed-Signal Engineering",
      "Embedded Systems, Firmware, Edge, IoT & Cloud Platforms",
    ],
    href: "/semiconductor",
    cta: "Explore Akshaya SemiCon Tech",
    icon: Cpu,
  },
  {
    eyebrow: "Driving the Future of Connected Mobility",
    title: "Automotive & Mobility Solutions",
    desc: "Specialized talent and engineering workforce solutions for automotive OEMs, EV companies, and product engineering organizations.",
    items: [
      "Embedded Automotive Software (AUTOSAR, CAN/LIN, ECU)",
      "EV Engineering (BMS, Power Electronics, Motor Control)",
      "ADAS & Autonomous Driving (Radar, LiDAR, Sensor Fusion)",
      "ISO 26262, ASPICE, MISRA-C & Engineering Tools",
    ],
    href: "/automotive",
    cta: "Explore Automotive & Mobility",
    icon: Car,
  },
  {
    eyebrow: "Turning Data and Intelligence into Business Value",
    title: "AI, Data & Intelligent Technology",
    desc: "Specialized AI, Generative AI, data engineering, and MLOps capabilities alongside dedicated Model N Consulting & Managed Services.",
    items: [
      "AI, Machine Learning, Deep Learning, NLP & Vision",
      "Generative AI, LLMs, Prompt Engineering & RAG",
      "Data Engineering, BI, MLOps & AI Workflow Automation",
      "Model N Consulting, Implementation & Managed Services",
    ],
    href: "/ai-data-technology",
    cta: "Explore AI, Data & Technology",
    icon: BrainCircuit,
  },
];

export default function DomainHighlights() {
  return (
    <section className="section-bg-pale py-20 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <span className="accent-line" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight mb-3">
            Technology <span className="text-gradient-blue">Practices</span>
          </h2>
          <p className="text-base text-fg-muted leading-relaxed">
            Dedicated engineering and technology practices across IT &amp; Digital, IMS &amp; Networking, Semiconductor &amp; Embedded, Automotive, and AI &amp; Data.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {practices.map((practice) => {
            const Icon = practice.icon;
            return (
              <div key={practice.title} className="card card-top-accent p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-abis-pale">
                      <Icon className="w-5 h-5 text-abis-blue" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-abis-blue uppercase tracking-wider">
                        {practice.eyebrow}
                      </div>
                      <h3 className="text-xl font-extrabold text-fg">{practice.title}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-fg-muted leading-relaxed">{practice.desc}</p>
                  <ul className="space-y-2.5 pt-1">
                    {practice.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                        <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={practice.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group w-fit"
                >
                  {practice.cta}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
