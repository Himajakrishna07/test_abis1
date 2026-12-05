import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { Mail, MapPin, Globe2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Let's Build the Future Together — Contact Akshaya Business IT Solutions (ABIS) across Hyderabad, Bengaluru, and USA at hr@akshayaitsolutions.com.",
  robots: { index: false, follow: false },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Let's Build the Future Together"
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold text-fg mb-6">Send an Enquiry</h2>
              <ContactForm />
            </div>

            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card p-6 card-top-accent space-y-4">
                <h3 className="font-bold text-fg">Akshaya Business IT Solutions (ABIS)</h3>
                <div className="space-y-3 text-sm text-fg-muted">
                  <a
                    href="mailto:hr@akshayaitsolutions.com"
                    className="flex items-center gap-3 hover:text-abis-blue transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-abis-pale group-hover:bg-abis-light transition-colors shrink-0">
                      <Mail className="w-4 h-4 text-abis-blue" aria-hidden="true" />
                    </div>
                    <span>hr@akshayaitsolutions.com</span>
                  </a>

                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-abis-pale shrink-0">
                      <Globe2 className="w-4 h-4 text-abis-blue" aria-hidden="true" />
                    </div>
                    <span>www.akshayaitsolutions.com</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-abis-pale shrink-0">
                      <MapPin className="w-4 h-4 text-abis-blue" aria-hidden="true" />
                    </div>
                    <span>Hyderabad &bull; Bengaluru &bull; USA</span>
                  </div>
                </div>
              </div>

              {/* Locations */}
              <div className="card p-6 space-y-4">
                <h3 className="font-bold text-fg">Corporate Office &amp; Locations</h3>
                <ul className="space-y-3 text-sm text-fg-muted">
                  <li className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-abis-blue shrink-0" aria-hidden="true" />
                    <span><strong className="text-fg">Hyderabad</strong></span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-abis-blue shrink-0" aria-hidden="true" />
                    <span><strong className="text-fg">Bengaluru</strong></span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Globe2 className="w-4 h-4 text-abis-blue shrink-0" aria-hidden="true" />
                    <span><strong className="text-fg">USA</strong></span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Related Pages</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Our Services", href: "/services" },
              { label: "Semiconductor Services", href: "/semiconductor" },
              { label: "Automotive Solutions", href: "/automotive" },
              { label: "Industries We Serve", href: "/industries" },
              { label: "Careers & Open Roles", href: "/careers" },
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
        subtitle="Looking for career opportunities? Visit our Careers page or email your profile to hr@akshayaitsolutions.com."
        primaryButtonText="Explore Careers"
        primaryButtonHref="/careers"
        secondaryButtonText="Who We Are"
        secondaryButtonHref="/who-we-are"
      />
    </>
  );
}
