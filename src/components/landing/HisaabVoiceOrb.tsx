// Signature 6-State Hisaab Bol Voice Orb (Organic Floating Instrument — No Boxy Container)
// States: IDLE -> LISTENING -> PROCESSING -> UNDERSTANDING -> AGREEMENT -> CONFIRMED
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic,
  Square,
  CheckCircle2,
  ShieldCheck,
  Radio,
} from 'lucide-react';
import { speechService } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';

export type VoiceOrbState =
  | 'IDLE'
  | 'LISTENING'
  | 'PROCESSING'
  | 'UNDERSTANDING'
  | 'AGREEMENT'
  | 'CONFIRMED';

interface HisaabVoiceOrbProps {
  onOpenDeed?: () => void;
}

const FLOATING_CHIPS = [
  { text: '5 fans', label: 'Scope', pos: 'top-3 left-1 sm:top-6 sm:-left-4' },
  { text: '₹2,500', label: 'Labour', pos: 'top-4 right-1 sm:top-10 sm:-right-4' },
  { text: 'Material customer ka', label: 'Materials', pos: 'bottom-6 left-1 sm:bottom-14 sm:-left-6' },
  { text: 'Friday', label: 'Deadline', pos: 'bottom-4 right-1 sm:bottom-10 sm:-right-4' },
];

const FREQ_BARS = [24, 52, 76, 44, 92, 64, 98, 56, 82, 42, 68, 32, 74, 48];
const SAMPLE_SPEECH =
  'Sharma ji ke ghar 5 fans lagane hain. Labour 2500. Material customer ka. Friday tak complete.';

