import Link from "next/link";
import Logo from "./Logo";
import { MapPin, Mail, Globe2, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-abis-navy text-white" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-blue-800">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="white" width={180} height={48} />
            <p className="text-sm text-blue-200 leading-relaxed max-w-sm">
              Akshaya Business IT Solutions (ABIS) is a leading IT Staffing, Recruitment, Semiconductor Engineering, Digital Transformation, and Workforce Solutions company helping enterprises build future-ready teams.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-blue-200">
              {[
                { label: "Permanent Staffing", href: "/services/permanent-recruitment" },
                { label: "Staff Augmentation & VOP", href: "/services/contract-staffing" },
                { label: "Executive Search & RPO", href: "/services/executive-search-rpo" },
                { label: "Corporate Training", href: "/services/corporate-training" },
                { label: "Application Development", href: "/services/application-development" },
                { label: "Semiconductor Services", href: "/semiconductor" },
                { label: "Automotive Solutions", href: "/automotive" },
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
                { label: "Who We Are", href: "/who-we-are" },
                { label: "Industries", href: "/industries" },
                { label: "Clients", href: "/clients" },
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
            <h3 className="text-white font-semibold text-sm uppercase tracking-wide mb-4">Locations</h3>
            <div className="space-y-3 text-sm text-blue-200 leading-relaxed">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-abis-light shrink-0" aria-hidden="true" />
                <span>Hyderabad</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-abis-light shrink-0" aria-hidden="true" />
                <span>Bengaluru</span>
              </p>
              <p className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-abis-light shrink-0" aria-hidden="true" />
                <span>USA</span>
              </p>
              <div className="pt-2 space-y-2 text-xs">
                <a href="mailto:hr@akshayaitsolutions.com" className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail className="w-3.5 h-3.5 text-abis-light shrink-0" aria-hidden="true" />
                  <span>hr@akshayaitsolutions.com</span>
                </a>
                <p className="text-blue-200">www.akshayaitsolutions.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-blue-300">
          <div className="flex flex-wrap items-center gap-5">
            <a href="mailto:hr@akshayaitsolutions.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5" aria-hidden="true" /> hr@akshayaitsolutions.com
            </a>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" /> Hyderabad &bull; Bengaluru &bull; USA
            </span>
            <span>www.akshayaitsolutions.com</span>
          </div>
          <p className="text-center md:text-right">
            &copy; {new Date().getFullYear()} Akshaya Business IT Solutions (ABIS). All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
