// Section 1: Cinematic Hero for Hisaab Bol
import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  Square,
  Sparkles,
  ArrowRight,
  ArrowDown,
  CheckCircle2,
  Calendar,
  IndianRupee,
  ShieldCheck,
  Radio,
} from 'lucide-react';
import { speechService } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';

const FLOATING_FRAGMENTS = [
  { text: '“3 fans lagane hain…”', x: '-left-4 sm:-left-12', y: 'top-6', delay: 0 },
  { text: '“₹2,500 labour…”', x: '-right-4 sm:-right-8', y: 'top-16', delay: 1 },
  { text: '“Material customer ka…”', x: '-left-2 sm:-left-8', y: 'bottom-20', delay: 2 },
  { text: '“Friday tak kaam…”', x: '-right-2 sm:-right-12', y: 'bottom-8', delay: 3 },
];

export const HeroSection: React.FC = () => {
  const { enterWorkspace } = useApp();
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [demoState, setDemoState] = useState<'idle' | 'listening' | 'resolved'>('idle');

  const handleHeroMicClick = () => {
    if (demoState === 'listening') {
      sounds.playMicStop();
      speechService.stopListening();
      setIsRecording(false);
      setDemoState('resolved');
      sounds.playSuccess();
    } else if (demoState === 'resolved') {
      // Enter workspace with extracted terms
      enterWorkspace('agreement_review');
    } else {
      sounds.playMicStart();
      setIsRecording(true);
      setDemoState('listening');
      setTranscript('');

      // Simulated voice streaming for seamless demonstration
      const sampleText =
        'Sharma ji ke ghar 3 fans lagane hain. Labour ₹2,500. Material customer ka. Friday tak kaam complete.';
      let charIdx = 0;
      const interval = setInterval(() => {
        charIdx += 4;
        setTranscript(sampleText.slice(0, charIdx));
        if (charIdx >= sampleText.length) {
          clearInterval(interval);
          setTimeout(() => {
            setIsRecording(false);
            setDemoState('resolved');
            sounds.playSuccess();
          }, 600);
        }
      }, 50);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-24 pb-16 px-4 sm:px-6 bg-paper-dots overflow-hidden">
      {/* Background ambient lighting orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-[#E85B27]/10 via-[#F6A84B]/15 to-transparent rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10 my-auto">
        {/* Left Column: Typographic Narrative */}
        <div className="lg:col-span-7 text-left space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-[#10271F] shadow-hisaab-sm">
            <span className="w-2 h-2 rounded-full bg-[#E85B27] animate-pulse" />
            <span className="font-semibold">Voice-First Shared Work Agreements</span>
          </div>

          {/* Expressive Editorial Headline */}
          <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#10271F] leading-[0.93]">
            Keh diya tha. <br />
            <span className="italic font-normal text-[#E85B27]">Ab yaad bhi rahe.</span>
          </h1>

          {/* Supporting Copy */}
          <p className="font-sans text-base sm:text-lg text-[#17221D]/80 max-w-xl leading-relaxed">
            Electricians work with their hands, not paperwork. Hisaab Bol turns spoken agreements
            into clear, shared records that both the worker and customer can remember.
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              onClick={() => enterWorkspace('voice_capture')}
              className="group px-7 py-4 rounded-full bg-[#10271F] hover:bg-[#1E3B30] text-[#F8F5EC] font-sans font-bold text-sm sm:text-base flex items-center justify-center space-x-3 shadow-hisaab-md hover:shadow-glow-green transition-all transform active:scale-98"
            >
              <div className="w-7 h-7 rounded-full bg-[#E85B27] text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mic className="w-4 h-4" />
              </div>
              <span>Bolkar agreement banayein</span>
              <ArrowRight className="w-4 h-4 text-[#F6A84B] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => scrollToSection('story')}
              className="px-6 py-4 rounded-full bg-[#FDFBF7] hover:bg-[#EFEAE2] text-[#17221D] border border-[#E8E2D5] font-sans font-semibold text-sm sm:text-base flex items-center justify-center space-x-2 transition-all"
            >
              <span>See how it works</span>
              <ArrowDown className="w-4 h-4 text-[#88857D]" />
            </button>
          </div>

          {/* Context note */}
          <div className="flex items-center space-x-2 text-xs font-mono text-[#88857D] pt-1">
            <Sparkles className="w-3.5 h-3.5 text-[#F6A84B]" />
            <span>Understands natural Hindi, Hinglish, and Indian English</span>
          </div>
        </div>

        {/* Right Column: Oversized Floating Living Microphone Visual */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
          <div className="relative w-full max-w-md h-[420px] sm:h-[460px] flex items-center justify-center">
            {/* Orbital Rings with rotation */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              className="absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full border border-[#E85B27]/20 pointer-events-none"
            >
              <div className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-[#E85B27] shadow-glow-orange" />
            </motion.div>

            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              className="absolute w-88 h-88 sm:w-104 sm:h-104 rounded-full border border-[#10271F]/10 pointer-events-none"
            >
              <div className="absolute -bottom-1.5 right-1/3 w-2.5 h-2.5 rounded-full bg-[#F6A84B]" />
            </motion.div>

            {/* Floating Speech Fragments converging toward center */}
            {FLOATING_FRAGMENTS.map((frag, idx) => (
              <motion.div
                key={idx}
                animate={{
                  y: [0, -8, 0],
                  scale: demoState === 'listening' ? [1, 0.95, 1] : 1,
                }}
                transition={{
                  duration: 4 + idx,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: frag.delay,
                }}
                className={`absolute ${frag.x} ${frag.y} z-20 px-3.5 py-1.5 rounded-full bg-[#FDFBF7]/90 backdrop-blur-md border border-[#E8E2D5] shadow-hisaab-sm text-xs font-serif font-bold text-[#10271F] pointer-events-none hidden sm:block`}
              >
                {frag.text}
              </motion.div>
            ))}

            {/* Central Living Microphone Component */}
            <div className="relative z-10 flex flex-col items-center">
              {/* Outer Glow */}
              <motion.div
                animate={{
                  scale: isRecording ? [1, 1.25, 1.1] : [1, 1.05, 1],
                  opacity: isRecording ? [0.6, 0.9, 0.6] : [0.2, 0.35, 0.2],
                }}
                transition={{
                  duration: isRecording ? 1.5 : 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`absolute rounded-full pointer-events-none filter blur-3xl ${
                  isRecording
                    ? 'w-64 h-64 bg-[#E85B27]/40'
                    : 'w-56 h-56 bg-[#F6A84B]/20'
                }`}
              />

              {/* Central Mic Button */}
              <motion.button
                onClick={handleHeroMicClick}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center transition-all shadow-hisaab-xl cursor-pointer ${
                  isRecording
                    ? 'bg-gradient-to-br from-[#E85B27] via-[#C5491C] to-red-600 text-white ring-8 ring-[#E85B27]/30 shadow-glow-orange animate-pulse'
                    : 'bg-[#10271F] text-[#F8F5EC] border-2 border-[#1E3B30] hover:border-[#E85B27]/60 hover:shadow-glow-green'
                }`}
              >
                {isRecording ? (
                  <>
                    <Square className="w-8 h-8 fill-current text-white mb-1" />
                    <span className="text-[10px] font-mono uppercase tracking-widest font-semibold text-white">
                      Rokein
                    </span>
                  </>
                ) : (
                  <>
                    <Mic className="w-9 h-9 text-[#F6A84B] mb-1" />
                    <span className="text-[10px] font-mono uppercase tracking-widest font-bold text-[#F8F5EC]">
                      Boliye
                    </span>
                  </>
                )}
              </motion.button>

              {/* Status pill under mic */}
              <div className="mt-4">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#EFEAE2] border border-[#E8E2D5] text-[#17221D] shadow-hisaab-sm">
                  {isRecording ? (
                    <>
                      <span className="w-2 h-2 rounded-full bg-[#E85B27] animate-ping" />
                      <span className="font-bold text-[#E85B27]">Sun rahe hain...</span>
                    </>
                  ) : demoState === 'resolved' ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="font-bold text-emerald-800">Terms Resolved! View Deed →</span>
                    </>
                  ) : (
                    <>
                      <Radio className="w-3 h-3 text-[#E85B27]" />
                      <span>Tap mic to test live voice</span>
                    </>
                  )}
                </span>
              </div>
            </div>

            {/* Resolved Mini Deed Preview Card */}
            <AnimatePresence>
              {demoState === 'resolved' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  onClick={() => enterWorkspace('agreement_review')}
                  className="absolute -bottom-6 sm:-bottom-8 z-30 w-full max-w-xs p-4 rounded-2xl bg-[#FDFBF7] border border-[#E85B27]/40 shadow-hisaab-lg text-left cursor-pointer hover:border-[#E85B27] transition-all"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-[#E8E2D5] mb-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#E85B27] font-bold">
                      Extracted Deed
                    </span>
                    <span className="text-[10px] font-mono text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full font-semibold">
                      v1.0 Ready
                    </span>
                  </div>
                  <h4 className="font-serif text-base font-bold text-[#10271F]">Sharma ji • 3 Fans</h4>
                  <div className="flex items-center justify-between text-xs font-mono text-[#17221D] mt-1.5">
                    <span>Labour: ₹2,500</span>
                    <span className="font-bold text-[#E85B27]">Bal: ₹2,000</span>
                  </div>
                  <div className="mt-2 text-[11px] font-mono text-[#88857D] flex items-center justify-between pt-1.5 border-t border-[#E8E2D5]">
                    <span>Friday deadline</span>
                    <span className="text-[#10271F] font-bold">Open Deed →</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Transcript Preview Stream */}
          <AnimatePresence>
            {transcript && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="mt-3 max-w-sm px-4 py-2.5 rounded-2xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm text-xs font-sans text-[#17221D] italic text-center font-medium"
              >
                "{transcript}"
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
