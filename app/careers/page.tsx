import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import JobBoard from "@/components/JobBoard";
import { jobs } from "@/data/jobs";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Build Your Future With ABIS — Join a team focused on collaboration, learning and professional growth across Hyderabad, Bengaluru, and USA.",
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

export default function CareersPage() {
  return (
    <>
      <PageHeader
        title="Build Your Future With ABIS"
        subtitle="Join a team focused on collaboration, learning and professional growth. At ABIS, we value people who take ownership, contribute ideas and are committed to delivering meaningful outcomes for clients and colleagues."
        breadcrumbs={[{ label: "Careers" }]}
      />

      {/* Why Work With Us */}
      <section className="section-bg-pale py-14 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-8">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight">
              Why Work With Us?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyWorkWithUs.map((item) => (
              <div key={item} className="card p-5 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-abis-blue shrink-0" />
                <span className="text-sm font-bold text-fg">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Board */}
      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="max-w-2xl">
            <span className="accent-line" />
            <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-2">
              Open Positions
            </h2>
            <p className="text-base text-fg-muted">
              Explore opportunities with ABIS across IT, VLSI, Embedded, Semiconductor, and AI. Share your profile with our recruitment team at{" "}
              <a href="mailto:career@akshayaitsolutions.com" className="text-abis-blue font-semibold hover:underline">
                career@akshayaitsolutions.com
              </a>.
            </p>
          </div>

          <JobBoard jobs={jobs} />
        </div>
      </section>

      {/* Related links */}
      <section className="section-bg-pale py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Related Pages</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Life at ABIS", href: "/life-at-abis" },
              { label: "About ABIS", href: "/who-we-are" },
              { label: "Akshaya Semiconductor Tech", href: "/semiconductor" },
              { label: "Automotive & Mobility Solutions", href: "/automotive" },
              { label: "All Services", href: "/services" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-white text-abis-blue border border-abis-light hover:bg-abis-pale transition-colors"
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
        subtitle="Explore opportunities with ABIS. Share your profile with our recruitment team at career@akshayaitsolutions.com."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
