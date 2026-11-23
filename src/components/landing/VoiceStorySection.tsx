// Section 2: Scroll-Driven Voice Story for Hisaab Bol
// "Ek baat kahi. Ek record ban gaya."
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  FileText,
  Calendar,
  Layers,
} from 'lucide-react';

export const VoiceStorySection: React.FC = () => {
  const [activeStage, setActiveStage] = useState<1 | 2 | 3>(2);

  return (
    <section id="story" className="py-24 sm:py-32 px-4 sm:px-6 bg-[#F5F1E6] border-y border-[#E8E2D5] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-[#F6A84B]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-[#10271F]">
            <Sparkles className="w-3.5 h-3.5 text-[#E85B27]" />
            <span>Spoken Conversation to Immutable Deed</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#10271F] leading-[1.05]">
            Kaam bolkar hota hai. <br />
            <span className="italic font-normal text-[#E85B27]">Kagaz par nahi.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#17221D]/80 leading-relaxed">
            Spoken discussions on site turn into clear commitments. As words are exchanged, Hisaab Bol structures them into a mutual record.
          </p>
        </div>

        {/* 3-Step Interactive Stage Controller */}
        <div className="flex items-center justify-center space-x-1.5 sm:space-x-2 mb-8 sm:mb-12 overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => setActiveStage(1)}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-mono font-bold transition-all border shrink-0 touch-target ${
              activeStage === 1
                ? 'bg-[#10271F] text-[#F8F5EC] border-[#10271F] shadow-hisaab-sm'
                : 'bg-[#FDFBF7] text-[#88857D] border-[#E8E2D5] hover:text-[#17221D]'
            }`}
          >
            <span className="hidden sm:inline">Stage 1: </span>Speech
          </button>
          <span className="text-stone-300">→</span>
          <button
            onClick={() => setActiveStage(2)}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-mono font-bold transition-all border shrink-0 touch-target ${
              activeStage === 2
                ? 'bg-[#10271F] text-[#F8F5EC] border-[#10271F] shadow-hisaab-sm'
                : 'bg-[#FDFBF7] text-[#88857D] border-[#E8E2D5] hover:text-[#17221D]'
            }`}
          >
            <span className="hidden sm:inline">Stage 2: </span>Understanding
          </button>
          <span className="text-stone-300">→</span>
          <button
            onClick={() => setActiveStage(3)}
            className={`px-3.5 sm:px-4 py-2 rounded-full text-xs font-mono font-bold transition-all border shrink-0 touch-target ${
              activeStage === 3
                ? 'bg-[#10271F] text-[#F8F5EC] border-[#10271F] shadow-hisaab-sm'
                : 'bg-[#FDFBF7] text-[#88857D] border-[#E8E2D5] hover:text-[#17221D]'
            }`}
          >
            <span className="hidden sm:inline">Stage 3: </span>Agreement
          </button>
        </div>

        {/* Animated Dynamic Transformation Canvas */}
        <div className="relative min-h-[340px] sm:min-h-[420px] rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-lg p-4 sm:p-12 flex items-center justify-center overflow-hidden">
          {/* Subtle noise */}
          <div className="absolute inset-0 bg-paper-dots opacity-60 pointer-events-none" />

          {/* STAGE 1: RAW FLOATING SPEECH BUBBLES */}
          {activeStage === 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="relative w-full max-w-xl h-72 flex items-center justify-center"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute top-2 left-2 sm:left-12 p-2.5 sm:p-3.5 rounded-2xl bg-[#10271F] text-[#F8F5EC] font-serif text-sm sm:text-lg font-bold shadow-hisaab-md"
              >
                “3 fans lagane hain.”
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                className="absolute top-16 right-2 sm:right-16 p-2.5 sm:p-3.5 rounded-2xl bg-[#E85B27] text-white font-serif text-sm sm:text-lg font-bold shadow-hisaab-md"
              >
                “Labour ₹2,500.”
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, delay: 1 }}
                className="absolute bottom-16 left-3 sm:left-20 p-2.5 sm:p-3.5 rounded-2xl bg-[#FDFBF7] border-2 border-[#10271F] text-[#10271F] font-serif text-sm sm:text-lg font-bold shadow-hisaab-md"
              >
                “Material mera.”
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 6, repeat: Infinity, delay: 1.5 }}
                className="absolute bottom-4 right-3 sm:right-24 p-2.5 sm:p-3.5 rounded-2xl bg-[#F6A84B] text-[#10271F] font-serif text-sm sm:text-lg font-bold shadow-hisaab-md"
              >
                “Friday tak.”
              </motion.div>

              <div className="text-center z-10">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#10271F]/5 border border-[#10271F]/10 flex items-center justify-center mx-auto mb-2">
                  <Mic className="w-6 h-6 sm:w-8 sm:h-8 text-[#E85B27]" />
                </div>
                <span className="text-[11px] sm:text-xs font-mono text-[#88857D]">
                  Fragmented Spoken Words Floating
                </span>
              </div>
            </motion.div>
          )}

          {/* STAGE 2: CONVERGING & UNDERSTANDING */}
          {activeStage === 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-lg w-full text-center space-y-4"
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#E85B27]/10 text-[#E85B27] text-xs font-mono font-bold">
                <span className="w-2 h-2 rounded-full bg-[#E85B27] animate-ping" />
                <span>Conversational Parsing in Progress</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-[#17221D] text-left leading-relaxed">
                <span className="text-[#88857D] block mb-1 uppercase font-bold text-[10px]">
                  Transcript Stream:
                </span>
                "Sharma ji ke ghar 3 fans lagane hain. Labour dhai hazaar. Material customer ka. Friday
                tak. Paanch sau advance mila."
              </div>

              {/* Progressing field tokens */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                <div className="p-2.5 rounded-xl bg-[#10271F] text-[#F8F5EC] font-bold">
                  Customer: Sharma ji
                </div>
                <div className="p-2.5 rounded-xl bg-[#E85B27] text-white font-bold">
                  Work: 3 Fans
                </div>
                <div className="p-2.5 rounded-xl bg-[#F6A84B] text-[#10271F] font-bold">
                  Labour: ₹2,500
                </div>
                <div className="p-2.5 rounded-xl bg-[#EFEAE2] text-[#17221D] font-bold border border-[#E8E2D5]">
                  Date: Friday
                </div>
              </div>
            </motion.div>
          )}

          {/* STAGE 3: RESOLVED MUTUAL AGREEMENT */}
          {activeStage === 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-md w-full p-6 sm:p-8 rounded-3xl bg-[#FDFBF7] border-2 border-[#10271F] shadow-hisaab-xl text-left"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D5] mb-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span className="font-serif text-lg font-bold text-[#10271F]">
                    Work Agreement Deed
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-[#E85B27] bg-[#E85B27]/10 px-2.5 py-0.5 rounded-full">
                  Mutually Confirmed
                </span>
              </div>

              <h4 className="font-serif text-2xl font-bold text-[#10271F] mb-1">
                Sharma ji • 3 Fans Installation
              </h4>
              <p className="text-xs font-mono text-[#88857D] mb-4">
                Delhi-NCR • Electrician: Rajesh Kumar
              </p>

              <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-[#EFEAE2] text-xs font-mono mb-4">
                <div>
                  <span className="text-[10px] text-[#88857D] block uppercase">Labour</span>
                  <span className="font-bold text-[#10271F]">₹2,500</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#88857D] block uppercase">Advance</span>
                  <span className="font-bold text-emerald-700">₹500</span>
                </div>
                <div>
                  <span className="text-[10px] text-[#E85B27] block uppercase font-bold">Balance</span>
                  <span className="font-bold text-[#E85B27]">₹2,000</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#88857D] pt-2 border-t border-[#E8E2D5]">
                <span>Deadline: Friday, 27 Nov</span>
                <span className="text-emerald-700 font-bold">Both Confirmed ✓</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Caption below */}
        <div className="mt-8 text-center text-xs font-mono text-[#88857D]">
          <span>SPEECH</span> <span className="text-[#E85B27]">──►</span> <span>UNDERSTANDING</span>{' '}
          <span className="text-[#E85B27]">──►</span> <span>AGREEMENT</span>
        </div>
      </div>
    </section>
  );
};

