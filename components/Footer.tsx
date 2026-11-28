import Link from "next/link";
import Logo from "./Logo";
import { MapPin, Phone, Mail, ArrowRight, Building2, Globe2 } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-abis-navy text-white" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-blue-800">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="white" width={180} height={48} />
            <p className="text-sm text-blue-200 leading-relaxed max-w-sm">
              Akshaya Business IT Solutions (ABIS) is an end-to-end IT business solution provider. For over two decades, we have supported leading enterprises with talent solutions, workforce services, and technology delivery across India and the USA.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              {[
                { label: "Permanent Recruitment", href: "/services/permanent-recruitment" },
                { label: "Contract Staffing", href: "/services/contract-staffing" },
                { label: "Executive Search & RPO", href: "/services/executive-search-rpo" },
                { label: "Corporate Training", href: "/services/corporate-training" },
                { label: "HR Services", href: "/services/hr-services" },
                { label: "Application Development", href: "/services/application-development" },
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
                { label: "About ABIS", href: "/who-we-are" },
                { label: "Industries", href: "/business-practices" },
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

          {/* Offices */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">Our Offices</h3>
            <div className="space-y-4 text-xs text-blue-200 leading-relaxed">
              <div>
                <p className="font-semibold text-white flex items-center gap-1.5 mb-1">
                  <Building2 className="w-3.5 h-3.5 text-abis-light shrink-0" />
                  Hyderabad (Corporate)
                </p>
                <p>8th Floor, Tower 01, Vasavi Sky City,<br />Gachibowli Cir, Telecom Nagar,<br />Hyderabad, Telangana 500032.</p>
              </div>
              <div>
                <p className="font-semibold text-white flex items-center gap-1.5 mb-1">
                  <Building2 className="w-3.5 h-3.5 text-abis-light shrink-0" />
                  Bengaluru Branch
                </p>
                <p>Vayuhu, 25 Kalpana Chawla Road,<br />Sanjayanagara, Bengaluru 560094.</p>
              </div>
              <div>
                <p className="font-semibold text-white flex items-center gap-1.5 mb-1">
                  <Globe2 className="w-3.5 h-3.5 text-abis-light shrink-0" />
                  USA
                </p>
                <p>51 Cragwood Rd #301,<br />South Plainfield, NJ 07080.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-blue-300">
          <div className="flex flex-wrap items-center gap-5">
            <a href="tel:04048546345" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5" /> 040-48546345
            </a>
            <a href="mailto:hr@akshayaitsolutions.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5" /> hr@akshayaitsolutions.com
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" /> Hyderabad &bull; Bengaluru &bull; New Jersey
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
