// Optional, Lightweight, Skippable Cinematic Introduction (Scenes 1–8)
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { prefersReducedMotion } from '../../utils/gsapConfig';
import { X, ArrowRight } from 'lucide-react';

interface CinematicIntroProps {
  onComplete: () => void;
}

type IntroPhase = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<IntroPhase>(1);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      onComplete();
      return;
    }

    const schedule: { p: IntroPhase; delay: number }[] = [
      { p: 2, delay: 1400 },
      { p: 3, delay: 2400 },
      { p: 4, delay: 3300 },
      { p: 5, delay: 4200 },
      { p: 6, delay: 5400 },
      { p: 7, delay: 6600 },
    ];

    schedule.forEach(({ p, delay }) => {
      const t = setTimeout(() => setPhase(p), delay);
      timersRef.current.push(t);
    });

    const endTimer = setTimeout(() => {
      onComplete();
    }, 8400);
    timersRef.current.push(endTimer);

    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, [onComplete]);

  // Allow Escape key to skip immediately
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onComplete();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] bg-[#F7F5EB] text-[#13251D] flex flex-col justify-between p-5 sm:p-8 overflow-hidden"
      role="dialog"
      aria-label="Hisaab Bol introduction"
    >
      {/* Top Bar: Brand + Always-Visible Skip */}
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-xl bg-[#09251C] text-[#F7F5EB] flex items-center justify-center font-serif font-bold text-base">
            ह
          </div>
          <span className="font-serif text-xl font-bold text-[#09251C]">Hisaab Bol</span>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="px-4 py-2 rounded-full bg-[#EEEBDD] hover:bg-[#E2DEC9] border border-[#E2DEC9] text-xs font-mono font-semibold text-[#09251C] flex items-center space-x-1.5 transition-colors touch-target"
        >
          <span>Skip Intro</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Center Stage */}
      <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col items-center justify-center text-center px-2">
        <AnimatePresence mode="wait">
          {phase === 1 && (
            <motion.p
              key="p1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="font-serif text-2xl sm:text-4xl text-[#13251D] leading-snug"
            >
              In India, lakhs of jobs begin with a conversation.
            </motion.p>
          )}

          {phase >= 2 && phase <= 4 && (
            <motion.div
              key="p234"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4 sm:space-y-5 w-full max-w-md"
            >
              {phase >= 2 && (
                <motion.div
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-left"
                >
                  <span className="inline-block px-5 py-3 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] font-serif text-2xl sm:text-3xl text-[#09251C]">
                    “Haan, kar denge.”
                  </span>
                </motion.div>
              )}
              {phase >= 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-right"
                >
                  <span className="inline-block px-5 py-3 rounded-2xl bg-[#09251C] text-[#F7F5EB] font-serif text-2xl sm:text-3xl">
                    “Kitna?”
                  </span>
                </motion.div>
              )}
              {phase >= 4 && (
                <motion.div
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-left"
                >
                  <span className="inline-block px-5 py-3 rounded-2xl bg-[#F15A24] text-white font-serif text-2xl sm:text-3xl font-bold">
                    “₹2,500.”
                  </span>
                </motion.div>
              )}
            </motion.div>
          )}

          {(phase === 5 || phase === 6) && (
            <motion.div
              key="p56"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full max-w-lg space-y-3"
            >
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#77766E] block mb-2">
                {phase === 5 ? 'Spoken fragments' : 'Organized into one shared record'}
              </span>
              <div
                className={`grid gap-2.5 transition-all duration-500 ${
                  phase === 5 ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
                }`}
              >
                {[
                  { k: 'Scope', v: '5 fans' },
                  { k: 'Labour', v: '₹2,500' },
                  { k: 'Materials', v: 'Customer ka' },
                  { k: 'Deadline', v: 'Friday' },
                ].map((item, idx) => (
                  <motion.div
                    key={item.k}
                    layout
                    initial={{ opacity: 0, y: phase === 5 ? (idx % 2 === 0 ? -10 : 12) : 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.06 }}
                    className={`p-3.5 rounded-2xl border text-left ${
                      phase === 6
                        ? 'bg-[#09251C] text-[#F7F5EB] border-[#102F25]'
                        : 'bg-[#EEEBDD] text-[#09251C] border-[#E2DEC9]'
                    }`}
                  >
                    <span className="text-[10px] font-mono uppercase opacity-65 block">
                      {item.k}
                    </span>
                    <span className="font-serif text-lg font-bold">{item.v}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {phase === 7 && (
            <motion.div
              key="p7"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="space-y-4"
            >
              <h2 className="font-serif text-[clamp(2.75rem,9vw,5.25rem)] font-bold tracking-tight text-[#09251C] leading-[0.95]">
                Keh diya tha. <br />
                <span className="italic font-normal text-[#F15A24]">Ab yaad bhi rahe.</span>
              </h2>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Progress & Enter Button */}
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between">
        <div className="flex items-center space-x-1.5">
          {[1, 2, 3, 4, 5, 6, 7].map((step) => (
            <div
              key={step}
              className={`h-1 rounded-full transition-all duration-300 ${
                step <= phase ? 'w-6 bg-[#F15A24]' : 'w-2 bg-[#09251C]/15'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="text-xs font-mono font-semibold text-[#77766E] hover:text-[#09251C] flex items-center space-x-1 py-2"
        >
          <span>Continue to site</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
};

