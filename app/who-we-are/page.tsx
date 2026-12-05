import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { Target, Compass, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Who We Are",
  description:
    "Akshaya Business IT Solutions (ABIS) — Who We Are, Vision, and Mission. A trusted talent and technology partner across Hyderabad, Bengaluru, and USA.",
  robots: { index: false, follow: false },
};

export default function WhoWeArePage() {
  return (
    <>
      <PageHeader
        title="Who We Are"
        subtitle="A trusted talent and technology partner delivering workforce solutions, engineering services, and digital transformation initiatives."
        breadcrumbs={[{ label: "Who We Are" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <span className="accent-line" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-fg">About Us</h2>
              <p className="text-base text-fg-muted leading-relaxed">
                Akshaya Business IT Solutions (ABIS) is a trusted talent and technology partner delivering workforce solutions, engineering services, and digital transformation initiatives across diverse industries.
              </p>
              <p className="text-base text-fg-muted leading-relaxed">
                Since inception, we have successfully supported organizations ranging from startups to Fortune 500 companies in building high-performing teams, accelerating project delivery, and achieving business objectives.
              </p>
              <p className="text-base text-fg-muted leading-relaxed">
                Our expertise spans recruitment, staffing, engineering services, consulting, corporate learning, and technology solutions.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-card-hover border border-abis-light">
              <Image
                src="/brand/ABIS_Office_02.jpg"
                alt="Akshaya Business IT Solutions team"
                width={650}
                height={450}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-8 card-top-accent space-y-4">
              <div className="p-3 rounded-xl bg-abis-pale w-fit">
                <Compass className="w-5 h-5 text-abis-blue" />
              </div>
              <h2 className="text-2xl font-extrabold text-fg">Vision</h2>
              <p className="text-base text-fg-muted leading-relaxed">
                To be the most trusted global talent and technology solutions partner, delivering innovation, excellence, and sustainable business value.
              </p>
            </div>

            <div className="card p-8 card-top-accent space-y-4">
              <div className="p-3 rounded-xl bg-abis-pale w-fit">
                <Target className="w-5 h-5 text-abis-blue" />
              </div>
              <h2 className="text-2xl font-extrabold text-fg">Mission</h2>
              <p className="text-base text-fg-muted leading-relaxed">
                To empower businesses through exceptional talent, advanced technology, and strategic workforce solutions that drive growth and innovation.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-bg-white py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Explore Related Pages</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Our Services", href: "/services" },
              { label: "Semiconductor Services", href: "/semiconductor" },
              { label: "Automotive Solutions", href: "/automotive" },
              { label: "Industries We Serve", href: "/industries" },
              { label: "Careers at ABIS", href: "/careers" },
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
        title="Let's Build the Future Together"
        subtitle="Connect with our team in Hyderabad, Bengaluru, or USA to discuss your talent and technology goals."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Our Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
