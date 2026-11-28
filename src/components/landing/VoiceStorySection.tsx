// Section 3: Signature 8-Scene Persistent Scroll Transformation (Scenes A -> H)
// Throttled ScrollTrigger on Desktop (min-width: 1024px) + lightweight interactive progression on Mobile
import React, { useState, useEffect, useRef } from 'react';
import { motion, LayoutGroup } from 'framer-motion';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../utils/gsapConfig';
import {
  Mic,
  Play,
  RotateCcw,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

type SceneKey = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';

const SCENES: { key: SceneKey; title: string }[] = [
  { key: 'A', title: 'Fragments' },
  { key: 'B', title: 'Voice Capture' },
  { key: 'C', title: 'Transcript' },
  { key: 'D', title: 'Structured' },
  { key: 'E', title: 'Agreement Card' },
  { key: 'F', title: 'Worker Confirms' },
  { key: 'G', title: 'Customer Confirms' },
  { key: 'H', title: 'Shared Agreement' },
];

const PERSISTENT_TOKENS = [
  { id: 'tok-scope', field: 'Scope', value: '5 fans, 8 lights', chaosPos: 'top-3 left-3 sm:top-6 sm:left-10' },
  { id: 'tok-labour', field: 'Labour', value: '₹2,500', chaosPos: 'top-4 right-3 sm:top-8 sm:right-12' },
  { id: 'tok-material', field: 'Materials', value: 'Material customer ka', chaosPos: 'bottom-12 left-3 sm:bottom-14 sm:left-10' },
  { id: 'tok-deadline', field: 'Deadline', value: 'Friday', chaosPos: 'bottom-3 right-3 sm:bottom-6 sm:right-14' },
];

export const VoiceStorySection: React.FC = () => {
  const [scene, setScene] = useState<SceneKey>('A');
  const [isPlaying, setIsPlaying] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);
  const lastIdxRef = useRef<number>(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  // Desktop-only GSAP ScrollTrigger pinning with throttled state updates
  useEffect(() => {
    if (prefersReducedMotion() || !trackRef.current || !pinRef.current) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: trackRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: pinRef.current,
        scrub: 0.35,
        onUpdate: (self) => {
          const idx = Math.min(
            SCENES.length - 1,
            Math.floor(self.progress * SCENES.length)
          );
          if (idx !== lastIdxRef.current) {
            lastIdxRef.current = idx;
            setScene(SCENES[idx].key);
          }
        },
      });
      return () => st.kill();
    });

    return () => {
      mm.revert();
      clearTimers();
    };
  }, []);

  const handlePlaySequence = () => {
    clearTimers();
    setIsPlaying(true);
    setScene('A');
    lastIdxRef.current = 0;
    sounds.playMicStart();

    SCENES.slice(1).forEach((s, idx) => {
      const t = setTimeout(() => {
        setScene(s.key);
        lastIdxRef.current = idx + 1;
        if (s.key === 'H') {
          sounds.playSuccess();
          setIsPlaying(false);
        } else {
          sounds.playUpdate();
        }
      }, (idx + 1) * 1050);
      timersRef.current.push(t);
    });
  };

  const handleSelectScene = (key: SceneKey) => {
    clearTimers();
    setIsPlaying(false);
    setScene(key);
    lastIdxRef.current = SCENES.findIndex((s) => s.key === key);
    sounds.playUpdate();
  };

  const sceneIndex = SCENES.findIndex((s) => s.key === scene);
  const isFragmentMode = scene === 'A' || scene === 'B';
  const isTranscriptOnly = scene === 'C';
  const isStructuredGrid = scene === 'D';
  const isCardMode = scene === 'E' || scene === 'F' || scene === 'G' || scene === 'H';

  return (
    <section
      id="voice-story"
      ref={trackRef}
      className="bg-[#EEEBDD] border-y border-[#E2DEC9] relative lg:min-h-[200vh]"
    >
      <div
        ref={pinRef}
        className="py-16 sm:py-24 lg:min-h-screen flex flex-col justify-center px-4 sm:px-6 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto w-full space-y-6 sm:space-y-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F7F5EB] border border-[#E2DEC9] text-[11px] font-mono uppercase tracking-wider text-[#13251D] font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#F15A24]" />
                <span>Signature Transformation · Scene {scene} of H</span>
              </div>
              <h2 className="font-serif text-[clamp(2.15rem,6vw,3.85rem)] font-bold tracking-tight text-[#09251C] leading-[1.0]">
                Watch the same words <br />
                <span className="italic font-normal text-[#F15A24]">become a shared agreement.</span>
              </h2>
            </div>

            <div className="flex items-center space-x-2 self-start md:self-end">
              <button
                type="button"
                onClick={handlePlaySequence}
                className="px-5 py-3 rounded-full bg-[#09251C] hover:bg-[#102F25] text-[#F7F5EB] font-sans font-bold text-xs sm:text-sm flex items-center space-x-2 shadow-hisaab-sm transition-colors touch-target"
              >
                <Play className="w-3.5 h-3.5 fill-current text-[#F15A24]" />
                <span>{isPlaying ? 'Playing…' : 'Auto-Play 8 Scenes'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleSelectScene('A')}
                aria-label="Reset transformation to Scene A"
                className="w-11 h-11 rounded-full bg-[#F7F5EB] hover:bg-white border border-[#E2DEC9] text-[#09251C] flex items-center justify-center touch-target"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 8-Scene Selector Strip */}
          <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar pb-1">
            {SCENES.map((s, idx) => {
              const active = s.key === scene;
              const passed = idx <= sceneIndex;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => handleSelectScene(s.key)}
                  className={`px-3.5 py-2 rounded-full text-[11px] font-mono font-semibold border shrink-0 transition-all touch-target ${
                    active
                      ? 'bg-[#09251C] text-[#F7F5EB] border-[#09251C]'
                      : passed
                      ? 'bg-[#F7F5EB] text-[#09251C] border-[#F15A24]/40'
                      : 'bg-[#F7F5EB]/70 text-[#77766E] border-[#E2DEC9]'
                  }`}
                >
                  <span className={active ? 'text-[#F15A24] mr-1' : 'opacity-60 mr-1'}>
                    {s.key}.
                  </span>
                  {s.title}
                </button>
              );
            })}
          </div>

          {/* Persistent Continuity Stage (Clean Surface, No Clutter) */}
          <LayoutGroup id="signature-continuity">
            <div
              className="relative min-h-[360px] sm:min-h-[400px] rounded-[2rem] bg-[#F7F5EB] border border-[#E2DEC9] shadow-hisaab-lg p-5 sm:p-8 flex flex-col items-center justify-center overflow-hidden"
              aria-live="polite"
            >
              {/* SCENES A & B: Conversational Fragments + Voice Capture */}
              {isFragmentMode && (
                <div className="relative w-full max-w-2xl sm:h-[290px] flex flex-col items-center justify-center gap-5 sm:gap-0">
                  {/* Mobile-Specific 2x2 Grid (No Overlap on 375px) */}
                  <div className="grid grid-cols-2 gap-2.5 w-full sm:hidden">
                    {PERSISTENT_TOKENS.map((tok) => (
                      <div
                        key={`${tok.id}-mob`}
                        className="px-3 py-2.5 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] shadow-hisaab-sm font-serif text-sm font-bold text-[#09251C] text-center"
                      >
                        “{tok.value}”
                      </div>
                    ))}
                  </div>

                  {/* Desktop/Tablet Orbital Fragments with Persistent layoutId */}
                  {PERSISTENT_TOKENS.map((tok) => (
                    <motion.div
                      key={tok.id}
                      layoutId={tok.id}
                      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                      className={`hidden sm:block absolute ${tok.chaosPos} px-3.5 py-2 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] shadow-hisaab-sm font-serif text-lg font-bold text-[#09251C]`}
                    >
                      “{tok.value}”
                    </motion.div>
                  ))}

                  <div className="relative z-10 flex flex-col items-center text-center space-y-2">
                    <motion.div
                      animate={scene === 'B' ? { scale: [1, 1.12, 1] } : {}}
                      transition={{ duration: 1.1, repeat: Infinity }}
                      className={`w-14 h-14 rounded-full flex items-center justify-center shadow-hisaab-md ${
                        scene === 'B'
                          ? 'bg-[#F15A24] text-white ring-4 ring-[#F15A24]/25'
                          : 'bg-[#09251C] text-[#E6A07A]'
                      }`}
                    >
                      <Mic className="w-6 h-6" />
                    </motion.div>
                    <span className="text-xs font-mono font-semibold text-[#13251D]">
                      {scene === 'A'
                        ? 'Scene A · Spoken fragments in conversation'
                        : 'Scene B · Capturing voice in Hindi / Hinglish…'}
                    </span>
                  </div>
                </div>
              )}

              {/* SCENE C: Spoken Transcript Stream */}
              {isTranscriptOnly && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="relative z-10 w-full max-w-xl p-6 sm:p-8 rounded-3xl bg-[#09251C] text-[#F7F5EB] text-left space-y-3 shadow-hisaab-xl"
                >
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#E6A07A] block">
                    Scene C · Spoken Transcript
                  </span>
                  <p className="font-serif text-xl sm:text-2xl italic leading-relaxed">
                    “Sharma ji ke ghar 5 fans aur 8 lights lagane hain. Labour ₹2,500. Material
                    customer ka. Friday tak complete.”
                  </p>
                  <div className="pt-2 text-xs font-mono text-[#F7F5EB]/60">
                    Preparing structured agreement fields…
                  </div>
                </motion.div>
              )}

              {/* SCENE D: Structured Fields (Persistent Tokens Land in Grid) */}
              {isStructuredGrid && (
                <div className="relative z-10 w-full max-w-2xl space-y-4 text-left">
                  <div className="text-center">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#F15A24] font-bold">
                      Scene D · Structured Terms
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PERSISTENT_TOKENS.map((tok) => (
                      <motion.div
                        key={tok.id}
                        layoutId={tok.id}
                        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                        className="p-4 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] flex items-center justify-between"
                      >
                        <span className="text-[11px] font-mono uppercase text-[#77766E]">
                          {tok.field}
                        </span>
                        <span className="font-serif text-lg font-bold text-[#09251C] tabular-nums">
                          {tok.value}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* SCENES E, F, G, H: Agreement Card + Confirmations */}
              {isCardMode && (
                <div className="relative z-10 w-full max-w-md space-y-4 text-left">
                  <div className="p-5 sm:p-6 rounded-3xl bg-[#F7F5EB] border-2 border-[#09251C] shadow-hisaab-xl space-y-3">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#E2DEC9]">
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#F15A24] block">
                          WORK AGREEMENT
                        </span>
                        <span className="font-serif text-xl font-bold text-[#09251C]">
                          Sharma Ji
                        </span>
                      </div>
                      {scene === 'H' ? (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-[#E5EFEA] text-[#164E3B] text-[10px] font-mono font-bold">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>MUTUALLY CONFIRMED</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-mono text-[#77766E]">
                          Scene {scene}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2">
                      {PERSISTENT_TOKENS.map((tok) => (
                        <motion.div
                          key={tok.id}
                          layoutId={tok.id}
                          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                          className="flex items-center justify-between py-1.5 border-b border-[#E2DEC9]/70 last:border-b-0"
                        >
                          <span className="text-xs font-mono text-[#77766E]">{tok.field}</span>
                          <span className="font-serif text-base font-bold text-[#09251C] tabular-nums">
                            {tok.value}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {(scene === 'F' || scene === 'G' || scene === 'H') && (
                      <div className="grid grid-cols-2 gap-2 pt-2">
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="p-2.5 rounded-xl bg-[#E5EFEA] border border-[#C3DCD0] flex items-center justify-between text-xs font-mono"
                        >
                          <span className="flex items-center space-x-1 text-[#164E3B] font-semibold">
                            <Wrench className="w-3 h-3" />
                            <span>Worker</span>
                          </span>
                          <CheckCircle2 className="w-4 h-4 text-[#164E3B]" />
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`p-2.5 rounded-xl border flex items-center justify-between text-xs font-mono ${
                            scene === 'G' || scene === 'H'
                              ? 'bg-[#E5EFEA] border-[#C3DCD0] text-[#164E3B] font-semibold'
                              : 'bg-[#EEEBDD] border-[#E2DEC9] text-[#77766E]'
                          }`}
                        >
                          <span className="flex items-center space-x-1">
                            <UserCheck className="w-3 h-3" />
                            <span>Customer</span>
                          </span>
                          {scene === 'G' || scene === 'H' ? (
                            <CheckCircle2 className="w-4 h-4 text-[#164E3B]" />
                          ) : (
                            <span className="text-[10px]">Pending</span>
                          )}
                        </motion.div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </LayoutGroup>
        </div>
      </div>
    </section>
  );
};
