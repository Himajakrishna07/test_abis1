import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Life at ABIS",
  description: "Discover the culture, team, and work environment at Akshaya Business IT Solutions (ABIS).",
};

export default function LifeAtAbisPage() {
  return (
    <>
      <PageHeader
        title="Life at ABIS"
        subtitle="A collaborative team, meaningful work, and a commitment to growth — for our people and our clients."
        breadcrumbs={[{ label: "Life at ABIS" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-card-hover">
              <Image
                src="/brand/Life_AT_ABIS.webp"
                alt="ABIS team at work"
                width={650}
                height={430}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-5">
              <span className="accent-line" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-fg">Working at ABIS</h2>
              <p className="text-base text-fg-muted leading-relaxed">
                At ABIS, we believe that good work starts with good people. Our team is collaborative, experienced, and genuinely invested in the outcomes we deliver — for clients and for the candidates we place.
              </p>
              <p className="text-base text-fg-muted leading-relaxed">
                We invest in learning, encourage open communication, and give our team the support they need to do great work. If you are looking for a place where your contributions matter, we would like to hear from you.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-14 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <Image src="/brand/ABIS03.jpg" alt="ABIS office" width={580} height={360} className="rounded-2xl w-full h-auto object-cover shadow-card" />
            <Image src="/brand/ABIS_04.jpg" alt="ABIS team" width={580} height={360} className="rounded-2xl w-full h-auto object-cover shadow-card" />
          </div>
        </div>
      </section>

      <CtaBanner
        title="Join Our Team"
        subtitle="Explore current opportunities or send us your profile for future consideration."
        primaryButtonText="View Careers"
        primaryButtonHref="/careers"
        secondaryButtonText="Contact Us"
        secondaryButtonHref="/contact"
      />
    </>
  );
}
