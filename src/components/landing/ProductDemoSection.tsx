// Section 3: Interactive Side-by-Side Product Demonstration for Hisaab Bol
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  Play,
  RotateCcw,
  CheckCircle2,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import { speechService } from '../../utils/speech';

export const ProductDemoSection: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progressStep, setProgressStep] = useState<0 | 1 | 2 | 3>(0);
  const [simulatedTranscript, setSimulatedTranscript] = useState('');

  const fullSpeech =
    'Sharma ji ke ghar 3 fans lagane hain. Labour 2500 rupaye. Material Sharma ji ka. Friday tak complete karna hai. Paanch sau advance mila.';

  const handlePlayInteraction = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setProgressStep(1);
    setSimulatedTranscript('');
    sounds.playMicStart();

    // Step 1: Type out transcript
    let i = 0;
    const interval = setInterval(() => {
      i += 4;
      setSimulatedTranscript(fullSpeech.slice(0, i));
      if (i >= fullSpeech.length) {
        clearInterval(interval);
        sounds.playMicStop();
        setProgressStep(2);

        // Step 2: Parsing / AI extraction
        setTimeout(() => {
          setProgressStep(3);
          sounds.playSuccess();
          setIsPlaying(false);
        }, 800);
      }
    }, 40);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgressStep(0);
    setSimulatedTranscript('');
    sounds.playUpdate();
  };

  return (
    <section id="demo" className="py-24 sm:py-32 px-4 sm:px-6 bg-[#F8F5EC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-xl text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-[#10271F]">
              <Sparkles className="w-3.5 h-3.5 text-[#E85B27]" />
              <span>Interactive Demonstration</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#10271F] leading-[1.05]">
              Unstructured speech becomes <br />
              <span className="italic font-normal text-[#E85B27]">structured agreement.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#17221D]/80 leading-relaxed">
              Experience the translation in real time. Watch how everyday spoken Hindi/Hinglish
              resolves into structured fields, deadlines, and balances.
            </p>
          </div>

          {/* Interactive Play Controls */}
          <div className="w-full sm:w-auto flex items-center space-x-2.5">
            <button
              onClick={handlePlayInteraction}
              disabled={isPlaying}
              className="flex-1 sm:flex-initial px-5 sm:px-6 py-3.5 rounded-full bg-[#E85B27] hover:bg-[#c5491c] disabled:opacity-50 text-white font-mono font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-hisaab-md hover:shadow-glow-orange transition-all touch-target"
            >
              <Play className="w-4 h-4 fill-current shrink-0" />
              <span>{isPlaying ? 'Processing Speech...' : 'Play the interaction'}</span>
            </button>

            <button
              onClick={handleReset}
              className="w-12 h-12 rounded-full bg-[#FDFBF7] hover:bg-[#EFEAE2] border border-[#E8E2D5] text-[#17221D] shadow-hisaab-sm transition-all flex items-center justify-center shrink-0 touch-target"
              title="Reset demonstration"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Oversized Side-by-Side Interactive Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
          {/* LEFT: SPEECH INPUT SIDE */}
          <div className="lg:col-span-6 p-4 sm:p-8 rounded-3xl bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30] shadow-hisaab-xl flex flex-col justify-between relative overflow-hidden text-left">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#E85B27]/10 rounded-full filter blur-3xl pointer-events-none" />

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#1E3B30] mb-6">
                <span className="text-xs font-mono font-bold text-[#F6A84B] uppercase tracking-wider">
                  Left: Voice Capture Interface
                </span>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#1E3B30] text-[#CADBD0]">
                  Delhi-NCR Dialect
                </span>
              </div>

              {/* Dynamic Waveform Visualizer */}
              <div className="h-20 flex items-center justify-center space-x-1.5 my-6">
                {[12, 34, 56, 78, 45, 90, 67, 43, 80, 50, 30, 65, 85, 40, 20].map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      height: progressStep >= 1 ? [`${h * 0.3}%`, `${h}%`, `${h * 0.4}%`] : '16%',
                    }}
                    transition={{
                      duration: 0.8 + (i % 4) * 0.15,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`w-1.5 sm:w-2 rounded-full transition-colors ${
                      progressStep >= 1 ? 'bg-[#E85B27]' : 'bg-[#1E3B30]'
                    }`}
                  />
                ))}
              </div>

              {/* Live Transcript Stream */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#071E17] border border-[#1E3B30] min-h-[110px]">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#88857D] block mb-2 font-bold">
                  Spoken Audio Transcript:
                </span>
                <p className="font-serif text-base sm:text-lg text-[#F8F5EC] leading-relaxed italic">
                  {simulatedTranscript
                    ? `“${simulatedTranscript}”`
                    : 'Click “Play the interaction” to hear and parse spoken terms...'}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#1E3B30] flex items-center justify-between text-xs font-mono text-[#88857D] mt-6">
              <span>Status: {progressStep === 1 ? 'Speaking' : progressStep === 2 ? 'Understanding' : progressStep === 3 ? 'Resolved' : 'Idle'}</span>
              <span className="text-[#F6A84B]">Hinglish Parser</span>
            </div>
          </div>

          {/* RIGHT: STRUCTURED AGREEMENT SIDE */}
          <div className="lg:col-span-6 p-4 sm:p-8 rounded-3xl bg-[#FDFBF7] text-[#17221D] border-2 border-[#10271F] shadow-hisaab-xl flex flex-col justify-between text-left relative overflow-hidden">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E8E2D5] mb-6">
                <span className="text-xs font-mono font-bold text-[#E85B27] uppercase tracking-wider">
                  Right: Structured Agreement Deed
                </span>
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-bold">
                  {progressStep >= 3 ? 'Auto-Extracted' : 'Awaiting Input'}
                </span>
              </div>

              {/* Fields Grid */}
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5] flex items-center justify-between">
                  <span className="text-xs font-mono text-[#88857D]">Customer</span>
                  <span className={`font-serif text-base font-bold ${progressStep >= 3 ? 'text-[#10271F]' : 'text-stone-300'}`}>
                    {progressStep >= 3 ? 'Sharma ji' : '—'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5] flex items-center justify-between">
                  <span className="text-xs font-mono text-[#88857D]">Work Scope</span>
                  <span className={`font-serif text-base font-bold ${progressStep >= 3 ? 'text-[#10271F]' : 'text-stone-300'}`}>
                    {progressStep >= 3 ? 'Installation of 3 ceiling fans' : '—'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5] flex items-center justify-between">
                  <span className="text-xs font-mono text-[#88857D]">Labour Charge</span>
                  <span className={`font-serif text-lg font-bold ${progressStep >= 3 ? 'text-[#10271F]' : 'text-stone-300'}`}>
                    {progressStep >= 3 ? '₹2,500' : '—'}
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5] flex items-center justify-between">
                  <span className="text-xs font-mono text-[#88857D]">Material Arrangement</span>
                  <span className={`font-mono text-xs font-bold ${progressStep >= 3 ? 'text-[#E85B27]' : 'text-stone-300'}`}>
                    {progressStep >= 3 ? 'Customer supplied (Alag se)' : '—'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-3 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5]">
                    <span className="text-[10px] text-[#88857D] block uppercase">Advance</span>
                    <span className={`font-bold ${progressStep >= 3 ? 'text-emerald-700' : 'text-stone-300'}`}>
                      {progressStep >= 3 ? '₹500' : '—'}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-[#EFEAE2] border border-[#E8E2D5]">
                    <span className="text-[10px] text-[#88857D] block uppercase font-bold">Remaining Balance</span>
                    <span className={`font-bold text-sm ${progressStep >= 3 ? 'text-[#E85B27]' : 'text-stone-300'}`}>
                      {progressStep >= 3 ? '₹2,000' : '—'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E8E2D5] flex items-center justify-between text-xs font-mono text-[#88857D] mt-6">
              <span>Deadline: {progressStep >= 3 ? 'Friday, 27 Nov' : 'Pending'}</span>
              <span className="text-[#10271F] font-bold">Mutual Record</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

