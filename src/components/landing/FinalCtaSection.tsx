// Section 10: Final CTA - Deep Green Dramatic Ending
// Background: #071E17
import React from 'react';
import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { ArrowRight, Mic, Sparkles } from 'lucide-react';

export const FinalCtaSection: React.FC = () => {
  const { enterWorkspace, startGuidedDemo } = useApp();

  return (
    <section className="py-28 sm:py-36 px-4 sm:px-6 bg-[#071E17] text-[#F8F5EC] relative overflow-hidden text-center">
      {/* Background ambient radial glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-[#E85B27]/20 via-[#F6A84B]/15 to-transparent rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-dark-dots opacity-40 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-6">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#10271F] border border-[#1E3B30] text-xs font-mono text-[#F6A84B]">
          <Sparkles className="w-3.5 h-3.5 text-[#E85B27]" />
          <span>If it was agreed, it should be remembered</span>
        </div>

        <h2 className="font-serif text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#F8F5EC] leading-[0.95]">
          Jo kaha gaya. <br />
          <span className="italic font-normal text-[#E85B27]">Woh kho na jaaye.</span>
        </h2>

        <p className="font-sans text-base sm:text-lg text-[#CADBD0] max-w-xl mx-auto leading-relaxed">
          Start with one agreement today. Protect your labour, prevent payment friction, and give your
          customers total clarity.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => enterWorkspace('voice_capture')}
            className="group px-8 py-4 rounded-full bg-[#E85B27] hover:bg-[#c5491c] text-white font-sans font-bold text-base flex items-center space-x-3 shadow-hisaab-xl hover:shadow-glow-orange transition-all transform active:scale-98"
          >
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mic className="w-4 h-4 text-white" />
            </div>
            <span>Create your first agreement</span>
            <ArrowRight className="w-4 h-4 text-[#F8F5EC] group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={startGuidedDemo}
            className="px-7 py-4 rounded-full bg-[#10271F] hover:bg-[#1E3B30] text-[#F8F5EC] border border-[#1E3B30] font-mono text-sm font-bold flex items-center space-x-2 transition-all"
          >
            <Sparkles className="w-4 h-4 text-[#F6A84B]" />
            <span>Explore the demo</span>
          </button>
        </div>
      </div>
    </section>
  );
};

