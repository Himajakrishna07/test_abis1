import { Award, Globe, Building2, Layers } from "lucide-react";

const items = [
  {
    icon: Award,
    title: "Industry-Specific Recruitment Expertise",
    desc: "Dedicated recruitment teams across IT, Semiconductor, Automotive, and enterprise sectors.",
  },
  {
    icon: Globe,
    title: "Hyderabad • Bengaluru • USA",
    desc: "Multi-location talent and technology delivery across India and the USA.",
  },
  {
    icon: Building2,
    title: "Trusted by Leading Enterprises",
    desc: "Supporting Fortune 500 enterprises, Global Capability Centres (GCCs), and OEMs.",
  },
  {
    icon: Layers,
    title: "Chip-to-Cloud Solutions",
    desc: "Permanent staffing, staff augmentation, RPO, VOP, executive search, training, and application delivery.",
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
