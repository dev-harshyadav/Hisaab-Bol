// Section 10: Final CTA — Concentric Brand Pulse Signature & Closing Call-to-Action
import React, { useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { gsap, prefersReducedMotion } from '../../utils/gsapConfig';
import { ArrowRight, Mic, Sparkles } from 'lucide-react';

export const FinalCtaSection: React.FC = () => {
  const { enterWorkspace, startGuidedDemo } = useApp();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-reveal',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 px-4 sm:px-6 bg-[#09251C] text-[#F7F5EB] relative overflow-hidden text-center"
    >
      <div className="absolute inset-0 bg-dark-dots opacity-25 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-7">
        {/* Distinct Concentric Brand Mark Pulse (Echoes Hisaab Bol 'ह' Identity) */}
        <div className="cta-reveal relative w-20 h-20 mx-auto flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0.05, 0.35] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full border border-[#F15A24]"
          />
          <div className="w-14 h-14 rounded-2xl bg-[#102F25] border border-[#1B4335] text-[#F7F5EB] flex items-center justify-center font-serif text-2xl font-bold shadow-hisaab-md">
            ह
          </div>
        </div>

        <h2 className="cta-reveal font-serif text-[clamp(2.5rem,8vw,5.25rem)] font-bold tracking-tight text-[#F7F5EB] leading-[0.96]">
          Agli baar sirf bolna nahi. <br />
          <span className="italic font-normal text-[#F15A24]">Yaad bhi rakhna.</span>
        </h2>

        <p className="cta-reveal font-sans text-sm sm:text-lg text-[#F7F5EB]/75 max-w-xl mx-auto leading-relaxed">
          If it was agreed, it should be remembered. Create your first voice-first work agreement
          in seconds.
        </p>

        <div className="cta-reveal pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 max-w-md sm:max-w-none mx-auto">
          <button
            type="button"
            onClick={() => enterWorkspace('voice_capture')}
            className="px-7 py-4 rounded-full bg-[#F15A24] hover:bg-[#d94d1a] text-white font-sans font-bold text-sm sm:text-base flex items-center justify-center space-x-2.5 shadow-hisaab-xl transition-all active:scale-[0.98] touch-target"
          >
            <Mic className="w-4 h-4" />
            <span>Create your first agreement.</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={startGuidedDemo}
            className="px-7 py-4 rounded-full bg-[#102F25] hover:bg-[#173F32] text-[#F7F5EB] border border-[#1B4335] font-mono text-xs sm:text-sm font-bold flex items-center justify-center space-x-2 transition-colors touch-target"
          >
            <Sparkles className="w-4 h-4 text-[#E6A07A]" />
            <span>Try the interactive demo.</span>
          </button>
        </div>
      </div>
    </section>
  );
};
