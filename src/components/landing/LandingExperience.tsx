// Full Multi-Section Landing Experience for Hisaab Bol
// Designed with Wispr Flow level craftsmanship, motion, and visual storytelling
import React from 'react';
import { LandingHeader } from './LandingHeader';
import { HeroSection } from './HeroSection';
import { VoiceStorySection } from './VoiceStorySection';
import { ProductDemoSection } from './ProductDemoSection';
import { ProblemSection } from './ProblemSection';
import { HowItWorksSection } from './HowItWorksSection';
import { TimelineSection } from './TimelineSection';
import { VoiceQuerySection } from './VoiceQuerySection';
import { BuiltForWorkSection } from './BuiltForWorkSection';
import { TrustSection } from './TrustSection';
import { FinalCtaSection } from './FinalCtaSection';
import { LandingFooter } from './LandingFooter';

export const LandingExperience: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F8F5EC] text-[#17221D] flex flex-col font-sans selection:bg-[#E85B27]/20 selection:text-[#10271F]">
      <LandingHeader />
      <main className="flex-1">
        <HeroSection />
        <VoiceStorySection />
        <ProductDemoSection />
        <ProblemSection />
        <HowItWorksSection />
        <TimelineSection />
        <VoiceQuerySection />
        <BuiltForWorkSection />
        <TrustSection />
        <FinalCtaSection />
      </main>
      <LandingFooter />
    </div>
  );
};

