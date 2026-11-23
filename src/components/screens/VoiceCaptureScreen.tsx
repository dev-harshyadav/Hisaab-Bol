// Screen 2: Voice Capture for Hisaab Bol
import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { extractAgreementFromVoice } from '../../utils/nlpParser';
import { speechService } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';
import { ExtractionResult, AmbiguityPrompt } from '../../types/agreement';
import {
  Mic,
  Square,
  RotateCcw,
  Sparkles,
  ArrowLeft,
  Volume2,
  FileText,
  AlertCircle,
  CheckCircle2,
  HelpCircle,
  Keyboard,
  Radio,
} from 'lucide-react';

const SAMPLE_VOICE_SCENARIOS = [
  {
    id: 'sharma-ji-primary',
    label: '⚡ Sharma ji (Delhi-NCR Standard)',
    speech:
      'Sharma ji ke ghar aath lights aur teen fans lagane hain. Labour dhai hazaar. Material alag. Sunday tak. Paanch sau advance mila.',
    desc: '8 lights, 3 fans, ₹2,500 labour, material separate, Sunday deadline, ₹500 advance.',
  },
  {
    id: 'gupta-ji-alt',
    label: '🔧 Verma ji (With Ambiguous Amount)',
    speech:
      'Verma sahab ke ghar 6 panel lights aur do fans lagane hain. Dedh hazaar ya dhai hazaar tai karenge. Material alag se. Kal shaam tak.',
    desc: 'Triggers amount ambiguity resolution prompt.',
  },
  {
    id: 'material-undecided',
    label: '📦 Pooja ji (Material Unspecified)',
    speech:
      'Pooja ji ke ghar char lights aur ek fan lagana hai. Labour ek hazaar. Sunday tak. Paanch sau advance mila.',
    desc: 'Triggers material condition ambiguity prompt.',
  },
];

