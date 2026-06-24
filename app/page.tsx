"use client";

import Navbar from "@/components/Navbar";
import MarqueeBanner from "@/components/MarqueeBanner";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import PlatformSection from "@/components/PlatformSection";
import WibeStudioShowcase from "@/components/WibeStudioShowcase";
import BenefitsSection from "@/components/BenefitsSection";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import { LanguageProvider } from "@/components/LanguageProvider";
import LanguageLoader from "@/components/LanguageLoader";
import FeeOverviewSection from "@/components/FeeOverviewSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import PetParkingSection from "@/components/PetParkingSection";
import FAQSection from "@/components/FAQSection";
import NeighborhoodSection from "@/components/NeighborhoodSection";
import OfficeHoursSection from "@/components/OfficeHoursSection";
import ShowcaseSection from "@/components/ShowcaseSection";
import StickyCommunityGallery from "@/components/StickyCommunityGallery";

export default function Home() {
  return (
    <LanguageProvider>
      <LanguageLoader />
      <CustomCursor />
      <Navbar />
      <MarqueeBanner />
      <SmoothScroll>
        <main>
          <Hero />
          <WibeStudioShowcase />
          <AboutSection />
          <StickyCommunityGallery />
          <PricingSection />
          <FeeOverviewSection />
          <AmenitiesSection />
          <PlatformSection />
          <BenefitsSection />
          <TestimonialsSection />
          <PetParkingSection />
          <FAQSection />
          <NeighborhoodSection />
          <OfficeHoursSection />
          <ShowcaseSection />
          <CTASection />
        </main>
        <Footer />
      </SmoothScroll>
    </LanguageProvider>
  );
}
