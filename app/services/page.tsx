import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { servicesData } from "@/components/ServicesGrid";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description: "ABIS offers six specialist service lines: Permanent Recruitment, Contract Staffing, Executive Search & RPO, Corporate Training, HR Advisory, and Application Development.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="Six specialist service lines built for the demands of modern enterprises."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="section-bg-white py-16">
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

      <CtaBanner
        title="Need a Custom Engagement?"
        subtitle="Contact us to discuss a tailored solution for your business."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="About ABIS"
        secondaryButtonHref="/who-we-are"
      />
    </>
  );
}
