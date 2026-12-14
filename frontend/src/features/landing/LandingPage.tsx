import { CreatorSection } from "./CreatorSection.tsx";
import { FaqSection } from "./FaqSection.tsx";
import { FeaturesSection } from "./FeaturesSection.tsx";
import { HeroSection } from "./HeroSection.tsx";
import { HowItWorksSection } from "./HowItWorksSection.tsx";
import { PricingSection } from "./PricingSection.tsx";

/**
 * Public landing page composing hero, features, workflow, creator, pricing, and FAQ sections.
 */
export function LandingPage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CreatorSection />
      <PricingSection />
      <FaqSection />
    </>
  );
}
