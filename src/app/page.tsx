"use client";

import React, { useState } from "react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { BreakthroughHeader } from "@/components/BreakthroughHeader";
import { HeroSection } from "@/components/HeroSection";
import { ClientLogoMarquee } from "@/components/ClientLogoMarquee";
import { AboutIntroSection } from "@/components/AboutIntroSection";
import { ShowcaseCollageSection } from "@/components/ShowcaseCollageSection";
import { CasesSection } from "@/components/CasesSection";
import { ApproachServicesSection } from "@/components/ApproachServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { InsightsSection } from "@/components/InsightsSection";
import { ClosingFooterSection } from "@/components/ClosingFooterSection";
import { DiscoveryCallModal } from "@/components/DiscoveryCallModal";

export default function HomePage() {
  const [discoveryOpen, setDiscoveryOpen] = useState(false);
  const [discoveryPillar, setDiscoveryPillar] = useState<string | undefined>(
    undefined
  );

  const openDiscovery = (pillar?: string) => {
    setDiscoveryPillar(pillar);
    setDiscoveryOpen(true);
  };

  return (
    <>
      <SmoothScroll />
      <BreakthroughHeader onOpenDiscovery={() => openDiscovery()} />

      <main className="relative z-10 bg-[#f9f8f3] shadow-[0_24px_64px_rgba(21,19,20,0.14)]">
        <HeroSection onOpenDiscovery={() => openDiscovery()} />
        <ClientLogoMarquee />
        <AboutIntroSection onOpenDiscovery={() => openDiscovery()} />
        <ShowcaseCollageSection />
        <CasesSection onOpenDiscovery={() => openDiscovery()} />
        <ApproachServicesSection onOpenDiscovery={openDiscovery} />
        <TestimonialsSection onOpenDiscovery={() => openDiscovery()} />
        <InsightsSection />
      </main>

      <ClosingFooterSection onOpenDiscovery={() => openDiscovery()} />
      <div id="contact" className="h-px w-full bg-[#f9f8f3]" aria-hidden="true" />

      <DiscoveryCallModal
        open={discoveryOpen}
        initialPillar={discoveryPillar}
        onClose={() => setDiscoveryOpen(false)}
      />
    </>
  );
}
