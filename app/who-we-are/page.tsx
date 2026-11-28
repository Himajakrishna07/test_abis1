import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Who We Are",
  description: "About Akshaya Business IT Solutions (ABIS) — our story, values, and team across India and the USA.",
};

export default function WhoWeArePage() {
  return (
    <>
      <PageHeader
        title="Who We Are"
        subtitle="ABIS is an established IT consulting and staffing partner with over two decades of experience across India and the USA."
        breadcrumbs={[{ label: "Who We Are" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="accent-line" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-fg">Our Story</h2>
              <p className="text-base text-fg-muted leading-relaxed">
                Akshaya Business IT Solutions (ABIS) was founded in Hyderabad with a focus on providing specialist IT staffing and consulting services to growing enterprises. Over two decades later, we operate from offices in Hyderabad, Bengaluru, and New Jersey — serving clients across India and the USA.
              </p>
              <p className="text-base text-fg-muted leading-relaxed">
                Our six service lines — permanent recruitment, contract staffing, executive search, RPO, corporate training, HR advisory, and application development — have been built around one principle: doing right by our clients and candidates, every time.
              </p>
              <ul className="space-y-3">
                {[
                  "20+ years in IT consulting and staffing",
                  "Offices in Hyderabad, Bengaluru, and New Jersey",
                  "Serving leading MNCs and technology enterprises",
                  "Deep domain expertise across technology sectors",
                ].map((pt, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-fg-muted">
                    <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-card-hover">
              <Image src="/brand/ABIS_Office_02.jpg" alt="ABIS team" width={650} height={450} className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-14 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-10">
            <span className="accent-line" />
            <h2 className="text-2xl font-extrabold text-fg mb-3">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "Integrity", desc: "We act with transparency and honesty in every client, candidate, and partner relationship." },
              { title: "Expertise", desc: "Our team brings genuine domain depth — not generic processes — to every engagement." },
              { title: "Partnership", desc: "We work as an extension of your team, invested in your outcomes over the long term." },
            ].map((v, i) => (
              <div key={i} className="card p-6 card-top-accent">
                <h3 className="font-bold text-fg mb-2">{v.title}</h3>
                <p className="text-sm text-fg-muted leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Ready to Work With Us?"
        subtitle="Contact our team to discuss how ABIS can support your business."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Our Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
