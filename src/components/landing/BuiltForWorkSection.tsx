// Section 8: Built for Real Work - Indian Trade Focus
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Wrench, Paintbrush, Hammer, CheckCircle2, Sparkles } from 'lucide-react';

export const BuiltForWorkSection: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 bg-[#F5F1E6] border-y border-[#E8E2D5] relative overflow-hidden text-left">
      <div className="max-w-6xl mx-auto">
        <div className="text-left max-w-2xl space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-[#10271F]">
            <Zap className="w-3.5 h-3.5 text-[#E85B27]" />
            <span>Built for the Skilled Trades of Bharat</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#10271F] leading-[1.05]">
            Built for people <br />
            <span className="italic font-normal text-[#E85B27]">who do the work.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#17221D]/80 leading-relaxed">
            Hisaab Bol starts with independent residential electricians in Delhi-NCR, where negotiations
            are fast, hands are busy, and agreements must never be lost.
          </p>
        </div>

        {/* Asymmetric Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Primary Focus Card: Electricians (Spans 7 cols) */}
          <div className="md:col-span-7 p-8 sm:p-10 rounded-3xl bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30] shadow-hisaab-lg flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#E85B27]/15 rounded-full filter blur-2xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#1E3B30] mb-6">
                <span className="text-xs font-mono text-[#F6A84B] uppercase tracking-widest font-bold">
                  Core Launch Focus • Active in Delhi-NCR
                </span>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#E85B27] text-white font-bold">
                  Live & Optimized
                </span>
              </div>

              <div className="w-12 h-12 rounded-2xl bg-[#E85B27] text-white flex items-center justify-center mb-4">
                <Zap className="w-6 h-6" />
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#F8F5EC] mb-3">
                Independent Residential Electricians
              </h3>

              <p className="text-sm font-sans text-[#CADBD0] leading-relaxed mb-6">
                Tuned specifically for ceiling fan installations, modular switchboard repairs, concealed
                wiring, MCB tripping issues, and chandelier fittings across Delhi, Noida, and Gurgaon.
              </p>

              <div className="space-y-2 text-xs font-mono text-[#F6A84B]">
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Preserves Hindi terms like “dhai hazaar”, “alag se”, “itwar tak”</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Separates material bills from labour balances automatically</span>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#1E3B30] mt-8 flex items-center justify-between text-xs font-mono text-stone-400">
              <span>Delhi-NCR Trade Hub</span>
              <span className="text-white font-bold">Primary User Group</span>
            </div>
          </div>

          {/* Secondary Expansion Preview Cards (Spans 5 cols) */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-4">
            {/* Future Trade: Plumbers */}
            <div className="p-6 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm text-left">
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#EFEAE2] text-[#10271F] flex items-center justify-center">
                  <Wrench className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">
                  Upcoming Expansion
                </span>
              </div>
              <h4 className="font-serif text-xl font-bold text-[#10271F] mb-1">
                Plumbing & Sanitary Contractors
              </h4>
              <p className="text-xs font-sans text-stone-600">
                Pipe fitting, tap replacements, geyser installation, and bathroom renovation agreements.
              </p>
            </div>

            {/* Future Trade: Painters & Woodworkers */}
            <div className="p-6 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm text-left">
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#EFEAE2] text-[#10271F] flex items-center justify-center">
                  <Paintbrush className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono font-bold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">
                  Upcoming Expansion
                </span>
              </div>
              <h4 className="font-serif text-xl font-bold text-[#10271F] mb-1">
                Painters & Finish Specialists
              </h4>
              <p className="text-xs font-sans text-stone-600">
                Per-sqft putty, primer, emulsion coats, and texture wall agreements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

