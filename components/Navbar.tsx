"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import {
  ChevronDown,
  Menu,
  X,
  Users,
  Briefcase,
  Search,
  GraduationCap,
  Code2,
  Building2,
  ArrowRight,
  Mail,
  MapPin,
} from "lucide-react";

const servicesList = [
  {
    title: "Direct Hire / Permanent Staffing",
    href: "/services/permanent-recruitment",
    desc: "Attract and retain top talent through specialized permanent recruitment solutions",
    icon: Users,
  },
  {
    title: "Staff Augmentation",
    href: "/services/contract-staffing",
    desc: "Contract staffing, contract-to-hire, dedicated teams, and managed workforce models",
    icon: Briefcase,
  },
  {
    title: "Recruitment Process Outsourcing (RPO)",
    href: "/services/executive-search-rpo#rpo",
    desc: "End-to-end recruitment management to improve recruiting efficiency",
    icon: Search,
  },
  {
    title: "Vendor On-Premise (VOP)",
    href: "/services/contract-staffing#vop",
    desc: "Dedicated recruitment teams working directly with client stakeholders",
    icon: Building2,
  },
  {
    title: "Executive Search",
    href: "/services/executive-search-rpo#executive-search",
    desc: "Leadership hiring solutions for senior management and executive roles",
    icon: Search,
  },
  {
    title: "Corporate Training",
    href: "/services/corporate-training",
    desc: "Technical and professional development programmes for enterprise teams",
    icon: GraduationCap,
  },
  {
    title: "Application Development & Managed Services",
    href: "/services/application-development",
    desc: "Enterprise applications, managed support, and cloud & DevOps services",
    icon: Code2,
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  const isActive = (path: string) =>
    path === "/" ? pathname === "/" : pathname.startsWith(path);

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap ${
        isActive(href)
          ? "text-abis-blue bg-abis-pale border border-abis-light font-semibold"
          : "text-fg-muted hover:text-fg hover:bg-abis-pale"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <>
      {/* Top utility strip */}
      <div className="bg-abis-navy text-white text-xs hidden lg:block">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6 text-blue-200">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3 h-3" />
              Hyderabad &bull; Bengaluru &bull; USA
            </span>
            <a href="mailto:hr@akshayaitsolutions.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3 h-3" />
              hr@akshayaitsolutions.com
            </a>
          </div>
          <span className="text-blue-200 text-[11px] tracking-wide">Talent, Technology &amp; Workforce Solutions</span>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 bg-white border-b border-abis-light transition-shadow duration-200 ${
          scrolled ? "shadow-md" : ""
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Logo variant="blue" width={155} height={40} />

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLink("/who-we-are", "About")}

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                onClick={() => setServicesOpen((prev) => !prev)}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap ${
                  pathname.startsWith("/services")
                    ? "text-abis-blue bg-abis-pale border border-abis-light font-semibold"
                    : "text-fg-muted hover:text-fg hover:bg-abis-pale"
                }`}
              >
                Services
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
              </button>

              {servicesOpen && (
                <div
                  role="menu"
                  className="absolute top-full left-0 mt-1 w-[600px] bg-white border border-abis-light rounded-2xl shadow-card-hover p-4 animate-slide-down z-50"
                >
                  <div className="grid grid-cols-2 gap-1.5">
                    {servicesList.map((svc) => {
                      const Icon = svc.icon;
                      return (
                        <Link
                          key={svc.title}
                          href={svc.href}
                          role="menuitem"
                          onClick={() => setServicesOpen(false)}
                          className="group flex items-start gap-3 p-3 rounded-xl hover:bg-abis-pale border border-transparent hover:border-abis-light transition-all"
                        >
                          <div className="p-2 rounded-lg bg-abis-pale group-hover:bg-abis-light transition-colors shrink-0">
                            <Icon className="w-4 h-4 text-abis-blue" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-fg group-hover:text-abis-blue transition-colors">{svc.title}</div>
                            <p className="text-xs text-fg-subtle mt-0.5 leading-snug">{svc.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  <div className="mt-3 pt-3 border-t border-abis-light flex justify-end">
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="text-xs font-semibold text-abis-blue hover:text-abis-deep flex items-center gap-1 transition-colors"
                    >
                      All Services <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {navLink("/semiconductor", "Semiconductor")}
            {navLink("/automotive", "Automotive")}
            {navLink("/industries", "Industries")}
            {navLink("/clients", "Clients")}
            {navLink("/careers", "Careers")}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-abis-blue hover:bg-abis-deep transition-colors shadow-btn hover:shadow-btn-hover active:scale-95 whitespace-nowrap"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-fg-muted hover:text-fg hover:bg-abis-pale transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-abis-light px-6 py-5 animate-fade-in max-h-[80vh] overflow-y-auto">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {[
                { href: "/", label: "Home" },
                { href: "/who-we-are", label: "About" },
                { href: "/semiconductor", label: "Semiconductor" },
                { href: "/automotive", label: "Automotive" },
                { href: "/industries", label: "Industries" },
                { href: "/clients", label: "Clients" },
                { href: "/careers", label: "Careers" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive(href)
                      ? "bg-abis-pale text-abis-blue border border-abis-light"
                      : "text-fg-muted hover:bg-abis-pale hover:text-fg"
                  }`}
                >
                  {label}
                </Link>
              ))}

              {/* Mobile services accordion */}
              <div className="border border-abis-light rounded-xl overflow-hidden mt-1">
                <button
                  type="button"
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 text-base font-medium text-fg bg-abis-offwhite"
                  aria-expanded={servicesOpen}
                >
                  <span className="flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-abis-blue" />
                    Services
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                </button>
                {servicesOpen && (
                  <div className="px-3 py-2 bg-abis-pale border-t border-abis-light flex flex-col gap-1">
                    <Link
                      href="/services"
                      className="px-3 py-2 text-sm font-semibold text-abis-blue flex items-center justify-between hover:bg-white rounded-lg"
                    >
                      All Services <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    {servicesList.map((svc) => (
                      <Link
                        key={svc.title}
                        href={svc.href}
                        className="px-3 py-2 text-sm text-fg-muted hover:text-fg hover:bg-white rounded-lg transition-colors"
                      >
                        {svc.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-abis-light mt-2">
                <Link
                  href="/contact"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-full font-semibold text-white bg-abis-blue shadow-btn"
                >
                  Contact Us <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
