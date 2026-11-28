import type { Metadata } from "next";
import CareerPortal from "@/components/CareerPortal";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Careers",
  description: "Explore career opportunities at Akshaya Business IT Solutions (ABIS) across Hyderabad, Bengaluru, and beyond.",
};

export default function CareersPage() {
  return (
    <>
      <PageHeader
        title="Careers at ABIS"
        subtitle="Join a team that has been building careers and businesses for over two decades."
        breadcrumbs={[{ label: "Careers" }]}
      />

      <section className="section-bg-white py-16">
        <div className="max-w-4xl mx-auto px-6">
          <CareerPortal />
        </div>
      </section>

      <CtaBanner
        title="Know Someone Great?"
        subtitle="Refer a qualified professional to our team and help them find their next opportunity."
        primaryButtonText="Get in Touch"
        primaryButtonHref="/contact"
        secondaryButtonText="Our Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
