// Screen 3: Elegant Digital Agreement Deed & Targeted Voice Correction
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR } from '../../utils/currency';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  Check,
  Mic,
  Edit3,
  Share2,
  Calendar,
  AlertCircle,
  Sparkles,
  ArrowLeft,
  Copy,
  CheckCircle2,
  ExternalLink,
  History,
  ShieldCheck,
  Award,
} from 'lucide-react';

export const AgreementReviewScreen: React.FC = () => {
  const {
    activeJob,
    navigate,
    workerConfirmAgreement,
    correctAgreementByVoice,
    setIsCustomerView,
    speakText,
    stopSpeaking,
    isSpeaking,
  } = useApp();

  const [isVoiceCorrecting, setIsVoiceCorrecting] = useState(false);
  const [correctionInput, setCorrectionInput] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [lastCorrectedField, setLastCorrectedField] = useState<string | null>(null);

  if (!activeJob) {
    return (
      <div className="max-w-2xl mx-auto p-12 text-center">
        <p className="text-stone-500 font-sans text-sm">Koi agreement select nahi hai.</p>
        <button
          onClick={() => navigate('home')}
          className="mt-4 px-5 py-2.5 bg-ink-900 text-paper-light rounded-full text-xs font-mono"
        >
          Return to Ledger
        </button>
      </div>
    );
  }

  const currentVer = activeJob.versions[activeJob.currentVersionIndex] || activeJob.versions[0];
  const isWorkerConfirmed = !!currentVer.workerConfirmedAt;
  const isCustomerConfirmed = !!currentVer.customerConfirmedAt;
  const isBothConfirmed = isWorkerConfirmed && isCustomerConfirmed;

  const itemsSpoken = currentVer.workItems
    .map(i => `${i.quantity} ${i.unit || i.description}`)
    .join(' aur ');
  const remainingPaise = Math.max(0, currentVer.labourPaise - currentVer.advancePaise);

  const readBackText = `${itemsSpoken} lagane hain. Labour ${formatINR(
    currentVer.labourPaise
  )} hai, material alag hai. ${formatINR(
    currentVer.advancePaise
  )} advance mila hai, labour ke ${formatINR(
    remainingPaise
  )} baaki hain. Kaam ${currentVer.completionDateDisplay} tak complete karna hai. Kya yeh sahi hai?`;

  const handleReadAloud = () => {
    speakText(readBackText);
  };

  const handleApplyVoiceCorrection = (speech: string) => {
    setIsVoiceCorrecting(false);
    const { changedField, readBackText: revisedSpeech } = correctAgreementByVoice(
      activeJob.id,
      speech
    );
    setLastCorrectedField(changedField);
    speakText(revisedSpeech);
  };

  const handleCopyShareLink = () => {
    const url = `${window.location.origin}/#customer-review/${activeJob.shareToken}`;
    navigator.clipboard?.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 pb-32">
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('home')}
          className="flex items-center space-x-1.5 text-xs font-mono font-medium text-stone-600 hover:text-ink-900 bg-paper-light px-3.5 py-1.5 rounded-full border border-paper-border shadow-paper-sm transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Ledger</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigate('timeline')}
            className="flex items-center space-x-1.5 text-xs font-mono font-medium px-3.5 py-1.5 rounded-full bg-paper-soft hover:bg-paper-subtle text-ink-800 transition-colors border border-paper-border"
          >
            <History className="w-3.5 h-3.5 text-stone-500" />
            <span>Audit History</span>
          </button>
        </div>
      </div>

      {/* CONFIRMATION STATUS BADGE BANNER */}
      <div className="mb-6">
        {isBothConfirmed ? (
          <div className="p-4 rounded-3xl bg-emerald-50 border border-emerald-300 text-emerald-950 flex items-center justify-between shadow-paper-sm">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold">Both Confirmed (Dono taraf se manzoor)</h4>
                <p className="text-xs font-sans text-emerald-800">
                  Worker & Customer independently confirmed agreement v{currentVer.versionNumber}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono font-bold px-3 py-1 rounded-full bg-emerald-200 text-emerald-900">
              Active Deed
            </span>
          </div>
        ) : isWorkerConfirmed ? (
          <div className="p-4 rounded-3xl bg-amber-50 border border-amber-300 text-amber-950 flex items-center justify-between shadow-paper-sm">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-bold">Awaiting Customer Confirmation</h4>
                <p className="text-xs font-sans text-amber-800">
                  Electrician Rajesh confirmed. Shareable review link active for {activeJob.customerName}.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsCustomerView(true);
                navigate('customer_review');
              }}
              className="px-3.5 py-1.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-mono text-xs font-bold flex items-center space-x-1.5 shadow-sm"
            >
              <span>Customer View</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="p-4 rounded-3xl bg-blue-50 border border-blue-200 text-blue-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-paper-sm">
            <div className="flex items-center space-x-3">
              <AlertCircle className="w-5 h-5 text-blue-600 shrink-0" />
              <div>
                <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-blue-900">
                  Awaiting Worker Confirmation
                </h4>
                <p className="text-xs text-blue-800 mt-0.5">
                  Spoken terms extracted. Tap "Sahi Hai" to confirm agreement deed.
                </p>
              </div>
            </div>
            <button
              onClick={() => workerConfirmAgreement(activeJob.id)}
              className="w-full sm:w-auto px-4 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs font-bold flex items-center justify-center space-x-1.5 shrink-0 touch-target shadow-paper-sm active:scale-95"
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
              <span>Sahi Hai (Confirm)</span>
            </button>
          </div>
        )}
      </div>

      {/* SPOKEN READ-BACK AUDIO CARD */}
      <div className="p-5 sm:p-6 rounded-3xl bg-ink-900 text-paper-light border border-ink-800 shadow-paper-lg mb-6 relative overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-saffron-500/20 text-saffron-400 flex items-center justify-center">
              <Volume2 className="w-4 h-4" />
            </div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-saffron-400">
              Spoken Agreement Read-Back (Hinglish TTS)
            </span>
          </div>

          <button
            onClick={isSpeaking ? stopSpeaking : handleReadAloud}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center space-x-1.5 transition-all shadow-paper-sm ${
              isSpeaking
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-paper-light hover:bg-paper-soft text-ink-900'
            }`}
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>Rokein</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-saffron-600" />
                <span>Sunen (Play)</span>
              </>
            )}
          </button>
        </div>

        <p className="font-serif text-base sm:text-lg text-paper-light leading-relaxed italic">
          "{readBackText}"
        </p>

        {isSpeaking && (
          <div className="flex items-center space-x-1.5 mt-3 pt-3 border-t border-ink-800 text-xs font-mono text-saffron-400">
            <div className="h-2 w-1 bg-saffron-400 rounded-full animate-bounce" />
            <div className="h-4 w-1 bg-saffron-400 rounded-full animate-bounce [animation-delay:0.1s]" />
            <div className="h-3 w-1 bg-saffron-400 rounded-full animate-bounce [animation-delay:0.2s]" />
            <div className="h-5 w-1 bg-saffron-400 rounded-full animate-bounce [animation-delay:0.15s]" />
            <span className="ml-2 font-medium">Synthesizing natural Indian speech...</span>
          </div>
        )}
      </div>

      {/* THE DIGITAL WORK AGREEMENT DEED (EDITORIAL ARTIFACT) */}
      <div className="rounded-3xl bg-paper-light border border-paper-border shadow-paper-lg p-6 sm:p-10 relative overflow-hidden mb-6">
        {/* Fine ornamental watermark */}
        <div className="absolute right-6 top-6 text-stone-200/40 select-none pointer-events-none font-serif text-8xl font-bold">
          ह
        </div>

        {/* Deed Header */}
        <div className="border-b border-paper-border pb-6 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-stone-400 uppercase tracking-widest mb-1">
              <Award className="w-3.5 h-3.5 text-saffron-500" />
              <span>Independent Trade Agreement Record</span>
            </div>
            <h2 className="font-serif text-3xl font-bold text-ink-950">
              Grahak: {activeJob.customerName}
            </h2>
            <p className="text-xs text-stone-500 font-mono mt-0.5">
              Work Location: Delhi-NCR • Electrician: Rajesh Kumar
            </p>
          </div>

          <div className="text-right">
            <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">
              Version Identifier
            </span>
            <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-paper-soft text-ink-800 border border-paper-border">
              v{currentVer.versionNumber}.0
            </span>
          </div>
        </div>

        {/* SCOPE OF WORK WITH TARGETED CORRECTION HIGHLIGHT */}
        <div className="mb-6">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400 block mb-3">
            Tay Hua Kaam (Scope of Work):
          </span>
          <div className="space-y-2.5">
            {currentVer.workItems.map(item => {
              const isCorrected = item.wasCorrected || lastCorrectedField === 'fans';

              return (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-2xl flex items-center justify-between border transition-all ${
                    isCorrected
                      ? 'bg-saffron-50/80 border-saffron-300 ring-2 ring-saffron-200/80'
                      : 'bg-paper-soft border-paper-border'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-xl bg-ink-900 text-paper-light flex items-center justify-center font-mono font-bold text-sm">
                      {item.quantity}
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-ink-900 text-sm">
                        {item.description}
                      </h4>
                      <p className="text-xs text-stone-500">
                        {item.quantity} {item.unit || 'units'} installation
                      </p>
                    </div>
                  </div>

                  {isCorrected && (
                    <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-saffron-200 text-saffron-900 flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-saffron-700" />
                      <span>Voice Corrected</span>
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* FINANCIAL TRANSPARENCY CARD (DARK INK CONTRAST) */}
        <div className="p-6 rounded-2xl bg-ink-900 text-paper-light shadow-inner mb-6 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-ink-800 text-xs">
            <span className="text-stone-300">Labour Charge (Agreed Total)</span>
            <span className="font-serif text-2xl font-bold text-paper-light">
              {formatINR(currentVer.labourPaise)}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-ink-800 text-xs">
            <div>
              <span className="text-stone-300 font-medium block">Material Arrangement</span>
              <span className="text-[11px] text-stone-400">
                {currentVer.materialCondition === 'charged_separately'
                  ? 'Material charged separately as per bill (Not in labour)'
                  : 'Material included in labour charges'}
              </span>
            </div>
            <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-ink-800 text-saffron-300 border border-ink-700">
              {currentVer.materialCondition === 'charged_separately' ? 'Alag Se' : 'Included'}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-ink-800 text-xs">
            <span className="text-stone-300">Advance Received (Token Mila)</span>
            <span className="font-mono text-sm font-bold text-emerald-400">
              {formatINR(currentVer.advancePaise)}
            </span>
          </div>

          <div className="flex items-center justify-between pt-3">
            <div>
              <span className="text-xs font-mono font-bold text-saffron-400 uppercase tracking-wider block">
                Outstanding Labour Balance
              </span>
              <span className="text-[11px] text-stone-400">Due upon completion</span>
            </div>
            <span className="font-serif text-3xl font-bold text-saffron-400">
              {formatINR(remainingPaise)}
            </span>
          </div>
        </div>

        {/* Completion Deadline */}
        <div className="p-4 rounded-2xl bg-paper-soft border border-paper-border flex items-center justify-between text-xs mb-8">
          <div className="flex items-center space-x-2.5">
            <Calendar className="w-4 h-4 text-saffron-600" />
            <div>
              <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">
                Completion Deadline (Asia/Kolkata)
              </span>
              <span className="font-sans font-bold text-ink-950 text-sm">
                {currentVer.completionDateDisplay}
              </span>
            </div>
          </div>
          <span className="text-[11px] font-mono font-medium text-stone-500 bg-paper-light px-2.5 py-1 rounded-lg border border-paper-border">
            IST Kolkata
          </span>
        </div>

        {/* 3 PRIMARY ACTIONS: [Confirm (Sahi Hai)] [Bolkar Sudhaarein] [Edit] */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {/* Action 1: Confirm */}
          <button
            onClick={() => workerConfirmAgreement(activeJob.id)}
            disabled={isWorkerConfirmed}
            className={`py-3.5 px-4 rounded-full text-xs font-mono font-bold flex items-center justify-center space-x-2 transition-all shadow-paper-sm ${
              isWorkerConfirmed
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 cursor-default'
                : 'bg-emerald-700 hover:bg-emerald-600 text-white active:scale-95'
            }`}
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>{isWorkerConfirmed ? 'Worker Confirmed ✓' : 'Sahi Hai (Confirm)'}</span>
          </button>

          {/* Action 2: Bolkar Sudhaarein */}
          <button
            onClick={() => setIsVoiceCorrecting(true)}
            className="py-3.5 px-4 rounded-full text-xs font-mono font-bold bg-saffron-500 hover:bg-saffron-400 text-white shadow-paper-sm flex items-center justify-center space-x-1.5 transition-all active:scale-95"
          >
            <Mic className="w-4 h-4" />
            <span>Bolkar Sudhaarein</span>
          </button>

          {/* Action 3: Edit */}
          <button
            onClick={() => setIsVoiceCorrecting(true)}
            className="py-3.5 px-4 rounded-full text-xs font-mono font-medium bg-paper-soft hover:bg-stone-200 text-ink-800 border border-paper-border flex items-center justify-center space-x-1.5 transition-all"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Terms</span>
          </button>
        </div>
      </div>

      {/* VOICE CORRECTION MODAL */}
      <AnimatePresence>
        {isVoiceCorrecting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink-950/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-paper-light rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-paper-border text-left"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-saffron-100 text-saffron-700 flex items-center justify-center">
                    <Mic className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-ink-950">
                    Bolkar Sudhaarein (Correction)
                  </h3>
                </div>
                <button
                  onClick={() => setIsVoiceCorrecting(false)}
                  className="text-stone-400 hover:text-ink-900 font-bold"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-stone-600 mb-4 leading-relaxed font-sans">
                Sirf wahi item badlega jiska naam aap bolenge. Baaki labour, dates, aur advance
                surakshit rahenge.
              </p>

              {/* Quick Sample Voice Correction Chips */}
              <div className="space-y-2 mb-4">
                <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">
                  Tap to Test Spoken Correction:
                </span>
                <button
                  onClick={() => handleApplyVoiceCorrection('Nahi, teen nahi chaar fans.')}
                  className="w-full p-3 rounded-2xl bg-saffron-50 hover:bg-saffron-100/70 border border-saffron-200 text-left transition-all flex items-center justify-between"
                >
                  <span className="font-serif text-sm font-bold text-saffron-950">
                    "Nahi, teen nahi chaar fans."
                  </span>
                  <span className="text-[10px] font-mono text-saffron-700 bg-saffron-200 px-2 py-0.5 rounded-full font-bold">
                    Fans 3 → 4
                  </span>
                </button>

                <button
                  onClick={() => handleApplyVoiceCorrection('Labour teen hazaar hoga.')}
                  className="w-full p-3 rounded-2xl bg-paper-soft hover:bg-stone-200 border border-paper-border text-left transition-all flex items-center justify-between"
                >
                  <span className="font-serif text-sm font-bold text-ink-900">
                    "Labour teen hazaar hoga."
                  </span>
                  <span className="text-[10px] font-mono text-stone-600 bg-stone-200 px-2 py-0.5 rounded-full font-bold">
                    Labour ₹3,000
                  </span>
                </button>
              </div>

              {/* Text Input */}
              <div className="mb-4">
                <input
                  type="text"
                  value={correctionInput}
                  onChange={e => setCorrectionInput(e.target.value)}
                  placeholder="e.g. chaar fans lagane hain"
                  className="w-full p-3 text-xs font-sans rounded-2xl bg-paper-soft border border-paper-border focus:outline-none focus:ring-2 focus:ring-saffron-500"
                />
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    if (correctionInput.trim()) {
                      handleApplyVoiceCorrection(correctionInput);
                    }
                  }}
                  className="flex-1 py-2.5 rounded-full bg-saffron-500 hover:bg-saffron-400 text-white font-mono text-xs font-bold shadow-paper-sm"
                >
                  Apply Correction
                </button>
                <button
                  onClick={() => setIsVoiceCorrecting(false)}
                  className="px-4 py-2.5 rounded-full bg-paper-soft text-ink-800 font-mono text-xs font-medium"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SHAREABLE CUSTOMER LINK CARD (When worker confirmed) */}
      {isWorkerConfirmed && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 sm:p-6 rounded-3xl bg-paper-light border border-paper-border shadow-paper-md"
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Share2 className="w-4 h-4 text-emerald-600" />
              <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-ink-900">
                Shareable Customer Review Link
              </h4>
            </div>
            <span className="text-[11px] font-mono text-stone-400">
              No application installation required
            </span>
          </div>

          <div className="p-2.5 rounded-2xl bg-paper-soft border border-paper-border text-xs font-mono text-stone-600 mb-3 truncate">
            {window.location.origin}/#customer-review/{activeJob.shareToken}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2">
            <button
              onClick={handleCopyShareLink}
              className="w-full sm:flex-1 py-3 rounded-full bg-ink-900 hover:bg-ink-850 text-paper-light text-xs font-mono font-bold flex items-center justify-center space-x-1.5 shadow-paper-sm transition-all"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Link Copied to Clipboard!' : 'Copy Review Link'}</span>
            </button>

            <button
              onClick={() => {
                setIsCustomerView(true);
                navigate('customer_review');
              }}
              className="w-full sm:flex-1 py-3 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-mono font-bold flex items-center justify-center space-x-1.5 shadow-paper-sm transition-all"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Switch to Customer View (Demo)</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};
