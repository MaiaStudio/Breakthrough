"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { SmoothScroll } from "@/components/SmoothScroll";
import { BreakthroughHeader } from "@/components/BreakthroughHeader";
import { HeroSection } from "@/components/HeroSection";
import { ClientLogoMarquee } from "@/components/ClientLogoMarquee";

const BelowFoldSections = dynamic(
  () =>
    import("@/components/BelowFoldSections").then(
      (mod) => mod.BelowFoldSections
    ),
  { ssr: false }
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
  const [showBelowFold, setShowBelowFold] = useState(false);

  useEffect(() => {
    if (showBelowFold) return;
    if (window.location.hash && window.location.hash !== "#hero") {
      setShowBelowFold(true);
      return;
    }
    const wake = () => setShowBelowFold(true);
    window.addEventListener("pointermove", wake, { passive: true, once: true });
    window.addEventListener("wheel", wake, { passive: true, once: true });
    window.addEventListener("touchstart", wake, { passive: true, once: true });
    window.addEventListener("scroll", wake, { passive: true, once: true });
    window.addEventListener("keydown", wake, { passive: true, once: true });
    window.addEventListener("click", wake, { passive: true, once: true });
    return () => {
      window.removeEventListener("pointermove", wake);
      window.removeEventListener("wheel", wake);
      window.removeEventListener("touchstart", wake);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("keydown", wake);
      window.removeEventListener("click", wake);
    };
  }, [showBelowFold]);

  const openDiscovery = (pillar?: string) => {
    setDiscoveryPillar(pillar);
    setHasOpenedDiscovery(true);
    setDiscoveryOpen(true);
  };

  return (
    <>
      <SmoothScroll />
      <BreakthroughHeader onOpenDiscovery={() => openDiscovery()} />

      <main>
        <div className="relative z-10 bg-[#f9f8f3]">
          <HeroSection onOpenDiscovery={() => openDiscovery()} />
          <ClientLogoMarquee />
        </div>

        {showBelowFold && (
          <BelowFoldSections onOpenDiscovery={openDiscovery} />
        )}
      </main>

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
