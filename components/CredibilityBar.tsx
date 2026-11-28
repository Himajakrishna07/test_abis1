import { Award, Globe, Building2, Layers } from "lucide-react";

const items = [
  {
    icon: Award,
    title: "20+ Years of Industry Experience",
    desc: "Over two decades of solving complex recruitment and workforce challenges across global markets.",
  },
  {
    icon: Globe,
    title: "Presence Across India & USA",
    desc: "Offices in Hyderabad, Bengaluru, and New Jersey for seamless cross-border delivery.",
  },
  {
    icon: Building2,
    title: "Trusted Business Partnerships",
    desc: "Long-standing relationships with Fortune 500 enterprises, global MNCs, and technology leaders.",
  },
  {
    icon: Layers,
    title: "End-to-End Solutions",
    desc: "Integrated suite spanning permanent staffing, RPO, executive search, corporate training, and application support.",
  },
];

export default function CredibilityBar() {
  return (
    <section className="section-bg-pale py-14 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i} className="card p-6 flex flex-col gap-4 group">
                <div className="p-3 rounded-xl bg-abis-pale group-hover:bg-abis-light transition-colors w-fit">
                  <Icon className="w-5 h-5 text-abis-blue" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-fg mb-1 group-hover:text-abis-blue transition-colors">{item.title}</h3>
                  <p className="text-xs text-fg-subtle leading-relaxed">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
