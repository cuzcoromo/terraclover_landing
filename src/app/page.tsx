import { AboutUsSection } from "@/components/landing/about-us-section";
import { CommitmentSection } from "@/components/landing/commitment-section";
import { FooterSection } from "@/components/landing/footer-section";
import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { LegalitySection } from "@/components/landing/legality-section";
import { ProjectSection } from "@/components/landing/project-section";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-grow">
        <HeroSection />
        <AboutUsSection />
        <CommitmentSection />
        <ProjectSection />
        <LegalitySection />
      </div>
      <FooterSection />
    </main>
  );
}
