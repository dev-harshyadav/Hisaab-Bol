// Screen 2: Dedicated Immersive Voice Studio & Cinematic Speech-to-Agreement Transformation
import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { extractAgreementFromVoice } from '../../utils/nlpParser';
import { speechService } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';
import { ExtractionResult, AmbiguityPrompt } from '../../types/agreement';
import { LivingVoiceObject } from '../voice/LivingVoiceObject';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  Keyboard,
  Mic,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  FileText,
  Calendar,
  RotateCcw,
  ArrowRight,
} from 'lucide-react';

const SAMPLE_VOICE_SCENARIOS = [
  {
    id: 'sharma-standard',
    label: 'Sharma ji (Standard Agreement)',
    speech:
      'Sharma ji ke ghar aath lights aur teen fans lagane hain. Labour dhai hazaar. Material alag. Sunday tak. Paanch sau advance mila.',
    desc: '8 lights, 3 fans, ₹2,500 labour, material separate, Sunday deadline, ₹500 advance.',
  },
  {
    id: 'verma-ambiguity',
    label: 'Verma ji (Amount Clarification)',
    speech:
      'Verma sahab ke ghar 6 panel lights aur do fans lagane hain. Dedh hazaar ya dhai hazaar tai karenge. Material alag se. Kal shaam tak.',
    desc: 'Demonstrates intelligent amount ambiguity resolution prompt.',
  },
  {
    id: 'material-unspecified',
    label: 'Pooja ji (Material Condition Query)',
    speech:
      'Pooja ji ke ghar char lights aur ek fan lagana hai. Labour ek hazaar. Sunday tak. Paanch sau advance mila.',
    desc: 'Demonstrates material condition ambiguity prompt.',
  },
];

type StudioState = 'IDLE' | 'LISTENING' | 'TRANSCRIBING' | 'UNDERSTANDING' | 'REVIEW';

