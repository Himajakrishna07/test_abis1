import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { servicesData } from "@/components/ServicesGrid";
import { ArrowRight, Cpu, Car } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "ABIS Recruitment & Staffing Solutions, Corporate Training, and Application Development & Managed Services.",
  robots: { index: false, follow: false },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Recruitment, Staffing & Technology Services"
        subtitle="Comprehensive workforce solutions, learning & development, and application engineering built for enterprise delivery."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {servicesData.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link key={svc.id} href={svc.href} className="card flex flex-col overflow-hidden group">
                  <div className="relative h-44 bg-abis-pale flex items-center justify-center overflow-hidden">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      width={360}
                      height={210}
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
                      <h2 className="text-base font-bold text-fg group-hover:text-abis-blue transition-colors">{svc.title}</h2>
                    </div>
                    <p className="text-sm text-fg-muted leading-relaxed flex-1">{svc.desc}</p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-abis-blue group-hover:text-abis-deep transition-colors">
                      Learn more <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-14 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-xl font-bold text-fg mb-6">Specialized Engineering Practices</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/semiconductor" className="card p-6 flex items-start gap-4 group">
              <div className="p-2.5 rounded-xl bg-abis-pale shrink-0">
                <Cpu className="w-5 h-5 text-abis-blue" />
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-bold text-fg group-hover:text-abis-blue transition-colors">
                  Akshaya Semiconductor Services
                </h3>
                <p className="text-sm text-fg-muted">
                  Chip to Cloud - End-to-End Silicon Engineering across Design, Verification, Physical Design, DFT, Analog, Embedded, Edge &amp; Cloud.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-abis-blue shrink-0 mt-1" />
            </Link>

            <Link href="/automotive" className="card p-6 flex items-start gap-4 group">
              <div className="p-2.5 rounded-xl bg-abis-pale shrink-0">
                <Car className="w-5 h-5 text-abis-blue" />
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-bold text-fg group-hover:text-abis-blue transition-colors">
                  Automotive &amp; Mobility Solutions
                </h3>
                <p className="text-sm text-fg-muted">
                  Embedded Automotive Software, EV Engineering, and ADAS &amp; Autonomous Driving solutions.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-abis-blue shrink-0 mt-1" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's Build the Future Together"
        subtitle="Contact us to discuss permanent hiring, staff augmentation, RPO, VOP, training, or technology solutions."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Industries We Serve"
        secondaryButtonHref="/industries"
      />
    </>
  );
}
