import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SmmServicesSection from "@/components/SmmServicesSection";
import HowToUseSmmPanelSection from "@/components/HowToUseSmmPanelSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#231F20] text-[#F7F2F2]">
      <Navbar />
      <HeroSection />
      <SmmServicesSection />
      <HowToUseSmmPanelSection />
    </main>
  );
}