import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import { Target, Compass, HeartHandshake, CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About ABIS | Who We Are",
  description:
    "Akshaya Business IT Solutions (ABIS) — Who We Are, Vision, Mission, Values, and Our Approach across Hyderabad, Bengaluru, and USA.",
  robots: { index: false, follow: false },
};

const values = [
  "Trust",
  "Integrity",
  "Respect",
  "Commitment",
  "Collaboration",
  "Continuous Learning",
];

export default function WhoWeArePage() {
  return (
    <>
      <PageHeader
        title="About ABIS"
        subtitle="A talent and technology solutions company delivering workforce solutions, engineering capabilities and technology services across multiple industries."
        breadcrumbs={[{ label: "About ABIS" }]}
      />

      {/* Who We Are */}
      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-5">
              <span className="accent-line" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-fg">Who We Are</h2>
              <p className="text-base text-fg-muted leading-relaxed">
                Akshaya Business IT Solutions (ABIS) is a talent and technology solutions company delivering workforce solutions, engineering capabilities and technology services across multiple industries. Our service portfolio brings together recruitment and staffing, specialized engineering talent, consulting, corporate learning and technology solutions.
              </p>
              <p className="text-base text-fg-muted leading-relaxed">
                We support organizations in identifying the capabilities they need, accessing qualified professionals and scaling teams in line with project and business priorities. Our approach is built on collaboration, accountability, delivery discipline and long-term relationships.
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

      {/* Vision & Mission */}
      <section className="section-bg-pale py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card p-8 card-top-accent space-y-4">
              <div className="p-3 rounded-xl bg-abis-pale w-fit">
                <Compass className="w-5 h-5 text-abis-blue" />
              </div>
              <h2 className="text-2xl font-extrabold text-fg">Our Vision</h2>
              <p className="text-base text-fg-muted leading-relaxed">
                To be a trusted global talent and technology solutions partner, delivering innovation, excellence and sustainable business value.
              </p>
            </div>

            <div className="card p-8 card-top-accent space-y-4">
              <div className="p-3 rounded-xl bg-abis-pale w-fit">
                <Target className="w-5 h-5 text-abis-blue" />
              </div>
              <h2 className="text-2xl font-extrabold text-fg">Our Mission</h2>
              <p className="text-base text-fg-muted leading-relaxed">
                ABIS&rsquo;s mission is to establish global cross-cultural human connections that further the careers of our employees and strengthen the businesses of our clients. We are driven to use the power of our global network to connect businesses with the right people, and people with the right businesses without bias.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values & Our Approach */}
      <section className="section-bg-white py-16 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          <div>
            <div className="max-w-2xl mb-8">
              <span className="accent-line" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-fg">Our Values</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {values.map((val) => (
                <div key={val} className="card p-5 card-top-accent flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0" />
                  <span className="text-sm font-bold text-fg">{val}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-8 card-top-accent space-y-4 bg-abis-offwhite">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-abis-pale w-fit">
                <HeartHandshake className="w-5 h-5 text-abis-blue" />
              </div>
              <h2 className="text-2xl font-extrabold text-fg">Our Approach</h2>
            </div>
            <p className="text-base text-fg-muted leading-relaxed max-w-4xl">
              We combine domain understanding, structured delivery processes and flexible engagement models to help clients address workforce and technology priorities. We focus on understanding the requirement, aligning the right capabilities and maintaining clear communication throughout the engagement.
            </p>
          </div>
        </div>
      </section>

      <section className="section-bg-pale py-12 border-b border-abis-light">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-lg font-bold text-fg mb-4">Explore Related Pages</h2>
          <div className="flex flex-wrap gap-3">
            {[
              { label: "Our Services", href: "/services" },
              { label: "IT & Digital Technology", href: "/it-digital-technology" },
              { label: "Akshaya SemiCon Tech", href: "/semiconductor" },
              { label: "Automotive Solutions", href: "/automotive" },
              { label: "AI, Data & Technology", href: "/ai-data-technology" },
              { label: "Industries We Serve", href: "/industries" },
              { label: "Careers at ABIS", href: "/careers" },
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
        subtitle="Connect with ABIS to discuss your talent acquisition, workforce, engineering and technology requirements."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Our Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
