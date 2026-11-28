// Section 1: Cinematic, Mobile-First Hero for Hisaab Bol
import React, { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { gsap, prefersReducedMotion } from '../../utils/gsapConfig';
import { Mic, ArrowRight, ArrowDown, Play } from 'lucide-react';
import { HisaabVoiceOrb } from './HisaabVoiceOrb';

interface HeroSectionProps {
  onReplayIntro?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onReplayIntro }) => {
  const { enterWorkspace } = useApp();

  const sectionRef = useRef<HTMLElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const orbWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(badgeRef.current, { y: 12, opacity: 0, duration: 0.4, delay: 0.1 })
        .from([line1Ref.current, line2Ref.current], {
          y: 26,
          opacity: 0,
          duration: 0.55,
          stagger: 0.1,
        }, '-=0.18')
        .from(copyRef.current, { y: 16, opacity: 0, duration: 0.45 }, '-=0.3')
        .from(ctaRef.current, { y: 14, opacity: 0, duration: 0.45 }, '-=0.25')
        .from(orbWrapRef.current, { scale: 0.94, opacity: 0, duration: 0.6 }, '-=0.4');
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-center pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 bg-[#F7F5EB] overflow-hidden"
    >
      <div className="absolute inset-0 bg-paper-dots opacity-65 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10 my-auto">
        {/* Left / Mobile-First Top: Editorial Typography & CTAs */}
        <div className="lg:col-span-7 text-left space-y-5 sm:space-y-6">
          <div
            ref={badgeRef}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EEEBDD] border border-[#E2DEC9] text-[10px] sm:text-xs font-mono tracking-wider uppercase text-[#13251D] font-semibold"
          >
            <span className="w-2 h-2 rounded-full bg-[#F15A24] animate-pulse shrink-0" />
            <span>VOICE-FIRST WORK AGREEMENTS · BUILT FOR BHARAT</span>
          </div>

          <h1 className="font-serif text-[clamp(2.85rem,10vw,5.75rem)] font-bold tracking-tight text-[#09251C] leading-[0.94]">
            <span ref={line1Ref} className="block">
              Keh diya tha.
            </span>
            <span ref={line2Ref} className="block italic font-normal text-[#F15A24] mt-1">
              Ab yaad bhi rahe.
            </span>
          </h1>

          <p
            ref={copyRef}
            className="font-sans text-[15px] sm:text-lg text-[#13251D]/80 max-w-xl leading-relaxed"
          >
            Speak naturally. Turn conversations about work, payments and changes into a shared
            record both sides can confirm.
          </p>

          <div
            ref={ctaRef}
            className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
          >
            <button
              type="button"
              onClick={() => enterWorkspace('voice_capture')}
              className="px-6 py-4 rounded-full bg-[#09251C] hover:bg-[#102F25] text-[#F7F5EB] font-sans font-bold text-sm sm:text-base flex items-center justify-center space-x-3 shadow-hisaab-md hover:shadow-hisaab-lg transition-all active:scale-[0.98] touch-target"
            >
              <span className="w-7 h-7 rounded-full bg-[#F15A24] text-white flex items-center justify-center shrink-0">
                <Mic className="w-4 h-4" />
              </span>
              <span>Bolkar agreement banayein</span>
              <ArrowRight className="w-4 h-4 text-[#E6A07A] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('voice-story')}
              className="px-6 py-4 rounded-full bg-[#EEEBDD]/80 hover:bg-[#EEEBDD] text-[#13251D] border border-[#E2DEC9] font-sans font-semibold text-sm sm:text-base flex items-center justify-center space-x-2 transition-all touch-target"
            >
              <span>See how it works</span>
              <ArrowDown className="w-4 h-4 text-[#77766E]" />
            </button>
          </div>

          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#77766E] hover:text-[#09251C] transition-colors pt-1"
            >
              <Play className="w-3 h-3 text-[#F15A24]" />
              <span>Watch 8-second story intro</span>
            </button>
          )}
        </div>

        {/* Right / Mobile-First Stacked: Signature 6-State Voice Orb */}
        <div ref={orbWrapRef} className="lg:col-span-5 flex flex-col items-center justify-center">
          <HisaabVoiceOrb onOpenDeed={() => enterWorkspace('deed_review')} />
        </div>
      </div>
    </section>
  );
};
