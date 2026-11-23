// Section 5: How It Works - 4 Connected Steps Story
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mic,
  FileCheck,
  Share2,
  History,
  CheckCircle2,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

const STEPS = [
  {
    num: '01',
    title: 'SPEAK',
    tagline: '“Jo tay hua, bol dijiye.”',
    desc: 'Electrician records agreement naturally in Hindi, Hinglish, or Indian English while working with their hands. No complex typing or menus required.',
    icon: Mic,
    highlight: 'Hindi / Hinglish / English Voice',
  },
  {
    num: '02',
    title: 'REVIEW',
    tagline: '“AI samjhe. Aap confirm karein.”',
    desc: 'Speech is converted into structured terms: scope, labour charges, material arrangement, advance received, and completion deadline.',
    icon: FileCheck,
    highlight: 'Asia/Kolkata Calendar Dates',
  },
  {
    num: '03',
    title: 'SHARE',
    tagline: '“Dono taraf ek hi baat.”',
    desc: 'Customer receives a simple WhatsApp/browser link with zero app installation. They review terms and tap to confirm.',
    icon: Share2,
    highlight: 'Zero App Installation Needed',
  },
  {
    num: '04',
    title: 'REMEMBER',
    tagline: '“Badlav bhi record rahe.”',
    desc: 'When extra sockets or payments are added, they are logged as amendments and require renewed confirmation without overwriting original deeds.',
    icon: History,
    highlight: 'Immutable Multi-Stage History',
  },
];

export const HowItWorksSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="how-it-works" className="py-24 sm:py-32 px-4 sm:px-6 bg-[#F8F5EC] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-left max-w-2xl space-y-3 mb-16">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-[#10271F]">
            <Sparkles className="w-3.5 h-3.5 text-[#E85B27]" />
            <span>The Four-Step Workflow</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#10271F] leading-[1.05]">
            How Hisaab Bol works. <br />
            <span className="italic font-normal text-[#E85B27]">From speech to shared truth.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#17221D]/80 leading-relaxed">
            A frictionless journey designed for real construction sites, noisy workshops, and busy residential customers.
          </p>
        </div>

        {/* Connected Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            const isSelected = activeStep === idx;

            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                onClick={() => setActiveStep(idx)}
                className={`p-6 sm:p-7 rounded-3xl border transition-all text-left flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-[#10271F] text-[#F8F5EC] border-[#10271F] shadow-hisaab-lg'
                    : 'bg-[#FDFBF7] text-[#17221D] border-[#E8E2D5] hover:border-[#10271F]/30 shadow-hisaab-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-current/10 mb-4">
                    <span className="font-mono text-sm font-bold opacity-60">STEP {s.num}</span>
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isSelected ? 'bg-[#E85B27] text-white' : 'bg-[#EFEAE2] text-[#10271F]'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <span className="text-[10px] font-mono uppercase tracking-widest font-bold opacity-60 block mb-1">
                    {s.title}
                  </span>
                  <h3
                    className={`font-serif text-xl sm:text-2xl font-bold mb-3 ${
                      isSelected ? 'text-[#F6A84B]' : 'text-[#10271F]'
                    }`}
                  >
                    {s.tagline}
                  </h3>

                  <p
                    className={`text-xs font-sans leading-relaxed ${
                      isSelected ? 'text-[#CADBD0]' : 'text-[#17221D]/80'
                    }`}
                  >
                    {s.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-current/10 mt-6 flex items-center justify-between text-[11px] font-mono">
                  <span className={isSelected ? 'text-[#F6A84B]' : 'text-[#E85B27]'}>
                    {s.highlight}
                  </span>
                  <span className="opacity-40">0{idx + 1}/04</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

