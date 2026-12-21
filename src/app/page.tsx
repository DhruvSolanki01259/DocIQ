import HowItWorksSection from "@/components/landing/HowItWorksSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import LandingHeader from "@/components/landing/LandingHeader";
import LandingFooter from "@/components/landing/LandingFooter";
import AboutSection from "@/components/landing/AboutSection";
import HeroSection from "@/components/landing/HeroSection";
import CTASection from "@/components/landing/CTASection";
import { currentUser } from "@/data/landing";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-slate-900">
      <LandingHeader user={currentUser} />
      <HeroSection user={currentUser} />
      <FeaturesSection />
      <HowItWorksSection />
      <AboutSection />
      <CTASection user={currentUser} />
      <LandingFooter />
    </main>
  );
}
