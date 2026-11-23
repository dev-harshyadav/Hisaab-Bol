// Section 7: Voice Query Demonstration (Retrieval Experience)
// "Ab conversation dobara nahi. Bas poochhiye."
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle,
  Mic,
  Volume2,
  VolumeX,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { speechService } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';

interface QueryItem {
  id: string;
  question: string;
  spoken: string;
  breakdown: {
    work: string;
    labour: string;
    extra: string;
    total: string;
    received: string;
    balance: string;
  };
}

const PRESET_QUERIES: QueryItem[] = [
  {
    id: 'balance',
    question: '“Kitna baaki hai?”',
    spoken: 'Sharma ji ke kaam ke ₹1,400 baaki hain.',
    breakdown: {
      work: '3 Fans + 1 Extra Fan Approved',
      labour: '₹2,500 (Base)',
      extra: '+₹400 (Extra Work Approved)',
      total: '₹2,900',
      received: '₹1,500 (Advance ₹500 + Cash ₹1,000)',
      balance: '₹1,400',
    },
  },
  {
    id: 'agreement',
    question: '“Kya tay hua tha?”',
    spoken: '3 fans installation tay hua tha. Baad mein ek fan customer ne approve kiya. Total ₹2,900 labour bana.',
    breakdown: {
      work: '3 Fans Installation + 1 Extra Fan',
      labour: '₹2,500',
      extra: '1 Extra Fan Approved (+₹400)',
      total: '₹2,900',
      received: '₹1,500 received',
      balance: '₹1,400 remaining',
    },
  },
  {
    id: 'extra',
    question: '“Extra kaam kya hua?”',
    spoken: 'Customer ne ₹400 ka ek additional fan approve kiya tha.',
    breakdown: {
      work: '1 Extra Fan Installation',
      labour: '₹400 additional',
      extra: 'Approved on 23 Nov, 12:45 PM',
      total: 'Added to agreement v2.0',
      received: '—',
      balance: 'Included in balance',
    },
  },
  {
    id: 'payment',
    question: '“Payment kitna hua?”',
    spoken: 'Kul ₹1,500 payment mila hai: ₹500 advance aur ₹1,000 second payment.',
    breakdown: {
      work: 'Advance (₹500) + Second Payment (₹1,000)',
      labour: 'Total Cleared: ₹1,500',
      extra: '2 Receipts logged',
      total: '₹1,500',
      received: 'Both acknowledged',
      balance: '₹1,400 balance remains',
    },
  },
];

export const VoiceQuerySection: React.FC = () => {
  const [activeQuery, setActiveQuery] = useState<QueryItem>(PRESET_QUERIES[0]);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSelectQuery = (q: QueryItem) => {
    setActiveQuery(q);
    sounds.playUpdate();
    speechService.speak(q.spoken, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      speechService.cancelSpeech();
      setIsSpeaking(false);
    } else {
      speechService.speak(activeQuery.spoken, {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    }
  };

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 bg-[#F8F5EC] relative overflow-hidden text-left">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-left max-w-2xl space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-[#10271F]">
            <HelpCircle className="w-3.5 h-3.5 text-[#E85B27]" />
            <span>Voice Memory & Retrieval</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#10271F] leading-[1.05]">
            Ab conversation dobara nahi. <br />
            <span className="italic font-normal text-[#E85B27]">Bas poochhiye.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#17221D]/80 leading-relaxed">
            Never scroll through hundreds of messy chat messages or check scratched paper notebooks.
            Ask naturally in Hindi or Hinglish, and Hisaab Bol retrieves verified agreement facts.
          </p>
        </div>

        {/* Interactive Query Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT: CLICKABLE SPOKEN QUESTIONS */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#88857D] block mb-2 font-bold">
              Tap Any Spoken Question:
            </span>
            {PRESET_QUERIES.map(q => {
              const isSelected = activeQuery.id === q.id;
              return (
                <button
                  key={q.id}
                  onClick={() => handleSelectQuery(q)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-[#10271F] text-[#F8F5EC] border-[#10271F] shadow-hisaab-md'
                      : 'bg-[#FDFBF7] text-[#17221D] border-[#E8E2D5] hover:border-[#E85B27]/40 shadow-hisaab-sm'
                  }`}
                >
                  <span className="font-serif text-lg font-bold">{q.question}</span>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isSelected ? 'bg-[#E85B27] text-white' : 'bg-[#EFEAE2] text-[#88857D]'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: ANIMATED SPOKEN ANSWER CARD */}
          <div className="lg:col-span-7 p-6 sm:p-10 rounded-3xl bg-[#FDFBF7] border-2 border-[#10271F] shadow-hisaab-xl relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E2D5] mb-6">
              <span className="text-xs font-mono font-bold text-[#E85B27] uppercase tracking-wider">
                System Spoken Retrieval Answer
              </span>
              <button
                onClick={handleToggleSpeak}
                className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#EFEAE2] hover:bg-stone-200 text-[#10271F] flex items-center space-x-1.5 transition-colors"
              >
                {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-red-600" /> : <Volume2 className="w-3.5 h-3.5 text-[#E85B27]" />}
                <span>{isSpeaking ? 'Stop Voice' : 'Hear Answer'}</span>
              </button>
            </div>

            {/* Spoken Quote Headline */}
            <div className="p-4 rounded-2xl bg-[#EFEAE2] border border-[#E8E2D5] mb-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#E85B27] font-bold block mb-1">
                Voice Playback (TTS in Hinglish):
              </span>
              <p className="font-serif text-2xl font-bold text-[#10271F] leading-snug">
                “{activeQuery.spoken}”
              </p>
            </div>

            {/* Itemized Verified Facts */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-[#F8F5EC] border border-[#E8E2D5]">
                <span className="text-[10px] text-[#88857D] block uppercase">Scope</span>
                <span className="font-bold text-[#10271F]">{activeQuery.breakdown.work}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F5EC] border border-[#E8E2D5]">
                <span className="text-[10px] text-[#88857D] block uppercase">Base Labour</span>
                <span className="font-bold text-[#10271F]">{activeQuery.breakdown.labour}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F5EC] border border-[#E8E2D5]">
                <span className="text-[10px] text-[#88857D] block uppercase">Total Confirmed</span>
                <span className="font-bold text-[#10271F]">{activeQuery.breakdown.total}</span>
              </div>
              <div className="p-3 rounded-xl bg-[#E85B27]/10 border border-[#E85B27]/20">
                <span className="text-[10px] text-[#E85B27] block uppercase font-bold">Remaining Balance</span>
                <span className="font-bold text-[#E85B27] text-sm">{activeQuery.breakdown.balance}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E8E2D5] mt-6 flex items-center justify-between text-[11px] font-mono text-[#88857D]">
              <span>Verified from Immutable Ledger</span>
              <span className="text-emerald-700 font-bold">Mutual Truth</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

