import Image from "next/image";
import { ShieldCheck, Info } from "lucide-react";

const logos = [
  { name: "IBM", src: "/brand/New_clients_0019_ibm.jpg" },
  { name: "Deloitte", src: "/brand/New_clients_0017_2560px-Deloitte.jpg" },
  { name: "Siemens", src: "/brand/New_clients_0008_siemens-logo-default.jpg" },
  { name: "Tata Elxsi", src: "/brand/New_clients_0005_tata_elxi.jpg" },
  { name: "Cyient", src: "/brand/New_clients_0021_Cyient-Ltd-Logo.jpg" },
  { name: "Zensar Technologies", src: "/brand/New_clients_0000_Zensar.jpg" },
  { name: "Mouritech", src: "/brand/New_clients_0011_Mouritech-R-Logo.jpg" },
  { name: "Mentor Graphics", src: "/brand/New_clients_0012_Mentor_Graphics-Logo.jpg" },
  { name: "Qentelli", src: "/brand/New_clients_0010_qentelli-logo.jpg" },
  { name: "Acuvate", src: "/brand/New_clients_0016_AcuvateLogo_400px.jpg" },
  { name: "HTC Global Services", src: "/brand/New_clients_0015_htc-logo_156-px-1.jpg" },
  { name: "Maveric Systems", src: "/brand/New_clients_0018_maveric-logo-updated.jpg" },
  { name: "Vimta Labs", src: "/brand/New_clients_0002_Vimta.jpg" },
  { name: "Yethi Consulting", src: "/brand/New_clients_0001_yethi.jpg" },
  { name: "VeriPark", src: "/brand/New_clients_0003_veripark_logo.jpg" },
  { name: "IndiaMART", src: "/brand/New_clients_0014_indiamart-logo-icon.jpg" },
  { name: "Siemon", src: "/brand/New_clients_0007_SIEMON_logo-2x.jpg" },
  { name: "GE Mills", src: "/brand/New_clients_0002_GE_Mills.jpg" },
  { name: "TechV", src: "/brand/New_clients_0004_techvLogo.jpg" },
  { name: "SkillAngels", src: "/brand/New_clients_0006_skillangeks_logo.jpg" },
];

const row1 = logos.slice(0, 10);
const row2 = logos.slice(10);

export default function ClientLogoCarousel() {
  return (
    <section className="section-bg-pale py-16 border-b border-abis-light overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-abis-light text-xs font-semibold text-abis-blue mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          Clients
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-fg tracking-tight mb-3">
          Trusted by Industry Leaders
        </h2>
        <p className="text-sm sm:text-base text-fg-muted max-w-3xl mx-auto leading-relaxed">
          ABIS proudly partners with Fortune 500 organisations, EDA, Digital, AI, Global Capability Centres (GCCs), Semiconductor Companies, Product Engineering Firms, Automotive Leaders, Healthcare Enterprises, and Technology Innovators.
        </p>
      </div>

      {/* Row 1 */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-abis-offwhite to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-abis-offwhite to-transparent z-10 pointer-events-none" />
        <div className="flex overflow-hidden py-3 select-none group">
          <div className="flex shrink-0 items-center gap-5 animate-marquee group-hover:[animation-play-state:paused]">
            {[...row1, ...row1].map((logo, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center h-16 w-36 px-4 rounded-xl bg-white border border-abis-light shadow-card hover:shadow-card-hover transition-shadow"
              >
                <Image
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  width={120}
                  height={48}
                  className="max-h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="relative mt-4">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-abis-offwhite to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-abis-offwhite to-transparent z-10 pointer-events-none" />
        <div className="flex overflow-hidden py-3 select-none group">
          <div className="flex shrink-0 items-center gap-5 animate-marquee-reverse group-hover:[animation-play-state:paused]">
            {[...row2, ...row2].map((logo, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center h-16 w-36 px-4 rounded-xl bg-white border border-abis-light shadow-card hover:shadow-card-hover transition-shadow"
              >
                <Image
                  src={logo.src}
                  alt={`${logo.name} logo`}
                  width={120}
                  height={48}
                  className="max-h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pending Case Studies / Employee Milestones placeholder block */}
      <div className="max-w-4xl mx-auto px-6 mt-10">
        <div className="rounded-2xl bg-white border border-abis-light p-5 flex items-start gap-3 text-sm text-fg-muted shadow-card">
          <Info className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-fg">Case Studies &amp; Employee Milestones — Content pending from ABIS.</span>{" "}
            Approved client case studies and team milestone highlights will be published here once finalised by ABIS leadership.
          </div>
        </div>
      </div>
    </section>
  );
}
