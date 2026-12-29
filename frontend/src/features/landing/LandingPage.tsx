import { useRef } from "react";
import { useGsapReveal } from "../../hooks/useGsapReveal.ts";
import { CreatorSection } from "./CreatorSection.tsx";
import { FaqSection } from "./FaqSection.tsx";
import { FeaturesSection } from "./FeaturesSection.tsx";
import { HeroSection } from "./HeroSection.tsx";
import { HowItWorksSection } from "./HowItWorksSection.tsx";
import { PricingSection } from "./PricingSection.tsx";

/**
 * Public landing page composing hero, features, workflow, creator, pricing, and FAQ sections
 * with prefers-reduced-motion-safe GSAP entrance and ScrollTrigger reveals.
 */
export function LandingPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  useGsapReveal(containerRef);

  return (
    <div ref={containerRef}>
      <HeroSection />
      <FeaturesSection />
      <HowItWorksSection />
      <CreatorSection />
      <PricingSection />
      <FaqSection />
    </div>
  );
}
