import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { CheckCircle2, Info, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Life at ABIS",
  description:
    "Build Your Future With ABIS — Learning and Development, Career Growth Opportunities, Industry and Technology Exposure, Leadership Mentorship, Recognition Programs, and Collaborative Environment.",
  robots: { index: false, follow: false },
};

const whyWorkWithUs = [
  "Learning and Development",
  "Career Growth Opportunities",
  "Industry and Technology Exposure",
  "Leadership Mentorship",
  "Recognition and Performance Programs",
  "Collaborative and Diverse Work Environment",
];

export default function LifeAtAbisPage() {
  return (
    <>
      <PageHeader
        title="Life at ABIS"
        subtitle="Join a team focused on collaboration, learning and professional growth."
        breadcrumbs={[{ label: "Life at ABIS" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-card-hover border border-abis-light">
              <Image
                src="/brand/Life_AT_ABIS.webp"
                alt="ABIS team collaborating"
                width={650}
                height={430}
                className="w-full h-auto object-cover"
              />
            </div>
            <div className="space-y-5">
              <span className="accent-line" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-fg">Why Work With Us?</h2>
              <p className="text-base text-fg-muted leading-relaxed">
                At ABIS, we value people who take ownership, contribute ideas and are committed to delivering meaningful outcomes for clients and colleagues.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {whyWorkWithUs.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-fg">
                    <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group"
                >
                  Browse Open Roles <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-14 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <Image src="/brand/ABIS03.jpg" alt="ABIS office workspace" width={580} height={360} className="rounded-2xl w-full h-auto object-cover shadow-card border border-abis-light" />
            <Image src="/brand/ABIS_04.jpg" alt="ABIS team gathering" width={580} height={360} className="rounded-2xl w-full h-auto object-cover shadow-card border border-abis-light" />
          </div>

          <div className="rounded-2xl bg-white border border-abis-light p-5 flex items-start gap-3 text-sm text-fg-muted shadow-card">
            <Info className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-fg">Employee Milestones &amp; Case Studies — Content pending from ABIS.</span>{" "}
              Verified employee milestone stories and spotlights will be added once approved by ABIS.
            </div>
          </div>
        </div>
      </section>

      <section className="section-bg-white py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Related Pages</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Careers & Job Board", href: "/careers" },
              { label: "About ABIS", href: "/who-we-are" },
              { label: "Services", href: "/services" },
              { label: "Contact Us", href: "/contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-abis-pale text-abis-blue border border-abis-light hover:bg-abis-light transition-colors"
              >
                {link.label}
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Build Your Future With ABIS"
        subtitle="Explore opportunities with ABIS. Share your profile with our recruitment team."
        primaryButtonText="View Careers"
        primaryButtonHref="/careers"
        secondaryButtonText="Contact Us"
        secondaryButtonHref="/contact"
      />
    </>
  );
}
