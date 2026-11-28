// Section 5: Amendments Section — Centered Editorial Stage & 3-Step Horizontal Progression
// Breaks 2-column monotony with centered headline + 3-stage connected timeline
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap, prefersReducedMotion } from '../../utils/gsapConfig';
import {
  ThumbsUp,
  XCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

export const TimelineSection: React.FC = () => {
  const [status, setStatus] = useState<'pending' | 'approved' | 'declined'>('pending');
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.amend-reveal',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleApprove = () => {
    setStatus('approved');
    sounds.playSuccess();
  };

  const handleDecline = () => {
    setStatus('declined');
    sounds.playUpdate();
  };

  const handleReset = () => {
    setStatus('pending');
    sounds.playUpdate();
  };

  const confirmedTotal = status === 'approved' ? '₹2,900' : '₹2,500';

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#EEEBDD] border-y border-[#E2DEC9] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto space-y-10 sm:space-y-12">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <div className="amend-reveal inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F7F5EB] border border-[#E2DEC9] text-[11px] font-mono uppercase tracking-wider text-[#13251D] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-[#F15A24]" />
            <span>The Differentiator · Versioned Amendments</span>
          </div>
          <h2 className="amend-reveal font-serif text-[clamp(2.45rem,7vw,4.5rem)] font-bold tracking-tight text-[#09251C] leading-[0.96]">
            Naya kaam. <span className="italic font-normal text-[#F15A24]">Naya agreement.</span>
          </h2>
          <p className="amend-reveal font-sans text-sm sm:text-base text-[#13251D]/80 leading-relaxed">
            Additional work is never silently added to an already confirmed agreement. Extra tasks
            remain pending until the customer approves.
          </p>
        </div>

        {/* 3-Stage Connected Timeline Progression */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch text-left">
          {/* Stage 1: Original Agreement */}
          <div className="p-6 rounded-3xl bg-[#F7F5EB] border border-[#E2DEC9] shadow-hisaab-sm flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#77766E]">
                  01 · Original Agreement
                </span>
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[#E5EFEA] text-[#164E3B]">
                  v1.0 Confirmed
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#09251C]">
                5 Fans & 8 Lights
              </h3>
              <p className="text-xs font-sans text-[#77766E] leading-relaxed">
                Confirmed by both electrician and customer before work begins. Preserved intact.
              </p>
            </div>
            <div className="pt-4 border-t border-[#E2DEC9] flex items-baseline justify-between">
              <span className="text-xs font-mono text-[#77766E]">Original Labour</span>
              <span className="font-serif text-2xl font-bold text-[#09251C] tabular-nums">
                ₹2,500
              </span>
            </div>
          </div>

          {/* Stage 2: Proposed Amendment */}
          <div className="p-6 rounded-3xl bg-[#F7F5EB] border-2 border-[#F15A24]/60 shadow-hisaab-md flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F15A24]">
                  02 · Additional Work
                </span>
                <span
                  className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                    status === 'approved'
                      ? 'bg-[#E5EFEA] text-[#164E3B]'
                      : status === 'declined'
                      ? 'bg-[#FDF2E9] text-[#B54116]'
                      : 'bg-[#FDF2E9] text-[#F15A24] animate-pulse'
                  }`}
                >
                  {status === 'approved'
                    ? 'CUSTOMER APPROVED'
                    : status === 'declined'
                    ? 'DECLINED'
                    : 'PENDING APPROVAL'}
                </span>
              </div>

              <div className="flex items-baseline justify-between">
                <h3 className="font-serif text-2xl font-bold text-[#09251C]">4 extra sockets</h3>
                <span className="font-mono text-lg font-bold text-[#F15A24] tabular-nums">
                  + ₹400
                </span>
              </div>

              <p className="text-xs font-sans text-[#77766E] leading-relaxed">
                Proposed mid-job. Does not change the ₹2,500 total until customer taps approve.
              </p>
            </div>

            {status === 'pending' ? (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-3 border-t border-[#E2DEC9]">
                <button
                  type="button"
                  onClick={handleApprove}
                  className="flex-1 py-2.5 px-4 rounded-full bg-[#164E3B] hover:bg-[#103B2C] text-[#F7F5EB] font-mono text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors touch-target"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Approve (+₹400)</span>
                </button>
                <button
                  type="button"
                  onClick={handleDecline}
                  className="py-2.5 px-4 rounded-full bg-[#EEEBDD] hover:bg-[#E2DEC9] text-[#09251C] font-mono text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors touch-target"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Decline</span>
                </button>
              </div>
            ) : (
              <div className="pt-3 border-t border-[#E2DEC9] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#77766E]">
                  Decision logged in timeline
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-mono font-semibold text-[#F15A24] flex items-center space-x-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              </div>
            )}
          </div>

          {/* Stage 3: Updated Agreement */}
          <div className="p-6 rounded-3xl bg-[#09251C] text-[#F7F5EB] border border-[#102F25] shadow-hisaab-xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#E6A07A]">
                  03 · Updated Total
                </span>
                <ShieldCheck
                  className={`w-4 h-4 ${
                    status === 'approved' ? 'text-[#6BC59A]' : 'text-[#E6A07A]/60'
                  }`}
                />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#F7F5EB]">
                {status === 'approved' ? 'Agreement v2.0 Active' : 'v1.0 Total Locked'}
              </h3>
              <p className="text-xs font-sans text-[#F7F5EB]/70 leading-relaxed">
                {status === 'pending'
                  ? 'Total stays at ₹2,500 while extra sockets await customer confirmation.'
                  : status === 'approved'
                  ? 'Original ₹2,500 + Approved ₹400 = ₹2,900 confirmed on both sides.'
                  : 'Amendment declined. Original ₹2,500 agreement remains untouched.'}
              </p>
            </div>

            <div className="pt-4 border-t border-[#102F25] flex items-baseline justify-between">
              <span className="text-xs font-mono text-[#E6A07A]">Confirmed Total</span>
              <motion.span
                key={confirmedTotal}
                initial={{ scale: 0.92, opacity: 0.7 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-serif text-4xl font-bold text-[#F15A24] tabular-nums"
              >
                {confirmedTotal}
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
