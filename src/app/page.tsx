"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { SmoothScroll } from "@/components/SmoothScroll";
import { BreakthroughHeader } from "@/components/BreakthroughHeader";
import { HeroSection } from "@/components/HeroSection";
import { ClientLogoMarquee } from "@/components/ClientLogoMarquee";

const AboutIntroSection = dynamic(() =>
  import("@/components/AboutIntroSection").then((m) => m.AboutIntroSection)
);
const ShowcaseCollageSection = dynamic(() =>
  import("@/components/ShowcaseCollageSection").then(
    (m) => m.ShowcaseCollageSection
  )
);
const CasesSection = dynamic(() =>
  import("@/components/CasesSection").then((m) => m.CasesSection)
);
const ApproachServicesSection = dynamic(() =>
  import("@/components/ApproachServicesSection").then(
    (m) => m.ApproachServicesSection
  )
);
const TestimonialsSection = dynamic(() =>
  import("@/components/TestimonialsSection").then(
    (m) => m.TestimonialsSection
  )
);
const InsightsSection = dynamic(() =>
  import("@/components/InsightsSection").then((m) => m.InsightsSection)
);
const ClosingFooterSection = dynamic(() =>
  import("@/components/ClosingFooterSection").then(
    (m) => m.ClosingFooterSection
  )
);
const DiscoveryCallModal = dynamic(
  () =>
    import("@/components/DiscoveryCallModal").then(
      (mod) => mod.DiscoveryCallModal
    ),
  { ssr: false }
);

export default function HomePage() {
  const [discoveryOpen, setDiscoveryOpen] = useState(false);
  const [hasOpenedDiscovery, setHasOpenedDiscovery] = useState(false);
  const [discoveryPillar, setDiscoveryPillar] = useState<string | undefined>(
    undefined
  );

  const openDiscovery = (pillar?: string) => {
    setDiscoveryPillar(pillar);
    setHasOpenedDiscovery(true);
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

      {hasOpenedDiscovery && (
        <DiscoveryCallModal
          open={discoveryOpen}
          initialPillar={discoveryPillar}
          onClose={() => setDiscoveryOpen(false)}
        />
      )}
    </>
  );
}
