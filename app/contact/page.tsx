import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { Mail, MapPin, Phone, Globe2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Let's Build the Future Together — Connect with Akshaya Business IT Solutions (ABIS) at +91 99633 20552 or hr@akshayaitsolutions.com across Hyderabad, Bengaluru, and USA.",
  robots: { index: false, follow: false },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Let's Build the Future Together — Connect with ABIS to discuss your talent acquisition, workforce, engineering and technology requirements."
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
                <div className="space-y-3.5 text-sm text-fg-muted">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-abis-pale shrink-0 mt-0.5">
                      <Phone className="w-4 h-4 text-abis-blue" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-fg-subtle">
                        Phone
                      </span>
                      <a
                        href="tel:+919963320552"
                        className="font-medium text-fg hover:text-abis-blue focus-visible:outline-none focus-visible:underline transition-colors"
                      >
                        +91 99633 20552
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-abis-pale shrink-0 mt-0.5">
                      <Mail className="w-4 h-4 text-abis-blue" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-fg-subtle">
                        For any queries
                      </span>
                      <a
                        href="mailto:hr@akshayaitsolutions.com"
                        className="font-medium text-fg hover:text-abis-blue focus-visible:outline-none focus-visible:underline transition-colors"
                      >
                        hr@akshayaitsolutions.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-abis-pale shrink-0 mt-0.5">
                      <Mail className="w-4 h-4 text-abis-blue" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-fg-subtle">
                        For job opportunities
                      </span>
                      <a
                        href="mailto:career@akshayaitsolutions.com"
                        className="font-medium text-fg hover:text-abis-blue focus-visible:outline-none focus-visible:underline transition-colors"
                      >
                        career@akshayaitsolutions.com
                      </a>
                    </div>
                  </div>

                  <a
                    href="https://www.linkedin.com/company/67987576/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Akshaya Business IT Solutions on LinkedIn (opens in a new tab)"
                    className="flex items-center gap-3 hover:text-abis-blue focus-visible:outline-none focus-visible:underline transition-colors group"
                  >
                    <div className="p-2 rounded-lg bg-abis-pale group-hover:bg-abis-light transition-colors shrink-0">
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4 text-abis-blue"
                        aria-hidden="true"
                      >
                        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                      </svg>
                    </div>
                    <span>Follow ABIS on LinkedIn</span>
                  </a>

                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-abis-pale shrink-0">
                      <Globe2 className="w-4 h-4 text-abis-blue" aria-hidden="true" />
                    </div>
                    <span>www.akshayaitsolutions.com</span>
                  </div>
                </div>
              </div>

              {/* Locations */}
              <div className="card p-6 space-y-4">
                <h3 className="font-bold text-fg">Corporate Office &amp; Presence</h3>
                <ul className="space-y-3 text-sm text-fg-muted">
                  <li className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-abis-blue shrink-0" aria-hidden="true" />
                    <span><strong className="text-fg">Corporate Office:</strong> Hyderabad, India</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <MapPin className="w-4 h-4 text-abis-blue shrink-0" aria-hidden="true" />
                    <span><strong className="text-fg">Our Presence:</strong> Bengaluru, India</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Globe2 className="w-4 h-4 text-abis-blue shrink-0" aria-hidden="true" />
                    <span><strong className="text-fg">Global Presence:</strong> USA</span>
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
              { label: "IT & Digital Technology", href: "/it-digital-technology" },
              { label: "Akshaya Semiconductor Tech", href: "/semiconductor" },
              { label: "Automotive & Mobility Solutions", href: "/automotive" },
              { label: "AI, Data & Intelligent Technology", href: "/ai-data-technology" },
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
        subtitle="Explore opportunities with ABIS. Share your profile with our recruitment team at career@akshayaitsolutions.com."
        primaryButtonText="Explore Careers"
        primaryButtonHref="/careers"
        secondaryButtonText="About ABIS"
        secondaryButtonHref="/who-we-are"
      />
    </>
  );
}
