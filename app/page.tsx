import HeroSection from "@/components/HeroSection";
import CredibilityBar from "@/components/CredibilityBar";
import AboutTeaser from "@/components/AboutTeaser";
import ServicesGrid from "@/components/ServicesGrid";
import IndustryEcosystem from "@/components/IndustryEcosystem";
import WhyChooseAbis from "@/components/WhyChooseAbis";
import ClientLogoCarousel from "@/components/ClientLogoCarousel";
import LifeTeaser from "@/components/LifeTeaser";
import CtaBanner from "@/components/CtaBanner";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroSection />
      {/* 2. Credibility */}
      <CredibilityBar />
      {/* 3. About teaser */}
      <AboutTeaser />
      {/* 4. Services grid */}
      <ServicesGrid />
      {/* 5. Industries */}
      <IndustryEcosystem />
      {/* 6. Why ABIS */}
      <WhyChooseAbis />
      {/* 7. Client logos */}
      <ClientLogoCarousel />
      {/* 8. Life at ABIS teaser */}
      <LifeTeaser />
      {/* 9. CTA band */}
      <CtaBanner
        title="Let's Build Something Together"
        subtitle="Whether you need the right talent, strategic workforce solutions, or technology expertise — ABIS is ready to help."
        primaryButtonText="Discuss Your Requirement"
        primaryButtonHref="/contact"
        secondaryButtonText="Explore Our Services"
        secondaryButtonHref="/services"
      />
    </>
  );
}
