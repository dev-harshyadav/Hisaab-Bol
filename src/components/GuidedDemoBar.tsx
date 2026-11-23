// Guided Demonstration Bar - Guides a judge through the complete 8-step journey
import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  X,
  Volume2,
  CheckCircle2,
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
    isSpeaking,
  } = useApp();

  if (!isDemoRunning) return null;

  return (
    <div className="bg-slate-900 border-b border-amber-500/40 text-white px-4 py-3 shadow-xl sticky top-[57px] z-30 transition-all">
      <div className="max-w-4xl mx-auto">
        {/* Header line */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Judge Walkthrough Mode • Step {currentDemoStep} of 8
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => {
                if (demoMessage) speakText(demoMessage);
              }}
              className="text-xs px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 flex items-center space-x-1 border border-slate-700"
              title="Repeat audio read-out"
            >
              <Volume2 className="w-3 h-3" />
              <span className="hidden sm:inline">Repeat Voice</span>
            </button>
            <button
              onClick={stopGuidedDemo}
              className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
              title="Exit demo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Narrative / Context explanation */}
        <div className="bg-slate-800/90 rounded-xl p-2.5 border border-slate-700 mb-3 flex items-start gap-2.5">
          <div className="p-1 rounded-lg bg-amber-500/20 text-amber-400 shrink-0 mt-0.5">
            <Play className="w-3.5 h-3.5 fill-current" />
          </div>
          <p className="text-sm font-medium text-amber-100 leading-snug">
            {demoMessage || 'Follow the step-by-step competition demonstration sequence below.'}
          </p>
        </div>

        {/* Step Progression Pills */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 mb-3">
          {DEMO_STEPS.map(s => {
            const isActive = s.step === currentDemoStep;
            const isCompleted = s.step < currentDemoStep;
            return (
              <button
                key={s.step}
                onClick={() => runDemoStep(s.step)}
                className={`py-1.5 px-1 rounded-lg text-[11px] font-semibold text-center transition-all truncate border ${
                  isActive
                    ? 'bg-amber-400 text-slate-950 font-bold border-amber-300 shadow-md ring-2 ring-amber-400/40'
                    : isCompleted
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60'
                    : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {isCompleted ? '✓ ' : ''}
                {s.short}
              </button>
            );
          })}
        </div>

        {/* Next / Previous Controls */}
        <div className="flex items-center justify-between pt-1 border-t border-slate-800">
          <button
            onClick={previousDemoStep}
            disabled={currentDemoStep <= 1}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 disabled:opacity-30 disabled:pointer-events-none text-slate-200 flex items-center space-x-1"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Peechhe (Back)</span>
          </button>

          <span className="text-xs text-slate-400 hidden sm:inline">
            Use buttons to inspect each stage transition
          </span>

          <button
            onClick={nextDemoStep}
            className="px-4 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 hover:brightness-110 flex items-center space-x-1.5 shadow-md"
          >
            <span>{currentDemoStep === 8 ? 'Finish Demo' : 'Aage Badhein (Next Step)'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
