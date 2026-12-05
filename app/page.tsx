import HeroSection from "@/components/HeroSection";
import ExpertiseGrid from "@/components/ExpertiseGrid";
import WhyChooseAbis from "@/components/WhyChooseAbis";
import AboutTeaser from "@/components/AboutTeaser";
import ServicesGrid from "@/components/ServicesGrid";
import DomainHighlights from "@/components/DomainHighlights";
import IndustryEcosystem from "@/components/IndustryEcosystem";
import LifeTeaser from "@/components/LifeTeaser";
import ClientLogoCarousel from "@/components/ClientLogoCarousel";
import CtaBanner from "@/components/CtaBanner";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />
      {/* 2. Our Expertise */}
      <ExpertiseGrid />
      {/* 3. Why ABIS (8 points) */}
      <WhyChooseAbis />
      {/* 4. About teaser */}
      <AboutTeaser />
      {/* 5. Services overview */}
      <ServicesGrid />
      {/* 6. Semiconductor & Automotive highlights */}
      <DomainHighlights />
      {/* 7. Industries */}
      <IndustryEcosystem />
      {/* 8. Careers teaser */}
      <LifeTeaser />
      {/* 9. Clients */}
      <ClientLogoCarousel />
      {/* 10. Contact CTA */}
      <CtaBanner
        title="Let's Build the Future Together"
        subtitle="Partner with Akshaya Business IT Solutions (ABIS) for permanent staffing, staff augmentation, semiconductor engineering, automotive solutions, and technology delivery."
        primaryButtonText="Contact Us"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
