// Section 4: 11-Step Interactive Product Playground inside Realistic Mobile UI
// Features clean 3-phase rail, realistic phone bottom nav, interval cleanup, and harmonized palette
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap, prefersReducedMotion } from '../../utils/gsapConfig';
import {
  Mic,
  Play,
  RotateCcw,
  ShieldCheck,
  Edit3,
  UserCheck,
  Wrench,
  ArrowRight,
  Sparkles,
  Plus,
  IndianRupee,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Home,
  FileText,
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

type PlaygroundStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

const DEMO_SPEECH =
  '5 fans lagane hain, 8 lights, labour 2500, material customer ka, Friday tak kaam complete.';

const STEP_LABELS: Record<PlaygroundStep, string> = {
  1: 'Start',
  2: 'Voice Capture',
  3: 'Transcript',
  4: 'Structure',
  5: 'Review & Edit',
  6: 'Worker Confirm',
  7: 'Customer Confirm',
  8: 'Propose Extra Work',
  9: 'Approve Amendment',
  10: 'Record Payment',
  11: 'Ask What Remains',
};

export const ProductDemoSection: React.FC = () => {
  const [step, setStep] = useState<PlaygroundStep>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  // Live Playground State
  const [customerName, setCustomerName] = useState('Sharma Ji');
  const [labourAmount, setLabourAmount] = useState(2500);
  const [deadline, setDeadline] = useState('Friday');
  const [amendmentApproved, setAmendmentApproved] = useState(false);
  const [paymentRecorded, setPaymentRecorded] = useState(false);
  const [qaQuery, setQaQuery] = useState<'balance' | 'extra' | 'material'>('balance');

  const sectionRef = useRef<HTMLElement | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const typingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current);
      typingIntervalRef.current = null;
    }
  };

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.demo-reveal',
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
    return () => {
      ctx.revert();
      clearTimers();
    };
  }, []);

  const totalLabour = labourAmount + (amendmentApproved ? 400 : 0);
  const totalPaid = paymentRecorded ? 1000 : 0;
  const remainingBalance = Math.max(0, totalLabour - totalPaid);

  const handleReset = () => {
    clearTimers();
    setIsAutoPlaying(false);
    setStep(1);
    setTranscript('');
    setIsEditing(false);
    setCustomerName('Sharma Ji');
    setLabourAmount(2500);
    setDeadline('Friday');
    setAmendmentApproved(false);
    setPaymentRecorded(false);
    setQaQuery('balance');
    sounds.playUpdate();
  };

  const handlePlayGuidedDemo = () => {
    handleReset();
    setIsAutoPlaying(true);
    setStep(2);
    sounds.playMicStart();

    const t1 = setTimeout(() => {
      setStep(3);
      let idx = 0;
      typingIntervalRef.current = setInterval(() => {
        idx += 4;
        setTranscript(DEMO_SPEECH.slice(0, idx));
        if (idx >= DEMO_SPEECH.length) {
          if (typingIntervalRef.current) clearInterval(typingIntervalRef.current);
          typingIntervalRef.current = null;
          sounds.playMicStop();
        }
      }, 35);
    }, 1400);

    const schedule: { s: PlaygroundStep; delay: number; action?: () => void }[] = [
      { s: 4, delay: 4000 },
      { s: 5, delay: 6000 },
      { s: 6, delay: 8400 },
      { s: 7, delay: 10800, action: () => sounds.playSuccess() },
      { s: 8, delay: 13200 },
      {
        s: 9,
        delay: 15800,
        action: () => {
          setAmendmentApproved(true);
          sounds.playSuccess();
        },
      },
      {
        s: 10,
        delay: 18500,
        action: () => {
          setPaymentRecorded(true);
          sounds.playSuccess();
        },
      },
      {
        s: 11,
        delay: 21500,
        action: () => {
          setIsAutoPlaying(false);
        },
      },
    ];

    timersRef.current.push(t1);
    schedule.forEach(({ s, delay, action }) => {
      const t = setTimeout(() => {
        setStep(s);
        if (action) action();
        else sounds.playUpdate();
      }, delay);
      timersRef.current.push(t);
    });
  };

  const handleManualStepClick = (s: PlaygroundStep) => {
    clearTimers();
    setIsAutoPlaying(false);
    setStep(s);
    if (s >= 3 && !transcript) setTranscript(DEMO_SPEECH);
    if (s >= 9) setAmendmentApproved(true);
    if (s >= 10) setPaymentRecorded(true);
    sounds.playUpdate();
  };

  const activePhase = step <= 4 ? 'Create' : step <= 7 ? 'Confirm' : 'Track & Ask';

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="py-20 sm:py-28 px-4 sm:px-6 bg-[#F7F5EB] relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Guided Playground Controls & Clean 3-Phase Rail */}
          <div className="lg:col-span-6 text-left space-y-5">
            <div className="demo-reveal inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#EEEBDD] border border-[#E2DEC9] text-[11px] font-mono uppercase tracking-wider text-[#13251D] font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#F15A24]" />
              <span>Interactive Product Playground</span>
            </div>

            <h2 className="demo-reveal font-serif text-[clamp(2.25rem,6.5vw,4.1rem)] font-bold tracking-tight text-[#09251C] leading-[0.98]">
              Experience the full lifecycle. <br />
              <span className="italic font-normal text-[#F15A24]">Without leaving the page.</span>
            </h2>

            <p className="demo-reveal font-sans text-sm sm:text-base text-[#13251D]/80 leading-relaxed max-w-lg">
              Speak, edit terms, confirm on both sides, approve extra work, record a payment, and
              ask what remains — all inside this live miniature workspace.
            </p>

            {/* Play / Replay / Reset Controls */}
            <div className="demo-reveal flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePlayGuidedDemo}
                className="px-6 py-3.5 rounded-full bg-[#09251C] hover:bg-[#102F25] text-[#F7F5EB] font-sans font-bold text-sm flex items-center space-x-2 shadow-hisaab-md transition-all touch-target"
              >
                <Play className="w-4 h-4 fill-current text-[#F15A24]" />
                <span>{step === 1 ? 'Play Demo' : isAutoPlaying ? 'Playing…' : 'Replay'}</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-3.5 rounded-full bg-[#EEEBDD] hover:bg-[#E2DEC9] border border-[#E2DEC9] text-[#09251C] font-mono text-xs font-semibold flex items-center space-x-1.5 transition-colors touch-target"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>

            {/* Clean 3-Phase Progress Rail (Replaces cluttered 11-pill grid) */}
            <div className="demo-reveal p-4 sm:p-5 rounded-3xl bg-[#EEEBDD] border border-[#E2DEC9] space-y-3.5">
              <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono font-semibold">
                {[
                  { name: 'Create', target: 1 as PlaygroundStep },
                  { name: 'Confirm', target: 5 as PlaygroundStep },
                  { name: 'Track & Ask', target: 8 as PlaygroundStep },
                ].map((phase) => {
                  const isCurrent = activePhase === phase.name;
                  return (
                    <button
                      key={phase.name}
                      type="button"
                      onClick={() => handleManualStepClick(phase.target)}
                      className={`py-2 rounded-xl transition-colors ${
                        isCurrent
                          ? 'bg-[#09251C] text-[#F7F5EB]'
                          : 'bg-[#F7F5EB]/80 text-[#77766E] hover:text-[#09251C]'
                      }`}
                    >
                      {phase.name}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-1">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#F15A24] font-bold block">
                    Step {step} of 11
                  </span>
                  <span className="font-serif text-lg font-bold text-[#09251C]">
                    {STEP_LABELS[step]}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    disabled={step === 1}
                    onClick={() => handleManualStepClick((step - 1) as PlaygroundStep)}
                    aria-label="Previous demo step"
                    className="w-11 h-11 rounded-full bg-[#F7F5EB] border border-[#E2DEC9] flex items-center justify-center text-[#09251C] disabled:opacity-40 touch-target"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={step === 11}
                    onClick={() => handleManualStepClick((step + 1) as PlaygroundStep)}
                    aria-label="Next demo step"
                    className="w-11 h-11 rounded-full bg-[#F7F5EB] border border-[#E2DEC9] flex items-center justify-center text-[#09251C] disabled:opacity-40 touch-target"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-11 gap-1" aria-hidden="true">
                {([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] as PlaygroundStep[]).map((s) => (
                  <div
                    key={s}
                    className={`h-1.5 rounded-full transition-colors ${
                      s <= step ? 'bg-[#F15A24]' : 'bg-[#09251C]/15'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Realistic Interactive Mobile Phone Interface */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-[356px] rounded-[2.25rem] bg-[#09251C] p-2.5 shadow-hisaab-xl border-2 border-[#102F25]">
              <div className="rounded-[1.85rem] bg-[#F7F5EB] text-[#13251D] min-h-[450px] sm:min-h-[520px] flex flex-col justify-between overflow-hidden">
                {/* Phone Top Bar */}
                <div className="px-4 pt-3.5 pb-2.5 bg-[#EEEBDD] border-b border-[#E2DEC9] flex items-center justify-between text-[11px] font-mono">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-5 h-5 rounded-md bg-[#09251C] text-[#F7F5EB] flex items-center justify-center font-serif text-xs font-bold">
                      ह
                    </span>
                    <span className="font-bold text-[#09251C]">Hisaab Bol</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#F7F5EB] border border-[#E2DEC9] text-[10px] text-[#77766E]">
                    {step === 7 || step === 9 ? 'Customer Link' : 'Worker App'}
                  </span>
                </div>

                {/* Screen Content */}
                <div className="flex-1 p-4 sm:p-5 flex flex-col justify-center" aria-live="polite">
                  <AnimatePresence mode="wait">
                    {/* STEP 1: START */}
                    {step === 1 && (
                      <motion.div
                        key="s1"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center space-y-5 my-auto"
                      >
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-widest text-[#F15A24] font-bold">
                            Step 1 · Voice Capture
                          </span>
                          <h3 className="font-serif text-2xl font-bold text-[#09251C] mt-1">
                            Bolkar agreement banayein.
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={handlePlayGuidedDemo}
                          className="w-24 h-24 rounded-full bg-[#F15A24] text-white mx-auto flex flex-col items-center justify-center shadow-glow-orange active:scale-95 transition-transform touch-target"
                        >
                          <Mic className="w-8 h-8 mb-1" />
                          <span className="text-[10px] font-mono uppercase font-bold">Speak</span>
                        </button>
                      </motion.div>
                    )}

                    {/* STEP 2 & 3: VOICE RECORDING & TRANSCRIPT */}
                    {(step === 2 || step === 3) && (
                      <motion.div
                        key="s23"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center space-y-4 my-auto"
                      >
                        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FDF2E9] text-[#B54116] text-xs font-mono font-bold">
                          <span className="w-2 h-2 rounded-full bg-[#F15A24] animate-ping" />
                          <span>{step === 2 ? 'Recording… (Demo)' : 'Live Transcript'}</span>
                        </div>

                        <div className="flex items-center justify-center space-x-1 h-10">
                          {[35, 70, 95, 50, 85, 65, 90, 45, 75].map((h, i) => (
                            <motion.div
                              key={i}
                              animate={{ height: [`${h * 0.3}%`, `${h}%`, `${h * 0.3}%`] }}
                              transition={{ duration: 0.5 + (i % 3) * 0.15, repeat: Infinity }}
                              className="w-1.5 rounded-full bg-[#F15A24]"
                            />
                          ))}
                        </div>

                        <div className="p-4 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] text-left min-h-[96px]">
                          <p className="font-serif text-base italic text-[#09251C]">
                            “{transcript || DEMO_SPEECH}”
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleManualStepClick(4)}
                          className="w-full py-3 rounded-full bg-[#09251C] text-[#F7F5EB] font-mono text-xs font-bold touch-target"
                        >
                          Structure Terms →
                        </button>
                      </motion.div>
                    )}

                    {/* STEP 4: STRUCTURING */}
                    {step === 4 && (
                      <motion.div
                        key="s4"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-3 text-left my-auto"
                      >
                        <span className="text-[10px] font-mono uppercase text-[#F15A24] font-bold block text-center">
                          Step 4 · Structured Fields
                        </span>
                        <div className="space-y-2 text-xs font-mono">
                          <div className="p-3 rounded-xl bg-[#EEEBDD] border border-[#E2DEC9]">
                            Customer: <strong>{customerName}</strong>
                          </div>
                          <div className="p-3 rounded-xl bg-[#EEEBDD] border border-[#E2DEC9]">
                            Scope: <strong>5 Fans, 8 Lights</strong>
                          </div>
                          <div className="p-3 rounded-xl bg-[#EEEBDD] border border-[#E2DEC9] tabular-nums">
                            Labour: <strong>₹{labourAmount}</strong> · Material customer ka
                          </div>
                          <div className="p-3 rounded-xl bg-[#EEEBDD] border border-[#E2DEC9]">
                            Deadline: <strong>{deadline}</strong>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleManualStepClick(5)}
                          className="w-full py-3 rounded-full bg-[#09251C] text-[#F7F5EB] font-mono text-xs font-bold touch-target"
                        >
                          Review & Edit →
                        </button>
                      </motion.div>
                    )}

                    {/* STEP 5 & 6: REVIEW, EDIT & WORKER CONFIRMATION */}
                    {(step === 5 || step === 6) && (
                      <motion.div
                        key="s56"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-3 text-left"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono font-bold uppercase text-[#F15A24]">
                            {step === 5 ? 'Step 5 · Review & Edit' : 'Step 6 · Worker Confirm'}
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsEditing(!isEditing)}
                            className="px-2.5 py-1 rounded-full bg-[#EEEBDD] border border-[#E2DEC9] text-[11px] font-mono font-semibold flex items-center space-x-1"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>{isEditing ? 'Done' : 'Edit'}</span>
                          </button>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] space-y-2 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="font-mono text-[#77766E]">Customer</span>
                            {isEditing ? (
                              <input
                                type="text"
                                value={customerName}
                                onChange={(e) => setCustomerName(e.target.value)}
                                className="w-28 px-2 py-1 rounded bg-[#F7F5EB] border border-[#09251C]/30 text-right font-bold"
                              />
                            ) : (
                              <span className="font-serif text-base font-bold">{customerName}</span>
                            )}
                          </div>
                          <div className="flex justify-between items-center pt-1.5 border-t border-[#E2DEC9]">
                            <span className="font-mono text-[#77766E]">Labour (₹)</span>
                            {isEditing ? (
                              <input
                                type="number"
                                inputMode="numeric"
                                value={labourAmount}
                                onChange={(e) => setLabourAmount(Number(e.target.value) || 0)}
                                className="w-24 px-2 py-1 rounded bg-[#F7F5EB] border border-[#09251C]/30 text-right font-bold"
                              />
                            ) : (
                              <span className="font-serif text-base font-bold tabular-nums">
                                ₹{labourAmount}
                              </span>
                            )}
                          </div>
                          <div className="flex justify-between items-center pt-1.5 border-t border-[#E2DEC9]">
                            <span className="font-mono text-[#77766E]">Deadline</span>
                            {isEditing ? (
                              <input
                                type="text"
                                value={deadline}
                                onChange={(e) => setDeadline(e.target.value)}
                                className="w-24 px-2 py-1 rounded bg-[#F7F5EB] border border-[#09251C]/30 text-right font-bold"
                              />
                            ) : (
                              <span className="font-semibold text-[#F15A24]">{deadline}</span>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            sounds.playSuccess();
                            handleManualStepClick(7);
                          }}
                          className="w-full py-3.5 rounded-full bg-[#09251C] text-[#F7F5EB] font-sans font-bold text-xs flex items-center justify-center space-x-2 touch-target"
                        >
                          <Wrench className="w-3.5 h-3.5 text-[#E6A07A]" />
                          <span>Confirm Worker-Side & Send Link</span>
                        </button>
                      </motion.div>
                    )}

                    {/* STEP 7: CUSTOMER REVIEWS & CONFIRMS */}
                    {step === 7 && (
                      <motion.div
                        key="s7"
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-4 text-left"
                      >
                        <div className="p-2.5 rounded-xl bg-[#FDF2E9] border border-[#E6A07A] text-[11px] font-mono text-[#B54116]">
                          Customer Browser Link · Zero App Install
                        </div>
                        <div className="p-4 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] space-y-1.5 text-xs">
                          <div className="font-serif text-lg font-bold">{customerName}</div>
                          <div className="tabular-nums">5 Fans, 8 Lights · ₹{labourAmount}</div>
                          <div className="text-[#77766E]">Material: Customer ka · {deadline}</div>
                          <div className="text-[#164E3B] font-semibold pt-1">
                            ✓ Worker Confirmed
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            sounds.playSuccess();
                            handleManualStepClick(8);
                          }}
                          className="w-full py-3.5 rounded-full bg-[#164E3B] text-[#F7F5EB] font-sans font-bold text-xs flex items-center justify-center space-x-2 touch-target"
                        >
                          <UserCheck className="w-4 h-4" />
                          <span>Customer Confirm (Hisaab Manzoor)</span>
                        </button>
                      </motion.div>
                    )}

                    {/* STEP 8 & 9: PROPOSE EXTRA WORK & CUSTOMER APPROVAL */}
                    {(step === 8 || step === 9) && (
                      <motion.div
                        key="s89"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-3.5 text-left"
                      >
                        <span className="text-[10px] font-mono font-bold uppercase text-[#F15A24] block">
                          {step === 8 ? 'Step 8 · Propose Additional Work' : 'Step 9 · Amendment Approved'}
                        </span>

                        <div className="p-3 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] text-xs font-mono tabular-nums">
                          Original Agreement (v1.0): <strong>₹{labourAmount}</strong>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-[#F7F5EB] border-2 border-[#F15A24]/50 space-y-1.5 text-xs">
                          <div className="flex justify-between font-mono font-bold">
                            <span className="text-[#F15A24]">4 Extra Sockets</span>
                            <span className="tabular-nums">+ ₹400</span>
                          </div>
                          <div className="text-[11px] font-mono text-[#77766E]">
                            {amendmentApproved ? 'APPROVED BY CUSTOMER ✓' : 'PENDING CUSTOMER APPROVAL'}
                          </div>
                        </div>

                        {!amendmentApproved ? (
                          <button
                            type="button"
                            onClick={() => {
                              setAmendmentApproved(true);
                              sounds.playSuccess();
                              setStep(9);
                            }}
                            className="w-full py-3.5 rounded-full bg-[#164E3B] text-[#F7F5EB] font-mono text-xs font-bold flex items-center justify-center space-x-1.5 touch-target"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Customer Approve (+₹400)</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleManualStepClick(10)}
                            className="w-full py-3.5 rounded-full bg-[#09251C] text-[#F7F5EB] font-mono text-xs font-bold flex items-center justify-center space-x-1.5 touch-target tabular-nums"
                          >
                            <span>New Total: ₹{totalLabour} · Record Payment →</span>
                          </button>
                        )}
                      </motion.div>
                    )}

                    {/* STEP 10: RECORD PAYMENT */}
                    {step === 10 && (
                      <motion.div
                        key="s10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="space-y-4 text-left"
                      >
                        <span className="text-[10px] font-mono font-bold uppercase text-[#F15A24] block">
                          Step 10 · Payment Record
                        </span>

                        <div className="p-4 rounded-2xl bg-[#09251C] text-[#F7F5EB] space-y-2 text-xs font-mono tabular-nums">
                          <div className="flex justify-between">
                            <span className="text-[#E6A07A]">Total Confirmed:</span>
                            <span>₹{totalLabour}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-[#E6A07A]">Recorded Paid:</span>
                            <span className="text-[#6BC59A]">₹{totalPaid}</span>
                          </div>
                          <div className="flex justify-between pt-2 border-t border-[#102F25] text-sm font-bold">
                            <span>Balance Remaining:</span>
                            <span className="text-[#F15A24]">₹{remainingBalance}</span>
                          </div>
                        </div>

                        {!paymentRecorded ? (
                          <button
                            type="button"
                            onClick={() => {
                              setPaymentRecorded(true);
                              sounds.playSuccess();
                            }}
                            className="w-full py-3.5 rounded-full bg-[#F15A24] text-white font-mono text-xs font-bold flex items-center justify-center space-x-1.5 touch-target"
                          >
                            <IndianRupee className="w-3.5 h-3.5" />
                            <span>Record ₹1,000 Payment</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleManualStepClick(11)}
                            className="w-full py-3.5 rounded-full bg-[#09251C] text-[#F7F5EB] font-mono text-xs font-bold flex items-center justify-center space-x-1.5 touch-target"
                          >
                            <span>Ask What Remains →</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </motion.div>
                    )}

                    {/* STEP 11: ASK WHAT REMAINS */}
                    {step === 11 && (
                      <motion.div
                        key="s11"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-3 text-left"
                      >
                        <div className="flex items-center space-x-1.5 text-[10px] font-mono font-bold uppercase text-[#F15A24]">
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>Step 11 · Ask What Remains</span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {[
                            { id: 'balance', label: 'Kitna baaki?' },
                            { id: 'extra', label: 'Extra kaam?' },
                            { id: 'material', label: 'Material?' },
                          ].map((q) => (
                            <button
                              key={q.id}
                              type="button"
                              onClick={() => setQaQuery(q.id as 'balance' | 'extra' | 'material')}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold ${
                                qaQuery === q.id
                                  ? 'bg-[#09251C] text-[#F7F5EB]'
                                  : 'bg-[#EEEBDD] text-[#09251C]'
                              }`}
                            >
                              {q.label}
                            </button>
                          ))}
                        </div>

                        <div className="p-4 rounded-2xl bg-[#EEEBDD] border border-[#E2DEC9] space-y-1.5">
                          <span className="text-[10px] font-mono uppercase text-[#77766E] block">
                            Answer from Playground Record
                          </span>
                          <p className="font-serif text-base font-bold text-[#09251C] tabular-nums">
                            {qaQuery === 'balance' &&
                              `${customerName} ke total ₹${totalLabour} mein se ₹${totalPaid} mila hai. Abhi ₹${remainingBalance} baaki hain.`}
                            {qaQuery === 'extra' &&
                              (amendmentApproved
                                ? '4 extra sockets (+₹400) customer ne approve kiye the.'
                                : 'Extra kaam abhi approve nahi hua.')}
                            {qaQuery === 'material' && 'Material customer (Sharma Ji) ka hai.'}
                          </p>
                        </div>

                        <div className="flex items-center justify-center space-x-1.5 text-[11px] font-mono text-[#164E3B] font-semibold pt-1">
                          <ShieldCheck className="w-4 h-4" />
                          <span>Full 11-Step Journey Complete</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Realistic Phone Bottom Navigation Bar */}
                <div className="px-4 py-2 bg-[#EEEBDD] border-t border-[#E2DEC9] grid grid-cols-4 items-center text-[9px] font-mono text-[#77766E]">
                  <button
                    type="button"
                    onClick={() => handleManualStepClick(1)}
                    className={`flex flex-col items-center py-1 ${
                      step <= 4 ? 'text-[#09251C] font-bold' : ''
                    }`}
                  >
                    <Home className="w-3.5 h-3.5 mb-0.5" />
                    <span>Home</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleManualStepClick(5)}
                    className={`flex flex-col items-center py-1 ${
                      step >= 5 && step <= 9 ? 'text-[#09251C] font-bold' : ''
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 mb-0.5" />
                    <span>Deed</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleManualStepClick(10)}
                    className={`flex flex-col items-center py-1 ${
                      step === 10 ? 'text-[#09251C] font-bold' : ''
                    }`}
                  >
                    <IndianRupee className="w-3.5 h-3.5 mb-0.5" />
                    <span>Payments</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleManualStepClick(11)}
                    className={`flex flex-col items-center py-1 ${
                      step === 11 ? 'text-[#09251C] font-bold' : ''
                    }`}
                  >
                    <HelpCircle className="w-3.5 h-3.5 mb-0.5" />
                    <span>Ask</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
