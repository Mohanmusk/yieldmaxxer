import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { QuoteSection } from "@/components/QuoteSection";
import { DashboardPreview } from "@/components/DashboardPreview";
import { WasteSection } from "@/components/WasteSection";
import { HowItWorks } from "@/components/HowItWorks";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { WaitlistModal } from "@/components/WaitlistModal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <QuoteSection />
        <DashboardPreview />
        <WasteSection />
        <HowItWorks />
        <CTASection />
      </main>
      <Footer />
      <WaitlistModal />
    </>
  );
}
