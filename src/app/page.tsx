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
import ScrollProgress from "@/components/ScrollProgress";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <main className="min-h-screen bg-[#231F20] text-[#F7F2F2]">
        <ScrollProgress />
        <Navbar />
        <HeroSection />
        <ScrollReveal variant="flipUp">
          <SmmServicesSection />
        </ScrollReveal>
        <HowToUseSmmPanelSection />
        <ScrollReveal variant="left">
          <PaymentMethodsSection />
        </ScrollReveal>
        <ScrollReveal variant="clip">
          <KeyFeaturesSection />
        </ScrollReveal>
        <ScrollReveal variant="right">
          <StorySection />
        </ScrollReveal>
        <ScrollReveal variant="scale">
          <AdvantagesSection />
        </ScrollReveal>
        <ScrollReveal variant="clip">
          <MarketingSection />
        </ScrollReveal>
        <ScrollReveal variant="scale">
          <AffiliateSection />
        </ScrollReveal>
        <ScrollReveal variant="left">
          <WhyChooseSection />
        </ScrollReveal>
        <ScrollReveal variant="rotate">
          <KeyFeaturesSection sectionId="key-features-repeat" />
        </ScrollReveal>
        <ScrollReveal variant="scale">
          <ClientFeedbackSection />
        </ScrollReveal>
        <ScrollReveal variant="right">
          <CountryProviderSection />
        </ScrollReveal>
        <ScrollReveal variant="clip">
          <FAQSection />
        </ScrollReveal>
        <ScrollReveal variant="flipUp">
          <BlogSection />
        </ScrollReveal>
        <ScrollReveal variant="scale">
          <PaymentTrustSection />
        </ScrollReveal>
        <ScrollReveal variant="right">
          <Footer />
        </ScrollReveal>
      </main>
    </MotionConfig>
  );
}