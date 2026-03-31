import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./components/sections/HeroSection";
import { FlowSection } from "./components/sections/FlowSection";
import { PlatformSection } from "./components/sections/PlatformSection";
import { UseCasesSection } from "./components/sections/UseCasesSection";
import { ArchitectureSection } from "./components/sections/ArchitectureSection";
import { SocialProofSection } from "./components/sections/SocialProofSection";
import { CTASection } from "./components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FlowSection />
        <PlatformSection />
        <UseCasesSection />
        <ArchitectureSection />
        <SocialProofSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
