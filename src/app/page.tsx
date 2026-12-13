import { MotionConfig } from "motion/react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SmmServicesSection from "@/components/SmmServicesSection";
import HowToUseSmmPanelSection from "@/components/HowToUseSmmPanelSection";
import PaymentMethodsSection from "@/components/PaymentMethodsSection";
import KeyFeaturesSection from "@/components/KeyFeaturesSection";
import StorySection from "@/components/StorySection";
import AdvantagesSection from "@/components/AdvantagesSection";
import MarketingSection from "@/components/MarketingSection";
import AffiliateSection from "@/components/AffiliateSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import ClientFeedbackSection from "@/components/ClientFeedbackSection";
import CountryProviderSection from "@/components/CountryProviderSection";
import FAQSection from "@/components/FAQSection";
import BlogSection from "@/components/BlogSection";
import PaymentTrustSection from "@/components/PaymentTrustSection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#231F20] text-[#F7F2F2]">
        <Navbar />
        <HeroSection />
        <ScrollReveal>
          <SmmServicesSection />
        </ScrollReveal>
        <HowToUseSmmPanelSection />
        <ScrollReveal>
          <PaymentMethodsSection />
        </ScrollReveal>
        <ScrollReveal>
          <KeyFeaturesSection />
        </ScrollReveal>
        <ScrollReveal>
          <StorySection />
        </ScrollReveal>
        <ScrollReveal>
          <AdvantagesSection />
        </ScrollReveal>
        <ScrollReveal>
          <MarketingSection />
        </ScrollReveal>
        <ScrollReveal>
          <AffiliateSection />
        </ScrollReveal>
        <ScrollReveal>
          <WhyChooseSection />
        </ScrollReveal>
        <ScrollReveal>
          <KeyFeaturesSection sectionId="key-features-repeat" />
        </ScrollReveal>
        <ScrollReveal>
          <ClientFeedbackSection />
        </ScrollReveal>
        <ScrollReveal>
          <CountryProviderSection />
        </ScrollReveal>
        <ScrollReveal>
          <FAQSection />
        </ScrollReveal>
        <ScrollReveal>
          <BlogSection />
        </ScrollReveal>
        <ScrollReveal>
          <PaymentTrustSection />
        </ScrollReveal>
        <ScrollReveal>
          <Footer />
        </ScrollReveal>
      </main>
    </MotionConfig>
  );
}