export const VoiceCaptureScreen: React.FC = () => {
  const { createJobFromExtraction, navigate } = useApp();

  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [transcript, setTranscript] = useState('');
  const [isSimulated, setIsSimulated] = useState(false);
  const [mode, setMode] = useState<'voice' | 'text'>('voice');
  const [textInput, setTextInput] = useState('');
  const [extractedData, setExtractedData] = useState<ExtractionResult | null>(null);
  const [activeAmbiguity, setActiveAmbiguity] = useState<AmbiguityPrompt | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const timerRef = useRef<any>(null);

  // Clean up recording on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      speechService.stopListening();
    };
  }, []);

  // Timer while recording
  useEffect(() => {
    if (isRecording) {
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds(sec => sec + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording]);

  const formatTimer = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  /**
   * Start live microphone recording - NEVER starts automatically!
   */
  const handleStartRecording = () => {
    setErrorMsg(null);
    setTranscript('');
    setExtractedData(null);
    setIsSimulated(false);
    sounds.playMicStart();

    const success = speechService.startListening(
      result => {
        setTranscript(result.transcript);
      },
      err => {
        console.warn('Speech recognition error:', err);
        setErrorMsg('Microphone unavailable or speech recognition error. You can try a Sample Voice Scenario or Text Fallback.');
        setIsRecording(false);
        sounds.playMicStop();
      },
      () => {
        setIsRecording(false);
        sounds.playMicStop();
      }
    );

    if (success) {
      setIsRecording(true);
    }
  };

  /**
   * Stop recording and process NLP extraction
   */
  const handleStopRecording = () => {
    sounds.playMicStop();
    speechService.stopListening();
    setIsRecording(false);

    if (transcript.trim().length > 0) {
      processTranscript(transcript);
    } else {
      setErrorMsg('Awaaz saaf nahi aayi. Kripya dobara boliye ya Sample Scenario chunein.');
    }
  };

  /**
   * Use a sample voice scenario (Honest demonstration mode)
   */
  const handleSampleScenario = (sample: (typeof SAMPLE_VOICE_SCENARIOS)[0]) => {
    sounds.playMicStart();
    setIsSimulated(true);
    setErrorMsg(null);
    setTranscript('');
    setIsRecording(true);

    // Realistic typing / speech simulation
    let charIndex = 0;
    const interval = setInterval(() => {
      charIndex += 4;
      setTranscript(sample.speech.slice(0, charIndex));
      if (charIndex >= sample.speech.length) {
        clearInterval(interval);
        setIsRecording(false);
        sounds.playMicStop();
        processTranscript(sample.speech);
      }
    }, 40);
  };

  /**
   * Runs NLP extraction on the transcript
   */
  const processTranscript = (text: string) => {
    const result = extractAgreementFromVoice(text);
    setExtractedData(result);

    // If ambiguities detected, surface the first one
    if (result.ambiguities && result.ambiguities.length > 0) {
      setActiveAmbiguity(result.ambiguities[0]);
    } else {
      setActiveAmbiguity(null);
    }
  };

  /**
   * Resolve an ambiguity choice
   */
  const handleResolveAmbiguity = (value: any) => {
    if (!extractedData || !activeAmbiguity) return;

    const updated = { ...extractedData };
    if (activeAmbiguity.targetField === 'labourPaise') {
      updated.labourPaise = value;
    } else if (activeAmbiguity.targetField === 'materialCondition') {
      updated.materialCondition = value;
    }

    setExtractedData(updated);
    setActiveAmbiguity(null);
    sounds.playUpdate();
  };

  /**
   * Proceed to Agreement Review Screen
   */
  const handleProceedToReview = () => {
    if (!extractedData) return;
    const newJob = createJobFromExtraction(extractedData);
    navigate('agreement_review');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-5 pb-24">
      {/* Top Header & Back */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={() => navigate('home')}
          className="flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setMode(mode === 'voice' ? 'text' : 'voice')}
            className="flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          >
            {mode === 'voice' ? (
              <>
                <Keyboard className="w-3.5 h-3.5" />
                <span>Text Fallback</span>
              </>
            ) : (
              <>
                <Mic className="w-3.5 h-3.5 text-orange-600" />
                <span>Voice Mode</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Microphone Interaction Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm text-center relative overflow-hidden mb-6">
        {/* Soft background ambient gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-orange-50/50 via-transparent to-amber-50/30 pointer-events-none" />

        {/* Status Badge */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 mb-6">
          {isRecording ? (
            <>
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <span className="text-red-700 font-bold">
                Sun rahe hain... ({formatTimer(recordingSeconds)})
              </span>
            </>
          ) : (
            <>
              <Radio className="w-3.5 h-3.5 text-orange-600" />
              <span>Tap mic to speak agreement terms</span>
            </>
          )}
        </div>

        {mode === 'voice' ? (
          /* Large Tactile Microphone Button */
          <div className="flex flex-col items-center justify-center my-4">
            <div className="relative">
              {/* Animated pulsating ripples while listening */}
              {isRecording && (
                <>
                  <div className="absolute inset-0 rounded-full bg-orange-500/20 animate-ping" />
                  <div className="absolute -inset-4 rounded-full bg-orange-500/10 animate-pulse" />
                </>
              )}

              <button
                onClick={isRecording ? handleStopRecording : handleStartRecording}
                className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center shadow-xl transition-all transform active:scale-95 ${
                  isRecording
                    ? 'bg-gradient-to-b from-red-500 to-rose-600 text-white ring-8 ring-red-100 animate-pulse'
                    : 'bg-gradient-to-b from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white ring-8 ring-orange-100/70 hover:shadow-2xl'
                }`}
                title={isRecording ? 'Tap to stop recording' : 'Tap to start recording'}
              >
                {isRecording ? (
                  <>
                    <Square className="w-10 h-10 fill-current mb-1" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider">
                      Rokein
                    </span>
                  </>
                ) : (
                  <>
                    <Mic className="w-11 h-11 mb-1" />
                    <span className="text-[11px] font-extrabold uppercase tracking-wider">
                      Boliye
                    </span>
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-slate-500 mt-4 max-w-xs">
              {isRecording
                ? 'Spoken Hindi, Hinglish, ya English mein bolte rahiye...'
                : 'Click mic once to start. Speak customer name, work, labour, materials, deadline, and advance.'}
            </p>
          </div>
        ) : (
          /* Text Fallback Input */
          <div className="my-4 text-left">
            <label className="text-xs font-bold text-slate-700 block mb-2">
              Agreement Text Input (Fallback):
            </label>
            <textarea
              rows={3}
              value={textInput}
              onChange={e => setTextInput(e.target.value)}
              placeholder="e.g. Sharma ji ke ghar aath lights aur teen fans lagane hain. Labour dhai hazaar..."
              className="w-full p-3 text-sm rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:outline-none"
            />
            <button
              onClick={() => {
                if (textInput.trim()) {
                  setTranscript(textInput);
                  processTranscript(textInput);
                }
              }}
              className="mt-2.5 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl shadow-sm"
            >
              Process Text
            </button>
          </div>
        )}

        {/* Live / Simulated Badge */}
        {transcript && (
          <div className="mt-2">
            <span
              className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full ${
                isSimulated
                  ? 'bg-amber-100 text-amber-900 border border-amber-300'
                  : 'bg-emerald-100 text-emerald-900 border border-emerald-300'
              }`}
            >
              {isSimulated ? 'Sample Voice Scenario (Demo Mode)' : 'Live Microphone Captured'}
            </span>
          </div>
        )}

        {/* Transcript Preview Box */}
        {transcript && (
          <div className="mt-5 text-left bg-slate-50 rounded-2xl p-4 border border-slate-200">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
              Spoken Transcript:
            </span>
            <p className="text-sm font-medium text-slate-800 leading-relaxed italic">
              "{transcript}"
            </p>
          </div>
        )}

        {/* Error message */}
        {errorMsg && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-left text-xs text-red-700 flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{errorMsg}</p>
              <p className="text-[11px] text-red-600 mt-0.5">
                Tip: Try one of the 1-click Sample Voice Scenarios below to experience the workflow.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Ambiguity Resolution Modal / Banner if detected */}
      {activeAmbiguity && (
        <div className="bg-amber-50 rounded-2xl p-5 border-2 border-amber-300 mb-6 shadow-md animate-pulseSlow">
          <div className="flex items-center space-x-2 mb-2 text-amber-900 font-bold text-sm">
            <HelpCircle className="w-5 h-5 text-amber-600" />
            <span>Spoken Ambiguity Detected — Focused Follow-up:</span>
          </div>
          <p className="text-base font-extrabold text-amber-950 mb-3">
            "{activeAmbiguity.question}"
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {activeAmbiguity.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => handleResolveAmbiguity(opt.value)}
                className="px-4 py-2.5 bg-white hover:bg-amber-100 border border-amber-300 rounded-xl text-xs font-bold text-amber-900 text-left transition-colors shadow-sm"
              >
                ✓ {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Extracted Structured Information Preview */}
      {extractedData && !activeAmbiguity && (
        <div className="bg-gradient-to-br from-emerald-50/80 to-white rounded-3xl p-6 border border-emerald-200 shadow-sm mb-6 animate-fadeIn">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h3 className="font-extrabold text-slate-900 text-base">
                Extracted Agreement Terms
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
              Ready for Review
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs mb-5">
            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Grahak
              </span>
              <span className="font-bold text-slate-900 text-sm">{extractedData.customerName}</span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Kaam (Work)
              </span>
              <span className="font-bold text-slate-900 text-sm">
                {extractedData.workItems.map(i => `${i.quantity} ${i.unit || i.description}`).join(', ')}
              </span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Labour Charge
              </span>
              <span className="font-bold text-slate-900 text-sm">
                ₹{extractedData.labourPaise / 100}
              </span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Material Condition
              </span>
              <span className="font-bold text-slate-900 text-sm">
                {extractedData.materialCondition === 'charged_separately'
                  ? 'Charged Separately'
                  : 'Included'}
              </span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Advance Mila
              </span>
              <span className="font-bold text-emerald-700 text-sm">
                ₹{extractedData.advancePaise / 100}
              </span>
            </div>

            <div className="bg-white p-3 rounded-xl border border-slate-200">
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Deadline (Kolkata)
              </span>
              <span className="font-bold text-slate-900 text-sm">
                {extractedData.completionDateDisplay}
              </span>
            </div>
          </div>

          <button
            onClick={handleProceedToReview}
            className="w-full py-3.5 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-extrabold text-sm rounded-xl shadow-touch flex items-center justify-center space-x-2"
          >
            <span>Proceed to Agreement Review (Sahi Hai)</span>
            <FileText className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 1-Tap Sample Voice Scenarios (For instant testing / Judge exploration) */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
        <div className="flex items-center space-x-2 mb-3">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Quick Spoken Voice Scenarios (Delhi-NCR Realistic Inputs)
          </h4>
        </div>
        <div className="space-y-2">
          {SAMPLE_VOICE_SCENARIOS.map(scenario => (
            <button
              key={scenario.id}
              onClick={() => handleSampleScenario(scenario)}
              className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-orange-300 hover:bg-orange-50/50 transition-all text-xs group"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 group-hover:text-orange-900">
                  {scenario.label}
                </span>
                <span className="text-[10px] font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded-full">
                  Tap to Speak
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-1 font-mono italic">
                "{scenario.speech}"
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
