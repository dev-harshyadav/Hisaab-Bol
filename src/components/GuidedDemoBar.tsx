// Guided Demo Console - Interactive Judge Story Walkthrough for Hisaab Bol
import React from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Volume2,
  Play,
  RotateCcw,
} from 'lucide-react';

const DEMO_STEPS = [
  { step: 1, title: 'Voice Agreement', short: '1. Create' },
  { step: 2, title: 'Voice Correction', short: '2. Correct' },
  { step: 3, title: 'Worker Confirm', short: '3. Worker' },
  { step: 4, title: 'Customer Confirm', short: '4. Customer' },
  { step: 5, title: 'Additional Work', short: '5. Extra Work' },
  { step: 6, title: 'Customer Approval', short: '6. Approve' },
  { step: 7, title: 'Record Payment', short: '7. Payment' },
  { step: 8, title: 'Balance Retrieval', short: '8. Retrieval' },
];

export const GuidedDemoBar: React.FC = () => {
  const {
    isDemoRunning,
    currentDemoStep,
    demoMessage,
    nextDemoStep,
    previousDemoStep,
    runDemoStep,
    stopGuidedDemo,
    speakText,
  } = useApp();

  if (!isDemoRunning) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="sticky top-16 z-30 bg-ink-950/95 backdrop-blur-xl border-b border-ink-800 text-paper-light px-4 py-3 shadow-2xl transition-all"
    >
      <div className="max-w-6xl mx-auto">
        {/* Top narrative line */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-saffron-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-saffron-500" />
            </span>
            <span className="text-xs font-mono font-bold tracking-wider text-saffron-400 uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Storyteller • Stage {currentDemoStep} of 8
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                if (demoMessage) speakText(demoMessage);
              }}
              className="text-xs font-mono px-2.5 py-1 rounded-full bg-ink-900 hover:bg-ink-850 text-saffron-300 flex items-center space-x-1 border border-ink-700/80 transition-colors"
              title="Repeat audio narrative"
            >
              <Volume2 className="w-3 h-3" />
              <span className="hidden sm:inline">Repeat Voice</span>
            </button>
            <button
              onClick={stopGuidedDemo}
              className="text-stone-400 hover:text-white p-1 rounded-lg hover:bg-ink-900 transition-colors"
              title="Close walkthrough"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Narrative / Context Explanation Callout */}
        <div className="bg-ink-900/90 rounded-2xl p-3 border border-ink-800 mb-3 flex items-start gap-3">
          <div className="p-1.5 rounded-xl bg-saffron-500/15 text-saffron-400 shrink-0 mt-0.5">
            <Play className="w-3.5 h-3.5 fill-current" />
          </div>
          <p className="text-xs sm:text-sm font-medium text-paper-light leading-relaxed">
            {demoMessage || 'Follow the step-by-step competition demonstration sequence below.'}
          </p>
        </div>

        {/* 8-Stage Progress Track */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 mb-2.5">
          {DEMO_STEPS.map(s => {
            const isActive = s.step === currentDemoStep;
            const isCompleted = s.step < currentDemoStep;

            return (
              <button
                key={s.step}
                onClick={() => runDemoStep(s.step)}
                className={`py-1.5 px-1 rounded-xl text-[11px] font-mono font-medium text-center transition-all truncate border ${
                  isActive
                    ? 'bg-saffron-500 text-white font-bold border-saffron-400 shadow-glow-saffron'
                    : isCompleted
                    ? 'bg-ink-900 text-emerald-400 border-emerald-800/60'
                    : 'bg-ink-900/50 text-stone-500 border-ink-800/80 hover:bg-ink-900 hover:text-stone-300'
                }`}
              >
                {isCompleted ? '✓ ' : ''}
                {s.short}
              </button>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between pt-1 border-t border-ink-800/80">
          <button
            onClick={previousDemoStep}
            disabled={currentDemoStep <= 1}
            className="px-3 py-1.5 rounded-full text-xs font-mono font-medium bg-ink-900 hover:bg-ink-850 disabled:opacity-30 disabled:pointer-events-none text-stone-300 flex items-center space-x-1 border border-ink-800"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Previous Step</span>
          </button>

          <span className="text-[11px] font-mono text-stone-500 hidden sm:inline">
            Each stage preserves immutable state transitions
          </span>

          <button
            onClick={nextDemoStep}
            className="px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-saffron-500 hover:bg-saffron-400 text-white flex items-center space-x-1.5 shadow-paper-sm transition-all"
          >
            <span>{currentDemoStep === 8 ? 'Finish Story' : 'Next Step'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
