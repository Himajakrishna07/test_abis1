import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { servicesData, deliveryModels } from "@/components/ServicesGrid";
import { ArrowRight, Cpu, Car, Code2, BrainCircuit, Layers, CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Recruitment & Staffing Solutions, Semiconductor Engineering, AI & Data Technology, Model N Consulting, Corporate Training, and Application Development by ABIS.",
  robots: { index: false, follow: false },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Recruitment, Staffing & Technology Services"
        subtitle="ABIS helps organizations attract, assess and engage talent across technology and business-critical functions, aligned to the role, skill requirements, hiring volume and delivery timelines."
        breadcrumbs={[{ label: "Services" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div className="max-w-3xl space-y-3">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg">
              Integrated Workforce, Technology &amp; Business Solutions
            </h2>
            <p className="text-base text-fg-muted leading-relaxed">
              At Akshaya Business IT Solutions (ABIS), we deliver integrated workforce and technology solutions that help organisations access specialised talent, strengthen technology capabilities, optimise operations and accelerate business growth. Our services combine domain expertise, flexible engagement models, structured delivery and a people-first approach to address evolving business requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {servicesData.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link key={svc.id} href={svc.href} className="card flex flex-col overflow-hidden group">
                  <div className="relative h-44 bg-abis-pale flex items-center justify-center overflow-hidden">
                    <Image
                      src={svc.image}
                      alt={svc.shortTitle}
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
                      <h3 className="text-base font-bold text-fg group-hover:text-abis-blue transition-colors">{svc.title}</h3>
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
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-abis-blue group-hover:text-abis-deep transition-colors pt-1">
                      Learn more <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Delivery Models */}
          <div className="rounded-2xl bg-abis-offwhite border border-abis-light p-7 sm:p-8 space-y-5">
            <div>
              <h2 className="text-xl font-extrabold text-fg">Our Service Delivery Models</h2>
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
        </div>
      </section>

      <section className="section-bg-pale py-14 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-xl font-bold text-fg mb-6">Technology Practices &amp; Specialized Solutions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/it-digital-technology" className="card p-6 flex items-start gap-4 group">
              <div className="p-2.5 rounded-xl bg-abis-pale shrink-0">
                <Code2 className="w-5 h-5 text-abis-blue" />
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-bold text-fg group-hover:text-abis-blue transition-colors">
                  IT &amp; Digital | IMS &amp; Networking
                </h3>
                <p className="text-sm text-fg-muted">
                  Software engineering, enterprise platforms, cloud, DevOps, infrastructure management, and IT operations.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-abis-blue shrink-0 mt-1" />
            </Link>

            <Link href="/semiconductor" className="card p-6 flex items-start gap-4 group">
              <div className="p-2.5 rounded-xl bg-abis-pale shrink-0">
                <Cpu className="w-5 h-5 text-abis-blue" />
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-bold text-fg group-hover:text-abis-blue transition-colors">
                  Akshaya Semiconductor Tech
                </h3>
                <p className="text-sm text-fg-muted">
                  Chip to Cloud – End-to-End Silicon Engineering across Design, Verification, Physical Design, DFT, Analog, Embedded, and Edge IoT.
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

            <Link href="/ai-data-technology" className="card p-6 flex items-start gap-4 group">
              <div className="p-2.5 rounded-xl bg-abis-pale shrink-0">
                <BrainCircuit className="w-5 h-5 text-abis-blue" />
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-bold text-fg group-hover:text-abis-blue transition-colors">
                  AI, Data &amp; Intelligent Technology
                </h3>
                <p className="text-sm text-fg-muted">
                  AI/ML, Generative AI &amp; LLMs, Data Engineering, MLOps, and AI-enabled business solutions.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-abis-blue shrink-0 mt-1" />
            </Link>

            <Link href="/model-n" className="card p-6 flex items-start gap-4 group">
              <div className="p-2.5 rounded-xl bg-abis-pale shrink-0">
                <Layers className="w-5 h-5 text-abis-blue" />
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="font-bold text-fg group-hover:text-abis-blue transition-colors">
                  Model N Consulting &amp; Managed Services
                </h3>
                <p className="text-sm text-fg-muted">
                  Consulting, implementation support, configuration, integration, application support, and managed services.
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-abis-blue shrink-0 mt-1" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's Build the Future Together"
        subtitle="Connect with ABIS to discuss your talent acquisition, workforce, engineering and technology requirements."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Industries We Serve"
        secondaryButtonHref="/industries"
      />
    </>
  );
}
