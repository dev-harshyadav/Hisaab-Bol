// Full 10-Section Cinematic Scroll-Storytelling Landing Experience for Hisaab Bol
import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { LandingHeader } from './LandingHeader';
import { CinematicIntro } from './CinematicIntro';
import { HeroSection } from './HeroSection';
import { ProblemSection } from './ProblemSection';
import { VoiceStorySection } from './VoiceStorySection';
import { ProductDemoSection } from './ProductDemoSection';
import { TimelineSection } from './TimelineSection';
import { PaymentStorySection } from './PaymentStorySection';
import { VoiceQuerySection } from './VoiceQuerySection';
import { MobileShowcaseSection } from './MobileShowcaseSection';
import { ImpactSection } from './ImpactSection';
import { FinalCtaSection } from './FinalCtaSection';
import { LandingFooter } from './LandingFooter';

export const LandingExperience: React.FC = () => {
  const [showIntro, setShowIntro] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F5EB] text-[#13251D] flex flex-col font-sans selection:bg-[#F15A24]/20 selection:text-[#09251C] overflow-x-hidden">
      <AnimatePresence>
        {showIntro && <CinematicIntro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      <LandingHeader />
      <main className="flex-1">
        {/* Section 1: Hero */}
        <HeroSection onReplayIntro={() => setShowIntro(true)} />
        {/* Section 2: The Problem */}
        <ProblemSection />
        {/* Section 3: Signature 8-Scene Persistent Scroll Transformation */}
        <VoiceStorySection />
        {/* Section 4: 11-Step Interactive Product Playground */}
        <ProductDemoSection />
        {/* Section 5: Amendments */}
        <TimelineSection />
        {/* Section 6: Payments */}
        <PaymentStorySection />
        {/* Section 7: Memory, Retrieval & Language Experience */}
        <VoiceQuerySection />
        {/* Section 8: Mobile Product Showcase */}
        <MobileShowcaseSection />
        {/* Section 9: Impact */}
        <ImpactSection />
        {/* Section 10: Final CTA */}
        <FinalCtaSection />
      </main>
      <LandingFooter />
    </div>
  );
};
