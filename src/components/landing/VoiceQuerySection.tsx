// Section 7: Memory, Q&A & Natural Language Experience
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap, prefersReducedMotion } from '../../utils/gsapConfig';
import {
  HelpCircle,
  Mic,
  Volume2,
  VolumeX,
  MessageSquare,
} from 'lucide-react';
import { speechService } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';

interface QueryItem {
  id: string;
  question: string;
  answer: string;
  source: string;
  highlightLabel: string;
  highlightValue: string;
}

const PRESET_QUERIES: QueryItem[] = [
  {
    id: 'tay',
    question: '“Kya tay hua tha?”',
    answer:
      'Sharma ji ke ghar 5 fans aur 8 lights lagane ka agreement hua tha (₹2,500 labour), aur baad mein 4 extra sockets (+₹400) approve hue.',
    source: 'Agreement v2.0 · Mutually Confirmed',
    highlightLabel: 'Scope & Labour',
    highlightValue: '₹2,900 Total',
  },
  {
    id: 'baaki',
    question: '“Kitna baaki hai?”',
    answer:
      'Total ₹2,900 mein se ₹1,500 mil chuke hain (₹500 advance + ₹1,000 cash). Abhi ₹1,400 baaki hain.',
    source: 'Payment Ledger · 2 Records',
    highlightLabel: 'Remaining Balance',
    highlightValue: '₹1,400',
  },
  {
    id: 'material',
    question: '“Material kiska tha?”',
    answer:
      'Agreement ke hisaab se saara material customer (Sharma ji) ka hai — labour charges alag hain.',
    source: 'Original Deed v1.0 · Terms',
    highlightLabel: 'Materials',
    highlightValue: 'Customer Supplied',
  },
  {
    id: 'extra',
    question: '“Extra kaam approve hua?”',
    answer:
      'Haan. “4 extra sockets” (+₹400) electrician ne propose kiya tha aur customer ne link se approve kiya.',
    source: 'Amendment #1 · Approved',
    highlightLabel: 'Extra Work',
    highlightValue: '+₹400 Approved',
  },
];

const LANGUAGES = [
  {
    name: 'Hindi',
    sample: '“पाँच पंखे और आठ लाइट लगानी हैं, लेबर ढाई हजार।”',
  },
  {
    name: 'Hinglish',
    sample: '“Sharma ji ke ghar 5 fans lagane hain, material customer ka.”',
  },
  {
    name: 'Supported English',
    sample: '“Five fans and eight lights, labour 2500, Friday deadline.”',
  },
];

export const VoiceQuerySection: React.FC = () => {
  const [activeQuery, setActiveQuery] = useState<QueryItem>(PRESET_QUERIES[0]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeLangIdx, setActiveLangIdx] = useState(1);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveLangIdx((prev) => (prev + 1) % LANGUAGES.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.memory-reveal',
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

  const handleSelectQuery = (q: QueryItem) => {
    setActiveQuery(q);
    sounds.playUpdate();
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      speechService.cancelSpeech();
      setIsSpeaking(false);
    } else {
      speechService.speak(activeQuery.answer, {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#EEEBDD] border-y border-[#E2DEC9] relative overflow-hidden text-left"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="memory-reveal inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F7F5EB] border border-[#E2DEC9] text-[11px] font-mono uppercase tracking-wider text-[#09251C] font-semibold">
              <HelpCircle className="w-3.5 h-3.5 text-[#F15A24]" />
              <span>Memory & Retrieval</span>
            </div>
            <h2 className="memory-reveal font-serif text-[clamp(2.25rem,6.5vw,4.25rem)] font-bold tracking-tight text-[#09251C] leading-[1.0]">
              Structured memory, <br />
              <span className="italic font-normal text-[#F15A24]">not buried transcripts.</span>
            </h2>
            <p className="memory-reveal font-sans text-sm sm:text-base text-[#09251C]/75 leading-relaxed">
              Ask a quick question instead of scrolling through old chats. Hisaab Bol answers from
              confirmed agreement versions and payment records.
            </p>
          </div>

          {/* Rotating Language Experience Pill */}
          <div className="memory-reveal p-4 rounded-2xl bg-[#F7F5EB] border border-[#E2DEC9] max-w-sm w-full">
            <div className="flex flex-wrap items-center gap-1.5 mb-2">
              {LANGUAGES.map((lang, idx) => (
                <button
                  key={lang.name}
                  type="button"
                  onClick={() => setActiveLangIdx(idx)}
                  className={`px-3 py-2 min-h-[40px] rounded-full text-[11px] font-mono font-semibold transition-colors ${
                    activeLangIdx === idx
                      ? 'bg-[#09251C] text-[#F7F5EB]'
                      : 'bg-[#EEEBDD] text-[#77766E] hover:text-[#09251C]'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.p
                key={activeLangIdx}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="font-serif text-sm italic text-[#09251C]"
              >
                {LANGUAGES[activeLangIdx].sample}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        {/* Conversational Q&A Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Questions */}
          <div className="lg:col-span-5 space-y-2.5">
            {PRESET_QUERIES.map((q) => {
              const isSelected = activeQuery.id === q.id;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => handleSelectQuery(q)}
                  className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between touch-target ${
                    isSelected
                      ? 'bg-[#09251C] text-[#F7F5EB] border-[#09251C] shadow-hisaab-md'
                      : 'bg-[#F7F5EB] text-[#09251C] border-[#E2DEC9] hover:border-[#F15A24]/50'
                  }`}
                >
                  <span className="font-serif text-lg font-bold">{q.question}</span>
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      isSelected ? 'bg-[#F15A24] text-white' : 'bg-[#EEEBDD] text-[#77766E]'
                    }`}
                  >
                    <Mic className="w-4 h-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Contextual Conversational Answer */}
          <div
            className="lg:col-span-7 p-5 sm:p-8 rounded-3xl bg-[#F7F5EB] border-2 border-[#09251C] shadow-hisaab-xl space-y-5"
            aria-live="polite"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E2DEC9]">
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-[#F15A24] uppercase tracking-wider">
                <MessageSquare className="w-4 h-4" />
                <span>Structured Record Lookup</span>
              </div>
              <button
                type="button"
                onClick={handleToggleSpeak}
                className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-[#EEEBDD] hover:bg-[#E2DEC9] text-[#09251C] flex items-center space-x-1.5 transition-colors touch-target"
              >
                {isSpeaking ? (
                  <VolumeX className="w-3.5 h-3.5 text-[#F15A24]" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-[#F15A24]" />
                )}
                <span>{isSpeaking ? 'Stop' : 'Listen'}</span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeQuery.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div className="p-4 sm:p-5 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9]">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#77766E] block mb-1.5">
                    Question: {activeQuery.question}
                  </span>
                  <p className="font-serif text-xl sm:text-2xl font-bold text-[#09251C] leading-snug">
                    “{activeQuery.answer}”
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-[#09251C] text-[#F7F5EB]">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-[#E6A07A] block">
                      {activeQuery.highlightLabel}
                    </span>
                    <span className="font-serif text-xl font-bold">{activeQuery.highlightValue}</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#F7F5EB]/70">
                    {activeQuery.source}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