export const HisaabVoiceOrb: React.FC<HisaabVoiceOrbProps> = ({ onOpenDeed }) => {
  const [orbState, setOrbState] = useState<VoiceOrbState>('IDLE');
  const [transcript, setTranscript] = useState('');
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const simIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (simIntervalRef.current) {
      clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearTimers();
      speechService.stopListening();
    };
  }, []);

  // Restrained cursor-aware depth on desktop hover devices
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current || window.matchMedia('(hover: none)').matches) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 6, y: ny * -6 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const runProcessingToConfirmed = (spokenText: string) => {
    setTranscript(spokenText);
    setOrbState('PROCESSING');
    sounds.playMicStop();

    const t1 = setTimeout(() => {
      setOrbState('UNDERSTANDING');
      sounds.playUpdate();
    }, 600);

    const t2 = setTimeout(() => {
      setOrbState('AGREEMENT');
      sounds.playUpdate();
    }, 1350);

    const t3 = setTimeout(() => {
      setOrbState('CONFIRMED');
      sounds.playSuccess();
    }, 2150);

    timersRef.current.push(t1, t2, t3);
  };

  const simulateSpeech = () => {
    let idx = 0;
    simIntervalRef.current = setInterval(() => {
      idx += 4;
      setTranscript(SAMPLE_SPEECH.slice(0, idx));
      if (idx >= SAMPLE_SPEECH.length) {
        if (simIntervalRef.current) clearInterval(simIntervalRef.current);
        simIntervalRef.current = null;
        const t = setTimeout(() => {
          runProcessingToConfirmed(SAMPLE_SPEECH);
        }, 350);
        timersRef.current.push(t);
      }
    }, 36);
  };

  const handleOrbClick = () => {
    if (orbState === 'LISTENING') {
      clearTimers();
      speechService.stopListening();
      runProcessingToConfirmed(transcript || SAMPLE_SPEECH);
      return;
    }

    if (orbState === 'CONFIRMED') {
      if (onOpenDeed) {
        onOpenDeed();
      } else {
        setOrbState('IDLE');
        setTranscript('');
      }
      return;
    }

    if (orbState !== 'IDLE') return;

    clearTimers();
    setTranscript('');
    setOrbState('LISTENING');
    sounds.playMicStart();

    const canLiveListen =
      typeof window !== 'undefined' &&
      ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

    if (canLiveListen) {
      let captured = '';
      setIsDemoMode(false);
      const started = speechService.startListening(
        (res) => {
          captured = res.transcript;
          setTranscript(res.transcript);
        },
        () => {
          setIsDemoMode(true);
          simulateSpeech();
        },
        () => {
          if (captured.trim().length > 3) {
            runProcessingToConfirmed(captured);
          } else {
            setIsDemoMode(true);
            simulateSpeech();
          }
        }
      );
      if (!started) {
        setIsDemoMode(true);
        simulateSpeech();
      }
    } else {
      setIsDemoMode(true);
      simulateSpeech();
    }
  };

  const statusText: Record<VoiceOrbState, string> = {
    IDLE: 'Tap orb to speak or test demo',
    LISTENING: isDemoMode ? 'Demo Simulation · Listening…' : 'Live Mic · Listening…',
    PROCESSING: 'Organizing speech…',
    UNDERSTANDING: 'Extracting terms…',
    AGREEMENT: 'Structuring deed…',
    CONFIRMED: 'Shared Record Ready · Tap to open',
  };

  const isProcessing =
    orbState === 'PROCESSING' || orbState === 'UNDERSTANDING' || orbState === 'AGREEMENT';

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex flex-col items-center w-full"
    >
      {/* Open Organic Canvas — No Boxy Border */}
      <motion.div
        animate={{ rotateX: tilt.y, rotateY: tilt.x }}
        transition={{ type: 'spring', stiffness: 180, damping: 22 }}
        className="relative w-full max-w-[320px] sm:max-w-[420px] h-[270px] sm:h-[400px] flex items-center justify-center"
      >
        {/* Subtle Warm Cream Radial Backdrop */}
        <div
          className="absolute w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-[#EEEBDD]/85 pointer-events-none"
          aria-hidden="true"
        />

        {/* Concentric Orbital Rings */}
        <motion.div
          animate={{
            scale: orbState === 'LISTENING' ? [1, 1.08, 1] : [1, 1.02, 1],
            rotate: 360,
          }}
          transition={{
            scale: { duration: orbState === 'LISTENING' ? 1.2 : 4.5, repeat: Infinity },
            rotate: { duration: 48, repeat: Infinity, ease: 'linear' },
          }}
          className={`absolute w-48 h-48 sm:w-72 sm:h-72 rounded-full border transition-colors pointer-events-none ${
            orbState === 'LISTENING'
              ? 'border-[#F15A24]/50'
              : orbState === 'CONFIRMED'
              ? 'border-[#164E3B]/40'
              : 'border-[#09251C]/15'
          }`}
        >
          <div className="absolute -top-1 left-1/2 w-2 h-2 rounded-full bg-[#F15A24]" />
        </motion.div>

        <motion.div
          animate={{
            scale: orbState === 'LISTENING' ? [1.03, 1.11, 1.03] : 1,
            rotate: -360,
          }}
          transition={{
            scale: { duration: 1.5, repeat: Infinity },
            rotate: { duration: 64, repeat: Infinity, ease: 'linear' },
          }}
          className="absolute w-64 h-64 sm:w-[22.5rem] sm:h-[22.5rem] rounded-full border border-[#09251C]/10 pointer-events-none"
        >
          <div className="absolute -bottom-1 right-1/3 w-2 h-2 rounded-full bg-[#E6A07A]" />
        </motion.div>

        {/* Desktop / Tablet Orbital Chips (sm+ only — avoids 375px overlap) */}
        {FLOATING_CHIPS.map((chip, idx) => {
          const isHighlighted =
            orbState === 'UNDERSTANDING' || orbState === 'AGREEMENT' || orbState === 'CONFIRMED';
          return (
            <motion.div
              key={chip.text}
              animate={{
                y: orbState === 'IDLE' ? [0, idx % 2 === 0 ? -5 : 5, 0] : 0,
                scale: isHighlighted ? 1.03 : 1,
              }}
              transition={{
                y: { duration: 3.4 + idx * 0.45, repeat: Infinity, ease: 'easeInOut' },
                scale: { duration: 0.3 },
              }}
              className={`hidden sm:block absolute ${chip.pos} z-20 px-3.5 py-2 rounded-2xl border shadow-hisaab-sm text-left transition-colors pointer-events-none ${
                isHighlighted
                  ? 'bg-[#09251C] text-[#F7F5EB] border-[#102F25]'
                  : 'bg-[#F7F5EB] text-[#09251C] border-[#E2DEC9]'
              }`}
            >
              <span
                className={`block text-[9px] font-mono uppercase tracking-wider ${
                  isHighlighted ? 'text-[#E6A07A]' : 'text-[#77766E]'
                }`}
              >
                {chip.label}
              </span>
              <span className="font-serif text-sm font-bold whitespace-nowrap tabular-nums">
                {chip.text}
              </span>
            </motion.div>
          );
        })}

        {/* Central Interactive Microphone Core */}
        <div className="relative z-10 flex flex-col items-center">
          <motion.button
            type="button"
            onClick={handleOrbClick}
            whileTap={{ scale: 0.94 }}
            aria-label={
              orbState === 'LISTENING'
                ? 'Stop listening'
                : orbState === 'CONFIRMED'
                ? 'Open confirmed agreement'
                : 'Tap to test Hisaab Bol voice orb'
            }
            className={`relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex flex-col items-center justify-center transition-all shadow-hisaab-xl cursor-pointer touch-target ${
              orbState === 'LISTENING'
                ? 'bg-[#F15A24] text-white ring-8 ring-[#F15A24]/25'
                : orbState === 'CONFIRMED'
                ? 'bg-[#164E3B] text-[#F7F5EB] ring-8 ring-[#164E3B]/20'
                : 'bg-[#09251C] text-[#F7F5EB] border-2 border-[#102F25] hover:border-[#F15A24]'
            }`}
          >
            {orbState === 'LISTENING' ? (
              <>
                <Square className="w-6 h-6 sm:w-7 sm:h-7 fill-current mb-1" />
                <span className="text-[9px] font-mono uppercase tracking-widest font-bold">
                  Stop
                </span>
              </>
            ) : isProcessing ? (
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full border-2 border-[#E6A07A] border-t-transparent animate-spin mb-1" />
                <span className="text-[9px] font-mono uppercase tracking-widest font-bold text-[#E6A07A]">
                  Sync
                </span>
              </div>
            ) : orbState === 'CONFIRMED' ? (
              <>
                <ShieldCheck className="w-8 h-8 text-[#F7F5EB] mb-0.5" />
                <span className="text-[9px] font-mono uppercase tracking-widest font-bold">
                  Open
                </span>
              </>
            ) : (
              <>
                <Mic className="w-7 h-7 sm:w-8 sm:h-8 text-[#E6A07A] mb-1" />
                <span className="text-[9px] font-mono uppercase tracking-widest font-bold">
                  Boliye
                </span>
              </>
            )}
          </motion.button>

          {/* Frequency Waveform Strip */}
          <div className="mt-3 h-6 flex items-center justify-center space-x-1" aria-hidden="true">
            {FREQ_BARS.map((h, i) => (
              <motion.div
                key={i}
                animate={{
                  height:
                    orbState === 'LISTENING'
                      ? [`${h * 0.25}%`, `${h}%`, `${h * 0.35}%`]
                      : isProcessing
                      ? ['40%', '70%', '40%']
                      : [`${h * 0.18}%`, `${h * 0.3}%`, `${h * 0.18}%`],
                }}
                transition={{
                  duration: orbState === 'LISTENING' ? 0.5 + (i % 4) * 0.1 : 1.8 + (i % 3) * 0.25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className={`w-1 rounded-full transition-colors ${
                  orbState === 'LISTENING'
                    ? 'bg-[#F15A24]'
                    : orbState === 'CONFIRMED'
                    ? 'bg-[#164E3B]'
                    : 'bg-[#09251C]/30'
                }`}
              />
            ))}
          </div>

          {/* Live Status Pill */}
          <div className="mt-2" aria-live="polite">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[11px] font-mono font-medium bg-[#F7F5EB] border border-[#E2DEC9] text-[#13251D] shadow-hisaab-sm">
              {orbState === 'LISTENING' ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-[#F15A24] animate-ping" />
                  <span className="font-bold text-[#F15A24]">{statusText[orbState]}</span>
                </>
              ) : orbState === 'CONFIRMED' ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#164E3B]" />
                  <span className="font-bold text-[#164E3B]">{statusText[orbState]}</span>
                </>
              ) : (
                <>
                  <Radio className="w-3 h-3 text-[#F15A24]" />
                  <span>{statusText[orbState]}</span>
                </>
              )}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Mobile-Specific 2x2 Anchored Agreement Chips (Zero Overlap on 375px-430px) */}
      <div className="grid grid-cols-2 gap-2 w-full max-w-sm mt-3 sm:hidden">
        {FLOATING_CHIPS.map((chip) => {
          const isHighlighted =
            orbState === 'UNDERSTANDING' || orbState === 'AGREEMENT' || orbState === 'CONFIRMED';
          return (
            <div
              key={chip.text}
              className={`px-3 py-2 rounded-2xl border text-left transition-colors ${
                isHighlighted
                  ? 'bg-[#09251C] text-[#F7F5EB] border-[#102F25]'
                  : 'bg-[#EEEBDD]/80 text-[#09251C] border-[#E2DEC9]'
              }`}
            >
              <span
                className={`block text-[9px] font-mono uppercase tracking-wider ${
                  isHighlighted ? 'text-[#E6A07A]' : 'text-[#77766E]'
                }`}
              >
                {chip.label}
              </span>
              <span className="font-serif text-sm font-bold tabular-nums">{chip.text}</span>
            </div>
          );
        })}
      </div>

      {/* Honest Transcript & Reset */}
      <AnimatePresence>
        {transcript && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-2 w-full max-w-sm px-4 py-2.5 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] text-xs font-sans text-[#13251D] italic text-center"
          >
            “{transcript}”
            {orbState === 'CONFIRMED' && (
              <button
                type="button"
                onClick={() => {
                  setOrbState('IDLE');
                  setTranscript('');
                }}
                className="ml-2 not-italic font-mono text-[10px] underline text-[#F15A24]"
              >
                Reset
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
