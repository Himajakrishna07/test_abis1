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
    "Build Your Future With ABIS — Join a team passionate about innovation, collaboration, and excellence across Hyderabad, Bengaluru, and USA.",
  robots: { index: false, follow: false },
};

const whyWorkWithUs = [
  "Learning Culture",
  "Career Growth Opportunities",
  "Industry Exposure",
  "Leadership Mentorship",
  "Recognition Programs",
  "Diverse Workforce",
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        title="Build Your Future With ABIS"
        subtitle="Join a team passionate about innovation, collaboration, and excellence. For job opportunities, email career@akshayaitsolutions.com."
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
              Browse opportunities across IT, VLSI, Embedded, Semiconductor, and AI.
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
              { label: "Who We Are", href: "/who-we-are" },
              { label: "Semiconductor Services", href: "/semiconductor" },
              { label: "Automotive Solutions", href: "/automotive" },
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
        title="Let's Build the Future Together"
        subtitle="Interested in joining ABIS or partnering with our team? Send your profile to career@akshayaitsolutions.com."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
