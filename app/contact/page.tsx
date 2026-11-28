import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageHeader from "@/components/PageHeader";
import { Phone, Mail, MapPin, Building2, Globe2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Akshaya Business IT Solutions (ABIS). Reach our team in Hyderabad, Bengaluru, or New Jersey.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Reach our team to discuss your talent, staffing, or technology requirement."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="section-bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold text-fg mb-6">Send an Enquiry</h2>
              <ContactForm />
            </div>

            {/* Contact info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="card p-6 card-top-accent">
                <h3 className="font-bold text-fg mb-4">Direct Contact</h3>
                <div className="space-y-3 text-sm text-fg-muted">
                  <a href="tel:04048546345" className="flex items-center gap-3 hover:text-abis-blue transition-colors group">
                    <div className="p-2 rounded-lg bg-abis-pale group-hover:bg-abis-light transition-colors">
                      <Phone className="w-4 h-4 text-abis-blue" />
                    </div>
                    040-48546345
                  </a>
                  <a href="mailto:hr@akshayaitsolutions.com" className="flex items-center gap-3 hover:text-abis-blue transition-colors group">
                    <div className="p-2 rounded-lg bg-abis-pale group-hover:bg-abis-light transition-colors">
                      <Mail className="w-4 h-4 text-abis-blue" />
                    </div>
                    hr@akshayaitsolutions.com
                  </a>
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-abis-pale shrink-0">
                      <MapPin className="w-4 h-4 text-abis-blue" />
                    </div>
                    Hyderabad &bull; Bengaluru &bull; New Jersey (USA)
                  </div>
                </div>
              </div>

              {/* Offices */}
              <div className="card p-6">
                <h3 className="font-bold text-fg mb-4">Our Offices</h3>
                <div className="space-y-5 text-xs text-fg-muted leading-relaxed">
                  <div>
                    <p className="font-semibold text-sm text-fg flex items-center gap-1.5 mb-1">
                      <Building2 className="w-4 h-4 text-abis-blue" /> Hyderabad (Corporate)
                    </p>
                    <p>8th Floor, Tower 01, Vasavi Sky City,<br />Gachibowli Cir, Telecom Nagar,<br />Hyderabad, Telangana 500032.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-fg flex items-center gap-1.5 mb-1">
                      <Building2 className="w-4 h-4 text-abis-blue" /> Bengaluru Branch
                    </p>
                    <p>Vayuhu, 25 Kalpana Chawla Road,<br />Sanjayanagara, Bengaluru, Karnataka 560094.</p>
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-fg flex items-center gap-1.5 mb-1">
                      <Globe2 className="w-4 h-4 text-abis-blue" /> USA Location
                    </p>
                    <p>51 Cragwood Rd #301,<br />South Plainfield, NJ 07080, USA.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
