// Section 4: The Problem - Dramatic Dark Editorial Experience
// Background: #071E17 (Near-black deep forest green)
import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, AlertTriangle, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

const CONFUSION_FRAGMENTS = [
  { text: '“₹2,000 tha ya ₹2,500?”', x: 'left-4 sm:left-16', y: 'top-8', rot: -4 },
  { text: '“Material included tha?”', x: 'right-6 sm:right-24', y: 'top-16', rot: 3 },
  { text: '“Extra kaam kisne bola tha?”', x: 'left-8 sm:left-28', y: 'bottom-20', rot: 2 },
  { text: '“Payment kitna cash mila tha?”', x: 'right-4 sm:right-20', y: 'bottom-8', rot: -3 },
];

export const ProblemSection: React.FC = () => {
  return (
    <section className="py-28 sm:py-36 px-4 sm:px-6 bg-[#071E17] text-[#F8F5EC] relative overflow-hidden text-left">
      {/* Dark texture background */}
      <div className="absolute inset-0 bg-dark-dots opacity-40 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E85B27]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Expressive Problem Statement */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#10271F] border border-[#1E3B30] text-xs font-mono text-[#F6A84B]">
              <AlertTriangle className="w-3.5 h-3.5 text-[#E85B27]" />
              <span>The Reality of Verbal Trade in Bharat</span>
            </div>

            <h2 className="font-serif text-5xl sm:text-7xl font-bold tracking-tight text-[#F8F5EC] leading-[0.95]">
              Kaam yaad rehta hai. <br />
              <span className="italic font-normal text-[#E85B27]">Agreement nahi.</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#CADBD0] leading-relaxed max-w-lg">
              Electricians in Delhi-NCR negotiate on the fly. After installing 8 lights and 3 fans,
              customer memories blur: Was material included? Was the labour ₹2,500 or ₹2,000? Did
              the customer authorize the extra sockets?
            </p>

            <div className="p-4 rounded-2xl bg-[#10271F] border border-[#1E3B30] text-xs font-mono text-[#F6A84B] flex items-center space-x-3">
              <span className="text-xl">⚠️</span>
              <p>
                Informal promises lead to payment disputes, unbilled extra work, and damaged trust.
              </p>
            </div>
          </div>

          {/* Right Column: Floating Confusion Fragments Transitioning to Clarity */}
          <div className="lg:col-span-6 relative h-[360px] sm:h-[420px] rounded-3xl bg-[#10271F]/80 border border-[#1E3B30] p-6 sm:p-10 flex flex-col justify-between overflow-hidden shadow-hisaab-xl">
            {/* Ambient inner glow */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#071E17]/60 pointer-events-none" />

            {/* Overlapping Confusion Fragments */}
            <div className="relative h-56">
              {CONFUSION_FRAGMENTS.map((frag, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    y: [0, -8, 0],
                    rotate: [frag.rot, frag.rot + 1, frag.rot],
                  }}
                  transition={{
                    duration: 4 + idx,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.4,
                  }}
                  className={`absolute ${frag.x} ${frag.y} px-4 py-2.5 rounded-2xl bg-[#071E17] border border-[#E85B27]/40 text-xs sm:text-sm font-serif text-[#F8F5EC] shadow-hisaab-md z-10 flex items-center space-x-2`}
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#E85B27]" />
                  <span>{frag.text}</span>
                </motion.div>
              ))}
            </div>

            {/* Resolution Banner */}
            <div className="relative z-20 p-4 rounded-2xl bg-[#04120E] border border-emerald-500/40 text-xs font-mono flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <div>
                  <span className="font-bold text-[#F8F5EC] block">Hisaab Bol Solution:</span>
                  <span className="text-stone-400 text-[11px]">
                    Spoken, structured, and mutually confirmed on day one.
                  </span>
                </div>
              </div>
              <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                Zero Dispute
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

