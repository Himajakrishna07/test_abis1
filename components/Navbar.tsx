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
  HeartHandshake,
  Code2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const servicesList = [
  { title: "Permanent Recruitment", href: "/services/permanent-recruitment", desc: "End-to-end hiring for key technical and managerial roles", icon: Users },
  { title: "Contract Staffing", href: "/services/contract-staffing", desc: "Scalable tech talent for project-based engagements", icon: Briefcase },
  { title: "Executive Search & RPO", href: "/services/executive-search-rpo", desc: "Senior leadership placement and outsourced recruitment", icon: Search },
  { title: "Corporate Training", href: "/services/corporate-training", desc: "Upskilling and capability building for enterprise teams", icon: GraduationCap },
  { title: "HR Services", href: "/services/hr-services", desc: "Strategic HR advisory and organisational development", icon: HeartHandshake },
  { title: "Application Development", href: "/services/application-development", desc: "Custom software engineering and post-deployment support", icon: Code2 },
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
      className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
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
              Hyderabad &bull; Bengaluru &bull; New Jersey (USA)
            </span>
            <a href="tel:04048546345" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3 h-3" />
              040-48546345
            </a>
            <a href="mailto:hr@akshayaitsolutions.com" className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3 h-3" />
              hr@akshayaitsolutions.com
            </a>
          </div>
          <span className="text-blue-200 text-[11px] tracking-wide">20+ Years of Industry Experience</span>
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
          <Logo variant="blue" width={160} height={42} />

          {/* Desktop nav */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
            {navLink("/", "Home")}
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
                className={`flex items-center gap-1 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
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
                  className="absolute top-full left-0 mt-1 w-[560px] bg-white border border-abis-light rounded-2xl shadow-card-hover p-4 animate-slide-down z-50"
                >
                  <div className="grid grid-cols-2 gap-1.5">
                    {servicesList.map((svc) => {
                      const Icon = svc.icon;
                      return (
                        <Link
                          key={svc.href}
                          href={svc.href}
                          role="menuitem"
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
                      className="text-xs font-semibold text-abis-blue hover:text-abis-deep flex items-center gap-1 transition-colors"
                    >
                      All Services <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {navLink("/business-practices", "Industries")}
            {navLink("/life-at-abis", "Life at ABIS")}
            {navLink("/careers", "Careers")}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-abis-blue hover:bg-abis-deep transition-colors shadow-btn hover:shadow-btn-hover active:scale-95"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden p-2 rounded-lg text-fg-muted hover:text-fg hover:bg-abis-pale transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-white border-t border-abis-light px-6 py-5 animate-fade-in max-h-[80vh] overflow-y-auto">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {[
                { href: "/", label: "Home" },
                { href: "/who-we-are", label: "About" },
                { href: "/business-practices", label: "Industries" },
                { href: "/life-at-abis", label: "Life at ABIS" },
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
              <div className="border border-abis-light rounded-xl overflow-hidden">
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
                        key={svc.href}
                        href={svc.href}
                        className="px-3 py-2 text-sm text-fg-muted hover:text-fg hover:bg-white rounded-lg transition-colors"
                      >
                        {svc.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-abis-light mt-1">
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
