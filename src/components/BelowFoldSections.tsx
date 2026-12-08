"use client";

import React from "react";
import { AboutIntroSection } from "@/components/AboutIntroSection";
import { ShowcaseCollageSection } from "@/components/ShowcaseCollageSection";
import { CasesSection } from "@/components/CasesSection";
import { ApproachServicesSection } from "@/components/ApproachServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { InsightsSection } from "@/components/InsightsSection";
import { ClosingFooterSection } from "@/components/ClosingFooterSection";

interface BelowFoldSectionsProps {
  onOpenDiscovery: (pillar?: string) => void;
}

export function BelowFoldSections({ onOpenDiscovery }: BelowFoldSectionsProps) {
  return (
    <>
      <div className="relative z-10 bg-[#f9f8f3] shadow-[0_24px_64px_rgba(21,19,20,0.14)]">
        <AboutIntroSection onOpenDiscovery={() => onOpenDiscovery()} />
        <ShowcaseCollageSection />
        <CasesSection onOpenDiscovery={() => onOpenDiscovery()} />
        <ApproachServicesSection onOpenDiscovery={onOpenDiscovery} />
        <TestimonialsSection onOpenDiscovery={() => onOpenDiscovery()} />
        <InsightsSection />
      </div>

      <ClosingFooterSection onOpenDiscovery={() => onOpenDiscovery()} />
      <div id="contact" className="h-px w-full bg-[#f9f8f3]" aria-hidden="true" />
    </>
  );
}
