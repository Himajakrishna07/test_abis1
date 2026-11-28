import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import PageHeader from "./PageHeader";
import CtaBanner from "./CtaBanner";

interface ServiceDetailTemplateProps {
  title: string;
  tagline: string;
  image: string;
  imageAlt: string;
  intro: string;
  highlights: string[];
  bodyBlocks: { heading: string; text: string }[];
  relatedLinks?: { label: string; href: string }[];
}

export default function ServiceDetailTemplate({
  title,
  tagline,
  image,
  imageAlt,
  intro,
  highlights,
  bodyBlocks,
  relatedLinks,
}: ServiceDetailTemplateProps) {
  return (
    <>
      <PageHeader
        title={title}
        subtitle={tagline}
        breadcrumbs={[{ label: "Services", href: "/services" }, { label: title }]}
      />

      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
            {/* Main content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Intro image */}
              {image && (
                <div className="rounded-2xl overflow-hidden border border-abis-light bg-abis-pale flex items-center justify-center p-6">
                  <Image
                    src={image}
                    alt={imageAlt}
                    width={560}
                    height={320}
                    className="max-h-64 w-auto object-contain"
                  />
                </div>
              )}

              <p className="text-base text-fg-muted leading-relaxed">{intro}</p>

              {bodyBlocks.map((block, i) => (
                <div key={i} className="space-y-2">
                  <h2 className="text-xl font-bold text-fg">{block.heading}</h2>
                  <p className="text-base text-fg-muted leading-relaxed">{block.text}</p>
                </div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              {/* Key highlights */}
              <div className="card p-6 card-top-accent">
                <h3 className="text-base font-bold text-fg mb-4">Key Highlights</h3>
                <ul className="space-y-3">
                  {highlights.map((hl, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-fg-muted">
                      <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                      {hl}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related services */}
              {relatedLinks && relatedLinks.length > 0 && (
                <div className="card p-6">
                  <h3 className="text-base font-bold text-fg mb-4">Related Services</h3>
                  <ul className="space-y-2">
                    {relatedLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="flex items-center justify-between text-sm text-abis-blue hover:text-abis-deep transition-colors group"
                        >
                          {link.label}
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Contact CTA */}
              <div className="card p-6 bg-abis-pale">
                <h3 className="text-base font-bold text-fg mb-2">Discuss Your Requirement</h3>
                <p className="text-sm text-fg-muted mb-4">
                  Contact our team to explore how this service can be tailored to your organisation.
                </p>
                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold text-white bg-abis-blue hover:bg-abis-deep transition-colors shadow-btn"
                >
                  Contact Us <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Let's Start a Conversation"
        subtitle="Tell us about your requirement and our team will respond within one business day."
        primaryButtonText="Get in Touch"
        primaryButtonHref="/contact"
        secondaryButtonText="All Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
