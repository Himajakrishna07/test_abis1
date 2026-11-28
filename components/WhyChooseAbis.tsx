import { ShieldCheck, Users, Cpu, Settings2, FastForward, CheckCircle2 } from "lucide-react";

const pillars = [
  {
    icon: ShieldCheck,
    title: "Two Decades of Proven Experience",
    desc: "Since the early 2000s, ABIS has partnered with enterprises through evolving technology and workforce cycles, delivering quality across every engagement.",
  },
  {
    icon: Users,
    title: "Trusted Client Relationships",
    desc: "We work as an integrated extension of our clients' teams — with multi-year delivery trust, transparency, and clear accountability.",
  },
  {
    icon: Cpu,
    title: "Deep Technical Specialisation",
    desc: "Our consultants have domain expertise in semiconductors, embedded software, cloud, fintech, industrial engineering, and more.",
  },
  {
    icon: Settings2,
    title: "Flexible Delivery Models",
    desc: "Whether you need high-volume contract staffing, executive search, or enterprise-wide RPO, our models adapt to your constraints.",
  },
  {
    icon: FastForward,
    title: "Recruitment Process Optimisation",
    desc: "We resolve friction across the hiring lifecycle — reducing time-to-hire, minimising dropouts, and improving offer-to-joining ratios.",
  },
  {
    icon: CheckCircle2,
    title: "Multi-Location Delivery",
    desc: "Teams across Hyderabad, Bengaluru, and New Jersey enable cross-border sourcing, broader coverage, and compliant deployment.",
  },
];

export default function WhyChooseAbis() {
  return (
    <section className="section-bg-white py-20 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <span className="accent-line" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight mb-4">
            Why Enterprises{" "}
            <span className="text-gradient-blue">Choose ABIS</span>
          </h2>
          <p className="text-base text-fg-muted leading-relaxed">
            In a crowded market, ABIS stands apart as a focused consulting partner built on domain depth, consistent delivery, and long-term relationships.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <div key={i} className="card p-7 flex flex-col gap-4 group">
                <div className="p-3 rounded-xl bg-abis-pale group-hover:bg-abis-blue transition-colors w-fit">
                  <Icon className="w-5 h-5 text-abis-blue group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-base font-bold text-fg group-hover:text-abis-blue transition-colors">{p.title}</h3>
                <p className="text-sm text-fg-muted leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
