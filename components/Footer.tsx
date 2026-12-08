import Link from "next/link";
import Logo from "./Logo";
import { MapPin, Mail, Phone, Globe2, ArrowRight } from "lucide-react";

const LINKEDIN_URL = "https://www.linkedin.com/company/67987576/";

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-4 h-4 shrink-0"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-abis-navy text-white" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-blue-800">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="white" width={180} height={48} />
            <p className="text-sm text-blue-200 leading-relaxed max-w-sm">
              Akshaya Business IT Solutions (ABIS) is a global workforce and technology solutions partner helping organizations build high-performing teams, accelerate innovation, and achieve business excellence.
            </p>
            <p className="text-xs text-blue-300 font-medium">
              Because great businesses are built by great people.
            </p>
            <div className="pt-1">
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Akshaya Business IT Solutions on LinkedIn (opens in a new tab)"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-blue-900/60 border border-blue-700 text-xs font-semibold text-blue-100 hover:bg-abis-blue hover:text-white hover:border-abis-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-abis-light transition-colors"
              >
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Services & Technology Practices */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">Services &amp; Practices</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              {[
                { label: "Permanent Recruitment", href: "/services/permanent-recruitment" },
                { label: "Contract Staffing & VOP", href: "/services/contract-staffing" },
                { label: "RPO & Executive Search", href: "/services/executive-search-rpo" },
                { label: "IT & Digital / IMS", href: "/it-digital-technology" },
                { label: "Akshaya SemiCon Tech", href: "/semiconductor" },
                { label: "Automotive & Mobility", href: "/automotive" },
                { label: "AI, Data & Intelligent Tech", href: "/ai-data-technology" },
                { label: "Model N Consulting", href: "/model-n" },
                { label: "Corporate Training", href: "/services/corporate-training" },
                { label: "App Dev & Managed Services", href: "/services/application-development" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
              <li className="pt-1">
                <Link href="/services" className="text-abis-light font-medium inline-flex items-center gap-1 hover:text-white transition-colors">
                  All Services <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">Company</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              {[
                { label: "Home", href: "/" },
                { label: "About ABIS", href: "/who-we-are" },
                { label: "Industries", href: "/industries" },
                { label: "Clients & Case Studies", href: "/clients" },
                { label: "Life at ABIS", href: "/life-at-abis" },
                { label: "Careers", href: "/careers" },
                { label: "Contact Us", href: "/contact" },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="hover:text-white transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations & Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">Locations &amp; Contact</h3>
            <div className="space-y-3 text-sm text-blue-200 leading-relaxed">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-abis-light shrink-0 mt-0.5" aria-hidden="true" />
                <span>Corporate Office: Hyderabad, India</span>
              </p>
              <p className="flex items-start gap-2">
                <Globe2 className="w-4 h-4 text-abis-light shrink-0 mt-0.5" aria-hidden="true" />
                <span>Bengaluru, India &bull; USA</span>
              </p>
              <div className="pt-2 space-y-2.5 text-xs">
                <div>
                  <span className="block text-blue-300 font-medium">Phone</span>
                  <a
                    href="tel:+919963320552"
                    className="inline-flex items-center gap-1.5 text-blue-100 hover:text-white focus-visible:outline-none focus-visible:underline transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-abis-light shrink-0" aria-hidden="true" />
                    <span>+91 99633 20552</span>
                  </a>
                </div>
                <div>
                  <span className="block text-blue-300 font-medium">For any queries</span>
                  <a
                    href="mailto:hr@akshayaitsolutions.com"
                    className="inline-flex items-center gap-1.5 text-blue-100 hover:text-white focus-visible:outline-none focus-visible:underline transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-abis-light shrink-0" aria-hidden="true" />
                    <span>hr@akshayaitsolutions.com</span>
                  </a>
                </div>
                <div>
                  <span className="block text-blue-300 font-medium">For job opportunities</span>
                  <a
                    href="mailto:career@akshayaitsolutions.com"
                    className="inline-flex items-center gap-1.5 text-blue-100 hover:text-white focus-visible:outline-none focus-visible:underline transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-abis-light shrink-0" aria-hidden="true" />
                    <span>career@akshayaitsolutions.com</span>
                  </a>
                </div>
                <p className="text-blue-200 pt-0.5">www.akshayaitsolutions.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-blue-300">
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="tel:+919963320552"
              className="flex items-center gap-1.5 hover:text-white focus-visible:outline-none focus-visible:underline transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" /> +91 99633 20552
            </a>
            <a
              href="mailto:hr@akshayaitsolutions.com"
              className="flex items-center gap-1.5 hover:text-white focus-visible:outline-none focus-visible:underline transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" /> hr@akshayaitsolutions.com
            </a>
            <a
              href="mailto:career@akshayaitsolutions.com"
              className="flex items-center gap-1.5 hover:text-white focus-visible:outline-none focus-visible:underline transition-colors"
            >
              <Mail className="w-3.5 h-3.5" aria-hidden="true" /> career@akshayaitsolutions.com
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Akshaya Business IT Solutions on LinkedIn (opens in a new tab)"
              className="flex items-center gap-1.5 hover:text-white focus-visible:outline-none focus-visible:underline transition-colors"
            >
              <LinkedInIcon /> LinkedIn
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> Hyderabad &bull; Bengaluru &bull; USA
            </span>
          </div>
          <p className="text-center md:text-right">
            &copy; {new Date().getFullYear()} Akshaya Business IT Solutions (ABIS). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
