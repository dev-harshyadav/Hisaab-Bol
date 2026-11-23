// Screen 4: Mobile-First Customer Review Experience (Clean, Dignified, No-Install)
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR, calculateJobFinancials } from '../../utils/currency';
import { formatISTDateTime } from '../../utils/date';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Check,
  Volume2,
  VolumeX,
  MessageSquare,
  HelpCircle,
  Calendar,
  ThumbsUp,
  Wrench,
  Sparkles,
} from 'lucide-react';

export const CustomerReviewScreen: React.FC = () => {
  const {
    activeJob,
    customerConfirmAgreement,
    customerRequestCorrection,
    approveAdditionalWork,
    rejectAdditionalWork,
    navigate,
    enterWorkspace,
    setIsCustomerView,
    speakText,
    stopSpeaking,
    isSpeaking,
  } = useApp();

  const [correctionMsg, setCorrectionMsg] = useState('');
  const [isRequestingCorrection, setIsRequestingCorrection] = useState(false);
  const [isAskingQuestion, setIsAskingQuestion] = useState(false);
  const [questionAnswer, setQuestionAnswer] = useState<string | null>(null);

  if (!activeJob) {
    return (
      <div className="max-w-xl mx-auto p-12 text-center">
        <p className="text-stone-500 font-sans text-sm">Agreement record nahi mila.</p>
        <button
          onClick={() => enterWorkspace('home')}
          className="mt-4 px-5 py-2.5 bg-ink-900 text-paper-light rounded-full text-xs font-mono"
        >
          Return to Ledger
        </button>
      </div>
    );
  }

  const currentVer = activeJob.versions[activeJob.currentVersionIndex] || activeJob.versions[0];
  const financials = calculateJobFinancials(currentVer, activeJob.proposedChanges, activeJob.payments);
  const isCustomerConfirmed = !!currentVer.customerConfirmedAt;
  const isWorkerConfirmed = !!currentVer.workerConfirmedAt;
  const isBothConfirmed = isWorkerConfirmed && isCustomerConfirmed;
  const pendingChanges = activeJob.proposedChanges.filter(c => c.status === 'pending');

  const spokenSummary = `Namaste ${activeJob.customerName}. Rajesh Electrician ne aapke liye yeh hisaab banaya hai. ${currentVer.workItems
    .map(i => `${i.quantity} ${i.unit || i.description}`)
    .join(' aur ')} ka kaam tay hua hai. Labour charge ${formatINR(
    currentVer.labourPaise
  )} hai aur material alag se charge hoga. ${formatINR(
    currentVer.advancePaise
  )} advance mila hai, baaki labour ${formatINR(
    currentVer.labourPaise - currentVer.advancePaise
  )} kaam complete hone par dena hai. Deadline ${currentVer.completionDateDisplay} hai.`;

  const handleListenAloud = () => {
    speakText(spokenSummary);
  };

  const handleSendCorrectionRequest = () => {
    if (!correctionMsg.trim()) return;
    customerRequestCorrection(activeJob.id, correctionMsg);
    setCorrectionMsg('');
    setIsRequestingCorrection(false);
  };

  const handleAskQuickQuestion = (q: string) => {
    if (q.includes('material') || q.includes('saman')) {
      setQuestionAnswer(
        'Material arrangement: Saman/material bill ke mutabiq alag se hoga, agreed labour charges mein material shamil nahi hai.'
      );
    } else if (q.includes('deadline') || q.includes('kab tak')) {
      setQuestionAnswer(
        `Kaam poora karne ki tareekh: ${currentVer.completionDateDisplay} shaam tak tay hui hai.`
      );
    } else {
      setQuestionAnswer(
        `Agreed Labour: ${formatINR(financials.totalConfirmedLabourPaise)}, Total Received: ${formatINR(
          financials.totalPaymentsPaise
        )}, Remaining Balance: ${formatINR(financials.confirmedRemainingLabourPaise)}.`
      );
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-3.5 sm:px-6 py-4 sm:py-6 pb-28">
      {/* Customer Mode Pill Bar */}
      <div className="p-3 rounded-2xl bg-emerald-900 text-paper-light mb-4 sm:mb-5 flex items-center justify-between text-xs font-mono shadow-paper-sm">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
          <span className="font-bold truncate">Customer Review Link</span>
          <span className="text-[10px] bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full shrink-0">
            Zero Install
          </span>
        </div>
        <button
          onClick={() => {
            setIsCustomerView(false);
            enterWorkspace('deed_review');
          }}
          className="px-3 py-1.5 rounded-full bg-emerald-800 hover:bg-emerald-700 text-white font-mono text-[11px] flex items-center space-x-1 shrink-0 touch-target"
        >
          <Wrench className="w-3 h-3 text-saffron-400" />
          <span>Worker Studio</span>
        </button>
      </div>

      {/* Trust & Greeting Card */}
      <div className="rounded-3xl bg-paper-light border border-paper-border shadow-paper-md p-6 sm:p-8 mb-6">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-stone-400 block mb-1">
              Shared Work Agreement
            </span>
            <h2 className="font-serif text-3xl font-bold text-ink-950">
              Namaste, {activeJob.customerName}
            </h2>
            <p className="text-xs text-stone-600 font-sans mt-1">
              Rajesh Kumar (Residential Electrician • Delhi-NCR) has shared this agreement with you.
            </p>
          </div>

          <button
            onClick={isSpeaking ? stopSpeaking : handleListenAloud}
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center space-x-1.5 shadow-paper-sm transition-all ${
              isSpeaking
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-paper-soft hover:bg-paper-subtle text-ink-900 border border-paper-border'
            }`}
          >
            {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-saffron-600" />}
            <span>{isSpeaking ? 'Rokein' : 'Suniye (Listen)'}</span>
          </button>
        </div>

        {/* Confirmation Status Bar */}
        <div className="pt-4 border-t border-paper-border flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-stone-500 font-mono">Electrician:</span>
            {isWorkerConfirmed ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-blue-50 text-blue-900 border border-blue-200">
                <Check className="w-3 h-3 mr-1 text-blue-600" />
                Confirmed
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-stone-100 text-stone-600">
                Draft
              </span>
            )}
          </div>

          <div>
            {isBothConfirmed ? (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-700" />
                Both Confirmed ✓
              </span>
            ) : isCustomerConfirmed ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-100 text-emerald-900">
                Aapne Confirm Kiya
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-saffron-100 text-saffron-900 border border-saffron-200 animate-pulse">
                Aapki Manzoori Baaki Hai
              </span>
            )}
          </div>
        </div>
      </div>

      {/* PENDING PROPOSED CHANGES (AMENDMENTS) SECTION */}
      {pendingChanges.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 sm:p-6 rounded-3xl bg-purple-50 border-2 border-purple-300 shadow-paper-md mb-6"
        >
          <div className="flex items-center space-x-2 text-purple-900 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>Additional Work Proposed (Awaiting Your Decision):</span>
          </div>

          {pendingChanges.map(change => (
            <div
              key={change.id}
              className="p-4 rounded-2xl bg-paper-light border border-purple-200 shadow-paper-sm mb-3"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <h4 className="font-serif text-lg font-bold text-ink-950">{change.description}</h4>
                  <p className="text-xs text-stone-500 font-sans">
                    Electrician Rajesh Kumar ne yeh naya kaam joda hai
                  </p>
                </div>
                <span className="font-serif text-xl font-bold text-purple-800">
                  +{formatINR(change.additionalLabourPaise)}
                </span>
              </div>

              {change.transcript && (
                <div className="p-2.5 rounded-xl bg-paper-soft text-xs font-mono text-stone-600 italic mb-3">
                  "{change.transcript}"
                </div>
              )}

              <div className="flex items-center space-x-2 pt-2 border-t border-paper-border">
                <button
                  onClick={() => approveAdditionalWork(activeJob.id, change.id)}
                  className="flex-1 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs font-bold flex items-center justify-center space-x-1 shadow-paper-sm"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Approve Extra Work (+{formatINR(change.additionalLabourPaise)})</span>
                </button>

                <button
                  onClick={() => rejectAdditionalWork(activeJob.id, change.id)}
                  className="px-4 py-2.5 rounded-full bg-paper-soft hover:bg-stone-200 text-stone-700 font-mono text-xs font-medium"
                >
                  Decline
                </button>
              </div>
            </div>
          ))}
        </motion.div>
      )}

      {/* AGREEMENT SCOPE DETAILS */}
      <div className="rounded-3xl bg-paper-light border border-paper-border shadow-paper-md p-6 sm:p-8 mb-6">
        <span className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400 block mb-3">
          Tay Hua Kaam (Scope of Work):
        </span>

        <div className="space-y-2 mb-6">
          {currentVer.workItems.map((item, idx) => (
            <div
              key={item.id || idx}
              className="p-3.5 rounded-2xl bg-paper-soft border border-paper-border flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-xl bg-ink-900 text-paper-light font-mono font-bold text-xs flex items-center justify-center">
                  {item.quantity}
                </div>
                <div>
                  <h4 className="font-sans font-bold text-ink-950 text-sm">{item.description}</h4>
                  <span className="text-xs text-stone-500 font-sans">
                    Total: {item.quantity} {item.unit || 'units'}
                  </span>
                </div>
              </div>

              {item.wasCorrected && (
                <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-saffron-100 text-saffron-800">
                  Updated
                </span>
              )}
            </div>
          ))}
        </div>

        {/* FINANCIAL SUMMARY */}
        <div className="p-5 rounded-2xl bg-ink-900 text-paper-light shadow-inner mb-6 space-y-3">
          <div className="flex items-center justify-between pb-2.5 border-b border-ink-800 text-xs">
            <span className="text-stone-300">Total Confirmed Labour</span>
            <span className="font-serif text-2xl font-bold text-paper-light">
              {formatINR(financials.totalConfirmedLabourPaise)}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-ink-800 text-xs">
            <div>
              <span className="text-stone-300 block font-medium">Material Arrangement</span>
              <span className="text-[11px] text-stone-400">
                {currentVer.materialCondition === 'charged_separately'
                  ? 'Material bill ke mutabiq alag se hoga'
                  : 'Material included in agreed labour'}
              </span>
            </div>
            <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-ink-800 text-saffron-300 border border-ink-700">
              {currentVer.materialCondition === 'charged_separately' ? 'Alag Se' : 'Included'}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-ink-800 text-xs">
            <span className="text-stone-300">Advance Paid (Diya Hua)</span>
            <span className="font-mono text-sm font-bold text-emerald-400">
              {formatINR(financials.totalPaymentsPaise)}
            </span>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div>
              <span className="text-xs font-mono font-bold text-saffron-400 uppercase tracking-wider block">
                Outstanding Balance
              </span>
              <span className="text-[11px] text-stone-400">Payable upon satisfactory completion</span>
            </div>
            <span className="font-serif text-3xl font-bold text-saffron-400">
              {formatINR(financials.confirmedRemainingLabourPaise)}
            </span>
          </div>
        </div>

        {/* Completion Deadline */}
        <div className="p-3.5 rounded-2xl bg-paper-soft border border-paper-border flex items-center justify-between text-xs mb-8">
          <div className="flex items-center space-x-2.5">
            <Calendar className="w-4 h-4 text-saffron-600" />
            <div>
              <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block">
                Target Completion Date
              </span>
              <span className="font-sans font-bold text-ink-950 text-sm">
                {currentVer.completionDateDisplay}
              </span>
            </div>
          </div>
          <span className="text-[11px] font-mono text-stone-500">Delhi-NCR IST</span>
        </div>

        {/* CUSTOMER ACTION BUTTONS */}
        <div className="space-y-3">
          {/* Main Action: Confirm Agreement */}
          <button
            onClick={() => customerConfirmAgreement(activeJob.id)}
            disabled={isCustomerConfirmed}
            className={`w-full py-4 rounded-full text-sm font-mono font-bold flex items-center justify-center space-x-2 transition-all shadow-paper-md ${
              isCustomerConfirmed
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 cursor-default'
                : 'bg-emerald-700 hover:bg-emerald-600 text-white active:scale-95'
            }`}
          >
            <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            <span>
              {isCustomerConfirmed
                ? 'Hisaab Manzoor Hai (Confirmed ✓)'
                : 'Confirm Agreement (Hisaab Manzoor Hai)'}
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => setIsRequestingCorrection(!isRequestingCorrection)}
              className="py-3 px-3 rounded-full text-xs font-mono font-medium bg-paper-soft hover:bg-stone-200 text-ink-800 border border-paper-border flex items-center justify-center space-x-1.5 transition-all"
            >
              <MessageSquare className="w-3.5 h-3.5 text-saffron-600" />
              <span>Sudhaar Maangein</span>
            </button>

            <button
              onClick={() => setIsAskingQuestion(!isAskingQuestion)}
              className="py-3 px-3 rounded-full text-xs font-mono font-medium bg-paper-soft hover:bg-stone-200 text-ink-800 border border-paper-border flex items-center justify-center space-x-1.5 transition-all"
            >
              <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
              <span>Sawaal Poochhein</span>
            </button>
          </div>
        </div>
      </div>

      {/* REQUEST CORRECTION MODAL/INPUT */}
      <AnimatePresence>
        {isRequestingCorrection && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="p-5 rounded-3xl bg-amber-50 border border-amber-300 shadow-paper-sm mb-6 text-left"
          >
            <h4 className="font-serif text-lg font-bold text-amber-950 mb-1">
              Rajesh Electrician ko sudhaar batayein:
            </h4>
            <p className="text-xs text-amber-800 font-sans mb-3">
              Aapka message electrician ke audit timeline mein review ke liye submit hoga; bina electrician ke approval ke agreement silently modify nahi hoga.
            </p>
            <textarea
              rows={2}
              value={correctionMsg}
              onChange={e => setCorrectionMsg(e.target.value)}
              placeholder="e.g. 8 nahi sirf 6 lights lagani hain..."
              className="w-full p-3 text-xs font-sans rounded-2xl bg-paper-light border border-amber-300 focus:outline-none focus:ring-2 focus:ring-saffron-500 mb-3"
            />
            <div className="flex items-center space-x-2">
              <button
                onClick={handleSendCorrectionRequest}
                className="px-5 py-2.5 rounded-full bg-saffron-600 hover:bg-saffron-500 text-white font-mono text-xs font-bold"
              >
                Send Request
              </button>
              <button
                onClick={() => setIsRequestingCorrection(false)}
                className="px-4 py-2.5 rounded-full bg-paper-light text-stone-600 font-mono text-xs border border-paper-border"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ASK A QUESTION QUICK FAQ */}
      <AnimatePresence>
        {isAskingQuestion && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="p-5 rounded-3xl bg-blue-50 border border-blue-200 shadow-paper-sm mb-6 text-left"
          >
            <h4 className="font-serif text-lg font-bold text-blue-950 mb-2">
              Customer FAQ (Quick Answers):
            </h4>
            <div className="space-y-1.5 mb-3">
              <button
                onClick={() => handleAskQuickQuestion('material')}
                className="w-full text-left p-2.5 rounded-xl bg-paper-light hover:bg-blue-100 border border-blue-200 text-xs font-mono text-blue-950"
              >
                • Material ka paisa included hai ya alag?
              </button>
              <button
                onClick={() => handleAskQuickQuestion('deadline')}
                className="w-full text-left p-2.5 rounded-xl bg-paper-light hover:bg-blue-100 border border-blue-200 text-xs font-mono text-blue-950"
              >
                • Kaam kis din tak poora hoga?
              </button>
              <button
                onClick={() => handleAskQuickQuestion('balance')}
                className="w-full text-left p-2.5 rounded-xl bg-paper-light hover:bg-blue-100 border border-blue-200 text-xs font-mono text-blue-950"
              >
                • Abhi kitna balance baaki hai?
              </button>
            </div>

            {questionAnswer && (
              <div className="p-3.5 rounded-2xl bg-paper-light border border-blue-300 text-xs text-ink-900 leading-relaxed font-sans font-medium">
                <span className="font-bold text-blue-900 block mb-0.5">Answer:</span>
                {questionAnswer}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* CUSTOMER REQUESTS LOG */}
      {activeJob.customerRequests.length > 0 && (
        <div className="p-5 rounded-3xl bg-paper-light border border-paper-border shadow-paper-sm mb-6">
          <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block mb-2.5">
            Aapke Bheje Gaye Sudhaar Requests:
          </span>
          <div className="space-y-2">
            {activeJob.customerRequests.map(req => (
              <div
                key={req.id}
                className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200 text-xs flex items-start justify-between"
              >
                <div>
                  <p className="font-sans font-semibold text-ink-950">"{req.message}"</p>
                  <span className="text-[10px] font-mono text-stone-500">
                    {formatISTDateTime(req.requestedAt)}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold text-amber-900 bg-amber-200 px-2 py-0.5 rounded-full">
                  Under Electrician Review
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MOBILE STICKY BOTTOM CONFIRMATION BAR FOR ZERO-INSTALL CUSTOMER */}
      {!isCustomerConfirmed && (
        <div className="fixed bottom-0 inset-x-0 p-3.5 bg-white/95 backdrop-blur-md border-t border-paper-border shadow-2xl z-30 sm:hidden flex items-center justify-between gap-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))]">
          <div>
            <span className="text-[10px] font-mono text-stone-500 uppercase block leading-tight">Total Baaki</span>
            <span className="font-serif text-lg font-bold text-ink-950">
              {formatINR(financials.confirmedRemainingLabourPaise)}
            </span>
          </div>
          <button
            onClick={() => customerConfirmAgreement(activeJob.id)}
            className="flex-1 py-3 px-4 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs font-bold flex items-center justify-center space-x-1.5 shadow-paper-sm active:scale-95 touch-target"
          >
            <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
            <span>Confirm (Hisaab Manzoor)</span>
          </button>
        </div>
      )}
    </div>
  );
};