export const VoiceCaptureScreen: React.FC = () => {
  const { createJobFromExtraction, navigate } = useApp();

  const [studioState, setStudioState] = useState<StudioState>('IDLE');
  const [transcript, setTranscript] = useState('');
  const [isSimulated, setIsSimulated] = useState(false);
  const [mode, setMode] = useState<'voice' | 'text'>('voice');
  const [textInput, setTextInput] = useState('');
  const [extractedData, setExtractedData] = useState<ExtractionResult | null>(null);
  const [activeAmbiguity, setActiveAmbiguity] = useState<AmbiguityPrompt | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [recordingSeconds, setRecordingSeconds] = useState(0);

  const timerRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      speechService.stopListening();
    };
  }, []);

  // Duration counter while listening
  useEffect(() => {
    if (studioState === 'LISTENING') {
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds(s => s + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [studioState]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  /**
   * Start Live Microphone Recording — never starts automatically
   */
  const handleStartRecording = () => {
    setErrorMsg(null);
    setTranscript('');
    setExtractedData(null);
    setIsSimulated(false);
    sounds.playMicStart();
    setStudioState('LISTENING');

    const started = speechService.startListening(
      result => {
        setTranscript(result.transcript);
      },
      err => {
        console.warn('Speech recognition error:', err);
        setErrorMsg('Microphone unavailable or speech recognition error. You can try a Sample Voice Scenario or Text Fallback.');
        setStudioState('IDLE');
        sounds.playMicStop();
      },
      () => {
        handleStopRecording();
      }
    );

    if (!started) {
      setStudioState('IDLE');
    }
  };

  /**
   * Stop Recording and trigger cinematic transformation
   */
  const handleStopRecording = () => {
    sounds.playMicStop();
    speechService.stopListening();

    if (transcript.trim().length > 0) {
      triggerUnderstandingPipeline(transcript);
    } else {
      setStudioState('IDLE');
      setErrorMsg('Awaaz saaf nahi aayi. Kripya dobara boliye ya Sample Scenario chunein.');
    }
  };

  /**
   * Sample Scenario (Honest Demonstration Mode)
   */
  const handleSampleScenario = (scenario: (typeof SAMPLE_VOICE_SCENARIOS)[0]) => {
    sounds.playMicStart();
    setIsSimulated(true);
    setErrorMsg(null);
    setTranscript('');
    setStudioState('LISTENING');

    // Progressive typing animation
    let index = 0;
    const interval = setInterval(() => {
      index += 5;
      setTranscript(scenario.speech.slice(0, index));
      if (index >= scenario.speech.length) {
        clearInterval(interval);
        sounds.playMicStop();
        triggerUnderstandingPipeline(scenario.speech);
      }
    }, 45);
  };

  /**
   * Cinematic pipeline: Listening -> Transcribing -> Understanding -> Review
   */
  const triggerUnderstandingPipeline = (text: string) => {
    setStudioState('TRANSCRIBING');

    setTimeout(() => {
      setStudioState('UNDERSTANDING');
      const result = extractAgreementFromVoice(text);
      setExtractedData(result);

      if (result.ambiguities && result.ambiguities.length > 0) {
        setActiveAmbiguity(result.ambiguities[0]);
      } else {
        setActiveAmbiguity(null);
      }

      setTimeout(() => {
        setStudioState('REVIEW');
        sounds.playSuccess();
      }, 700);
    }, 600);
  };

  const handleResolveAmbiguity = (val: any) => {
    if (!extractedData || !activeAmbiguity) return;
    const updated = { ...extractedData };
    if (activeAmbiguity.targetField === 'labourPaise') {
      updated.labourPaise = val;
    } else if (activeAmbiguity.targetField === 'materialCondition') {
      updated.materialCondition = val;
    }
    setExtractedData(updated);
    setActiveAmbiguity(null);
    sounds.playUpdate();
  };

  const handleProceedToReview = () => {
    if (!extractedData) return;
    createJobFromExtraction(extractedData);
    navigate('agreement_review');
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-forest-gradient text-paper-light px-4 py-8 relative overflow-hidden transition-colors flex flex-col justify-between">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-voice-aura rounded-full pointer-events-none filter blur-3xl opacity-60" />

      {/* Top Studio Nav */}
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between z-10 mb-6">
        <button
          onClick={() => navigate('home')}
          className="flex items-center space-x-2 text-xs font-mono font-medium px-3.5 py-1.5 rounded-full bg-ink-900/80 hover:bg-ink-850 text-stone-300 border border-ink-700 backdrop-blur-md transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit Studio</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMode(mode === 'voice' ? 'text' : 'voice')}
            className="flex items-center space-x-1.5 text-xs font-mono px-3.5 py-1.5 rounded-full bg-ink-900/80 hover:bg-ink-850 text-stone-300 border border-ink-700 transition-colors"
          >
            {mode === 'voice' ? (
              <>
                <Keyboard className="w-3.5 h-3.5 text-saffron-400" />
                <span>Text Mode</span>
              </>
            ) : (
              <>
                <Mic className="w-3.5 h-3.5 text-saffron-400" />
                <span>Voice Studio</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Center Content */}
      <div className="max-w-3xl mx-auto w-full z-10 flex-1 flex flex-col items-center justify-center text-center my-4">
        {/* Studio Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2 mb-6"
        >
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-paper-light">
            Boliyé, kya kaam tay hua?
          </h2>
          <p className="font-sans text-xs sm:text-sm text-stone-400 max-w-md mx-auto">
            Apni baat normal tareeke se boliye. Customer ka naam, kaam, labour charges, material aur
            advance bataiye.
          </p>
        </motion.div>

        {mode === 'voice' ? (
          /* THE LIVING VOICE OBJECT CENTERPIECE */
          <div className="my-2">
            <LivingVoiceObject
              isListening={studioState === 'LISTENING'}
              isSimulated={isSimulated}
              mode="studio"
              onToggleRecord={
                studioState === 'LISTENING' ? handleStopRecording : handleStartRecording
              }
              statusLabel={
                studioState === 'LISTENING'
                  ? `Listening (${formatTimer(recordingSeconds)})`
                  : studioState === 'TRANSCRIBING'
                  ? 'Transcribing Speech...'
                  : studioState === 'UNDERSTANDING'
                  ? 'Resolving Agreement Terms...'
                  : 'Tap to Speak Agreement'
              }
            />
          </div>
        ) : (
          /* TEXT FALLBACK INPUT */
          <div className="w-full max-w-lg my-4 text-left bg-ink-900/90 p-5 rounded-3xl border border-ink-700 shadow-2xl">
            <label className="text-xs font-mono text-saffron-300 uppercase tracking-wider block mb-2 font-semibold">
              Text Fallback Agreement Input:
            </label>
            <textarea
              rows={3}
              value={textInput}
              onChange={e => setTextInput(e.target.value)}
              placeholder="e.g. Sharma ji ke ghar aath lights aur teen fans lagane hain. Labour dhai hazaar..."
              className="w-full p-3 rounded-2xl bg-ink-950 text-paper-light text-xs font-sans border border-ink-800 focus:outline-none focus:ring-2 focus:ring-saffron-500"
            />
            <button
              onClick={() => {
                if (textInput.trim()) {
                  setTranscript(textInput);
                  triggerUnderstandingPipeline(textInput);
                }
              }}
              className="mt-3 px-5 py-2 rounded-full bg-saffron-500 hover:bg-saffron-400 text-white font-mono text-xs font-bold"
            >
              Parse Terms
            </button>
          </div>
        )}

        {/* SPOKEN TRANSCRIPT STREAM */}
        <AnimatePresence>
          {transcript && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-full max-w-xl my-4 text-left bg-ink-900/80 backdrop-blur-md rounded-2xl p-4 border border-ink-700/80 shadow-paper-lg"
            >
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-saffron-400 mb-1.5">
                <span>Spoken Transcript</span>
                <span className="text-stone-400">
                  {isSimulated ? 'Sample Voice (Demonstration)' : 'Live Speech-to-Text'}
                </span>
              </div>
              <p className="text-sm font-sans text-paper-light leading-relaxed italic">
                "{transcript}"
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ERROR DISPLAY */}
        {errorMsg && (
          <div className="w-full max-w-md p-3 rounded-2xl bg-red-950/80 border border-red-800 text-xs text-red-200 text-left flex items-start space-x-2 my-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <p className="leading-snug">{errorMsg}</p>
          </div>
        )}

        {/* AMBIGUITY RESOLUTION CALLOUT */}
        {activeAmbiguity && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-ink-900 border-2 border-saffron-500/80 rounded-3xl p-5 my-4 text-left shadow-glow-saffron"
          >
            <div className="flex items-center space-x-2 text-saffron-400 text-xs font-mono font-bold mb-1">
              <HelpCircle className="w-4 h-4" />
              <span>Targeted Clarification Required:</span>
            </div>
            <h4 className="text-base font-serif font-bold text-paper-light mb-3">
              "{activeAmbiguity.question}"
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeAmbiguity.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleResolveAmbiguity(opt.value)}
                  className="px-4 py-2.5 rounded-xl bg-ink-850 hover:bg-saffron-600 border border-ink-700 text-xs font-mono text-paper-light text-left transition-colors font-medium"
                >
                  ✓ {opt.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* CINEMATIC RESOLVED AGREEMENT TERMS CARD */}
        {extractedData && studioState === 'REVIEW' && !activeAmbiguity && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-xl bg-ink-900/95 border border-saffron-500/40 rounded-3xl p-6 text-left shadow-glow-forest my-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-ink-800 mb-4">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                <span className="font-serif text-lg font-bold text-paper-light">
                  Agreement Resolved from Voice
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold text-saffron-400 bg-saffron-950/60 px-2.5 py-0.5 rounded-full border border-saffron-800">
                Ready to Review
              </span>
            </div>

            {/* Resolved Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs mb-5">
              <div className="p-3 rounded-2xl bg-ink-950 border border-ink-800">
                <span className="text-[10px] font-mono text-stone-500 uppercase block">Customer</span>
                <span className="font-bold text-paper-light text-sm">{extractedData.customerName}</span>
              </div>

              <div className="p-3 rounded-2xl bg-ink-950 border border-ink-800">
                <span className="text-[10px] font-mono text-stone-500 uppercase block">Work Scope</span>
                <span className="font-bold text-paper-light text-sm">
                  {extractedData.workItems.map(i => `${i.quantity} ${i.unit || i.description}`).join(', ')}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-ink-950 border border-ink-800">
                <span className="text-[10px] font-mono text-stone-500 uppercase block">Labour Total</span>
                <span className="font-bold text-saffron-400 text-sm">
                  ₹{extractedData.labourPaise / 100}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-ink-950 border border-ink-800">
                <span className="text-[10px] font-mono text-stone-500 uppercase block">Material</span>
                <span className="font-bold text-paper-light text-sm">
                  {extractedData.materialCondition === 'charged_separately' ? 'Separate' : 'Included'}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-ink-950 border border-ink-800">
                <span className="text-[10px] font-mono text-stone-500 uppercase block">Advance</span>
                <span className="font-bold text-emerald-400 text-sm">
                  ₹{extractedData.advancePaise / 100}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-ink-950 border border-ink-800">
                <span className="text-[10px] font-mono text-stone-500 uppercase block">Deadline</span>
                <span className="font-bold text-paper-light text-sm">
                  {extractedData.completionDateDisplay}
                </span>
              </div>
            </div>

            <button
              onClick={handleProceedToReview}
              className="w-full py-3.5 rounded-full bg-saffron-500 hover:bg-saffron-400 text-white font-mono font-bold text-xs flex items-center justify-center space-x-2 shadow-paper-md transition-all"
            >
              <span>Sab Sahi Hai • Proceed to Agreement Review</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Bottom Sample Scenarios Strip (For instant Judge Testing) */}
      <div className="max-w-4xl mx-auto w-full z-10 pt-4 border-t border-ink-800/80">
        <div className="flex items-center space-x-2 mb-2 text-stone-400 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5 text-saffron-400" />
          <span>Quick Voice Scenarios (Delhi-NCR Real Dialects):</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {SAMPLE_VOICE_SCENARIOS.map(s => (
            <button
              key={s.id}
              onClick={() => handleSampleScenario(s)}
              className="p-2.5 rounded-2xl bg-ink-900/60 hover:bg-ink-900 border border-ink-800 hover:border-saffron-500/50 text-left transition-all group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-paper-light group-hover:text-saffron-400">
                  {s.label}
                </span>
                <span className="text-[10px] font-mono text-saffron-400 bg-saffron-950 px-1.5 py-0.5 rounded">
                  Tap
                </span>
              </div>
              <p className="text-[11px] font-sans text-stone-400 truncate mt-1 italic">
                "{s.speech}"
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
