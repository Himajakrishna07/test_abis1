import Link from "next/link";
import { Cpu, Car, ArrowRight, CheckCircle2 } from "lucide-react";

const semiconItems = [
  "Silicon Design & Verification Engineering",
  "Physical Design, DFT & Analog / Mixed Signal",
  "Embedded Systems, Firmware, Edge & IoT",
  "Cloud & Connected Platforms (Azure & AWS IoT)",
];

const autoItems = [
  "Embedded Automotive Software (AUTOSAR, CAN/LIN, ECU)",
  "EV Engineering (BMS, Power Electronics, Motor Control)",
  "ADAS & Autonomous Driving (Sensor Fusion, Radar, LiDAR)",
  "ISO 26262, ASPICE, MISRA-C & Engineering Tools",
];

export default function DomainHighlights() {
  return (
    <section className="section-bg-pale py-20 border-b border-abis-light">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <span className="accent-line" />
          <h2 className="text-3xl sm:text-4xl font-extrabold text-fg tracking-tight mb-3">
            Specialized <span className="text-gradient-blue">Engineering Practices</span>
          </h2>
          <p className="text-base text-fg-muted leading-relaxed">
            Dedicated engineering capability and niche talent solutions for Semiconductor and Automotive leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Semiconductor card */}
          <div className="card card-top-accent p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-abis-pale">
                  <Cpu className="w-5 h-5 text-abis-blue" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-abis-blue uppercase tracking-wider">Chip to Cloud</div>
                  <h3 className="text-xl font-extrabold text-fg">Akshaya Semiconductor Services</h3>
                </div>
              </div>
              <p className="text-sm text-fg-muted leading-relaxed">
                End-to-end semiconductor engineering and talent solutions spanning the entire silicon design lifecycle — from concept to commercialization.
              </p>
              <ul className="space-y-2.5 pt-1">
                {semiconItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                    <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/semiconductor"
              className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group w-fit"
            >
              Explore Semiconductor Services
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Automotive card */}
          <div className="card card-top-accent p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-abis-pale">
                  <Car className="w-5 h-5 text-abis-blue" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-abis-blue uppercase tracking-wider">Connected Mobility</div>
                  <h3 className="text-xl font-extrabold text-fg">Automotive &amp; Mobility Solutions</h3>
                </div>
              </div>
              <p className="text-sm text-fg-muted leading-relaxed">
                Specialized staffing and engineering solutions for Automotive OEMs, Electric Vehicle Companies, and Product Engineering Organizations.
              </p>
              <ul className="space-y-2.5 pt-1">
                {autoItems.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-fg-muted">
                    <CheckCircle2 className="w-4 h-4 text-abis-blue shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href="/automotive"
              className="inline-flex items-center gap-2 text-sm font-semibold text-abis-blue hover:text-abis-deep transition-colors group w-fit"
            >
              Explore Automotive Solutions
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
