
"use client";

import { useReveal } from "@/hooks/use-reveal";
import { Hero } from "@/components/sections/hero";
import { BreakPattern } from "@/components/sections/break-pattern";
import { ProblemSection } from "@/components/sections/problem";
import { ProductSection } from "@/components/sections/product";
import { TimelineSection } from "@/components/sections/timeline";
import { BenefitsSection } from "@/components/sections/benefits";
import { BonusesSection } from "@/components/sections/bonuses";
import { SocialProofSection } from "@/components/sections/social-proof";
import PricingSection1 from "@/components/ui/pricing-section-1";
import { Footer } from "@/components/sections/footer";
import { BackRedirect } from "@/components/ui/back-redirect";

export default function Home() {
  useReveal();

  return (
    <main className="flex flex-col min-h-screen">
      <BackRedirect url="https://reveal-history-unlocked.lovable.app/" />
      <Hero />
      <BreakPattern />
      <ProblemSection />
      <ProductSection />
      <TimelineSection />
      <BenefitsSection />
      <BonusesSection />
      <SocialProofSection />
      <PricingSection1 />
      <Footer />
    </main>
  );
}
