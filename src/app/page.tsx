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

export default function Home() {
  return (
    <main className="min-h-screen bg-[#231F20] text-[#F7F2F2]">
      <Navbar />
      <HeroSection />
      <SmmServicesSection />
      <HowToUseSmmPanelSection />
      <PaymentMethodsSection />
      <KeyFeaturesSection />
      <StorySection />
      <AdvantagesSection />
      <MarketingSection />
      <AffiliateSection />
      <WhyChooseSection />
      <KeyFeaturesSection sectionId="key-features-repeat" />
      <ClientFeedbackSection />
      <CountryProviderSection />
      <FAQSection />
      <BlogSection />
      <PaymentTrustSection />
      <Footer />
    </main>
  );
}