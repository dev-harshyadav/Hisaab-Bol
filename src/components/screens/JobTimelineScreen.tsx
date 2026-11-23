// Screen 5: The Signature Feature - Agreement Changes, Stage Tracker & Immutable Audit Trail
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR, calculateJobFinancials } from '../../utils/currency';
import { formatISTDateTime, formatRelativeTime } from '../../utils/date';
import { parseAdditionalWork, parsePaymentSpeech } from '../../utils/nlpParser';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Plus,
  IndianRupee,
  Mic,
  ArrowLeft,
  FileText,
  TrendingUp,
  Sparkles,
  ArrowDown,
  CheckCircle2,
  Calendar,
} from 'lucide-react';

export const JobTimelineScreen: React.FC = () => {
  const {
    activeJob,
    navigate,
    proposeAdditionalWork,
    recordPayment,
    speakText,
  } = useApp();

  const [isAddingExtraWork, setIsAddingExtraWork] = useState(false);
  const [extraWorkSpeech, setExtraWorkSpeech] = useState('');

  const [isRecordingPayment, setIsRecordingPayment] = useState(false);
  const [paymentSpeech, setPaymentSpeech] = useState('');
  const [paymentConfirmationPrompt, setPaymentConfirmationPrompt] = useState<string | null>(null);
  const [pendingPaymentPaise, setPendingPaymentPaise] = useState<number | null>(null);

  if (!activeJob) {
    return (
      <div className="max-w-2xl mx-auto p-12 text-center">
        <p className="text-stone-500 font-sans text-sm">Koi agreement record select nahi hai.</p>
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
  const financials = calculateJobFinancials(currentVer, activeJob.proposedChanges, activeJob.payments);

  const handleProposeExtraWork = (speech: string) => {
    const parsed = parseAdditionalWork(speech);
    proposeAdditionalWork(activeJob.id, {
      description: parsed.description,
      additionalLabourPaise: parsed.additionalLabourPaise,
      transcript: speech,
    });
    setIsAddingExtraWork(false);
    setExtraWorkSpeech('');
  };

  const handleProcessPaymentSpeech = (speech: string) => {
    const parsed = parsePaymentSpeech(speech);
    setPendingPaymentPaise(parsed.amountPaise);
    setPaymentConfirmationPrompt(parsed.confirmationPrompt);
    speakText(parsed.confirmationPrompt);
  };

  const handleConfirmRecordedPayment = () => {
    if (pendingPaymentPaise && pendingPaymentPaise > 0) {
      recordPayment(activeJob.id, pendingPaymentPaise, 'Payment confirmed by electrician', paymentSpeech);
      setPendingPaymentPaise(null);
      setPaymentConfirmationPrompt(null);
      setIsRecordingPayment(false);
      setPaymentSpeech('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 pb-32">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate('home')}
          className="flex items-center space-x-1.5 text-xs font-mono font-medium text-stone-600 hover:text-ink-900 bg-paper-light px-3.5 py-1.5 rounded-full border border-paper-border shadow-paper-sm transition-all"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Ledger</span>
        </button>

        <button
          onClick={() => navigate('agreement_review')}
          className="flex items-center space-x-1.5 text-xs font-mono font-medium px-3.5 py-1.5 rounded-full bg-paper-soft hover:bg-paper-subtle text-ink-800 transition-colors border border-paper-border"
        >
          <FileText className="w-3.5 h-3.5 text-saffron-600" />
          <span>View Deed</span>
        </button>
      </div>

      {/* Screen Title & Quick Actions */}
      <div className="p-6 sm:p-8 rounded-3xl bg-paper-light border border-paper-border shadow-paper-md mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-stone-400 block mb-1">
              Work Agreement History & Balance
            </span>
            <h2 className="font-serif text-3xl font-bold text-ink-950">
              {activeJob.customerName}
            </h2>
            <p className="text-xs text-stone-500 font-mono mt-0.5">
              Immutable ledger: Every proposal, approval, and payment is preserved.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
            <button
              onClick={() => setIsAddingExtraWork(true)}
              className="px-4 py-3 rounded-full bg-paper-soft hover:bg-stone-200 text-ink-900 border border-paper-border text-xs font-mono font-bold flex items-center justify-center space-x-1.5 transition-all shadow-paper-sm touch-target"
            >
              <Plus className="w-3.5 h-3.5 text-saffron-600" />
              <span>Propose Extra Work</span>
            </button>

            <button
              onClick={() => setIsRecordingPayment(true)}
              className="px-4 py-3 rounded-full bg-ink-900 hover:bg-ink-850 text-paper-light text-xs font-mono font-bold flex items-center justify-center space-x-1.5 shadow-paper-sm transition-all touch-target"
            >
              <IndianRupee className="w-3.5 h-3.5 text-emerald-400" />
              <span>Record Payment</span>
            </button>
          </div>
        </div>

        {/* Live Balance Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-paper-border text-xs">
          <div className="p-3.5 rounded-2xl bg-paper-soft border border-paper-border">
            <span className="text-[10px] font-mono text-stone-400 uppercase block">
              Confirmed Labour
            </span>
            <span className="font-serif text-xl font-bold text-ink-950 block mt-0.5">
              {formatINR(financials.totalConfirmedLabourPaise)}
            </span>
            {financials.approvedAdditionalLabourPaise > 0 && (
              <span className="text-[10px] font-mono text-emerald-700 block mt-0.5">
                (+{formatINR(financials.approvedAdditionalLabourPaise)} approved extra)
              </span>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-paper-soft border border-paper-border">
            <span className="text-[10px] font-mono text-stone-400 uppercase block">
              Recorded Payments
            </span>
            <span className="font-serif text-xl font-bold text-emerald-800 block mt-0.5">
              {formatINR(financials.totalPaymentsPaise)}
            </span>
            <span className="text-[10px] font-mono text-stone-500 block mt-0.5">
              {activeJob.payments.length} receipts cleared
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-saffron-50 border border-saffron-200">
            <span className="text-[10px] font-mono text-saffron-700 uppercase font-bold block">
              Confirmed Balance
            </span>
            <span className="font-serif text-xl font-bold text-saffron-600 block mt-0.5">
              {formatINR(financials.confirmedRemainingLabourPaise)}
            </span>
            <span className="text-[10px] font-mono text-saffron-600 block mt-0.5">
              Due upon completion
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-purple-50/70 border border-purple-200">
            <span className="text-[10px] font-mono text-purple-700 uppercase font-bold block">
              Pending Changes
            </span>
            <span className="font-serif text-xl font-bold text-purple-800 block mt-0.5">
              {formatINR(financials.pendingProposedLabourPaise)}
            </span>
            <span className="text-[10px] font-mono text-purple-600 block mt-0.5">
              Not yet approved
            </span>
          </div>
        </div>
      </div>

      {/* THE SIGNATURE FEATURE: AGREEMENT CHANGES INTERACTIVE PIPELINE */}
      <section className="mb-8">
        <div className="p-6 sm:p-8 rounded-3xl bg-ink-900 text-paper-light border border-ink-800 shadow-paper-lg">
          <div className="flex items-center space-x-2 text-saffron-400 font-mono text-xs font-bold uppercase tracking-widest mb-2">
            <Sparkles className="w-4 h-4" />
            <span>The Signature Feature • Agreement Changes Architecture</span>
          </div>
          <h3 className="font-serif text-2xl font-bold text-paper-light mb-1">
            How Additional Work Is Tracked Without Silently Rewriting Terms
          </h3>
          <p className="text-xs text-stone-400 font-sans max-w-2xl mb-6 leading-relaxed">
            In informal trades, disputes arise when extra work is agreed verbally but forgotten. Hisaab Bol keeps the original agreement visually and mathematically intact while tracking proposed amendments separately.
          </p>

          {/* 3-Step Visual Progression Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 relative">
            {/* Step 1: Original */}
            <div className="p-4 rounded-2xl bg-ink-950 border border-ink-800">
              <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block mb-1">
                Step 1: Original Agreement
              </span>
              <div className="font-serif text-lg font-bold text-paper-light">8 Lights, 3 Fans</div>
              <div className="font-serif text-2xl font-bold text-stone-200 mt-1">₹2,500</div>
              <div className="text-[11px] font-mono text-emerald-400 mt-2">
                ✓ Mutually Confirmed
              </div>
            </div>

            {/* Step 2: Proposed Change */}
            <div className="p-4 rounded-2xl bg-ink-950 border border-purple-500/50 relative">
              <span className="text-[10px] font-mono uppercase tracking-wider text-purple-300 block mb-1">
                Step 2: Proposed Change
              </span>
              <div className="font-serif text-lg font-bold text-purple-200">+2 Extra Sockets</div>
              <div className="font-serif text-2xl font-bold text-purple-400 mt-1">+₹400</div>
              <div className="text-[11px] font-mono text-purple-300 mt-2">
                ⏳ Customer Approval Pending
              </div>
            </div>

            {/* Step 3: Result If Approved */}
            <div className="p-4 rounded-2xl bg-ink-950 border border-saffron-500/60">
              <span className="text-[10px] font-mono uppercase tracking-wider text-saffron-400 block mb-1">
                Step 3: If Customer Approves
              </span>
              <div className="font-serif text-lg font-bold text-paper-light">8 Lights, 3 Fans, 2 Sockets</div>
              <div className="font-serif text-2xl font-bold text-saffron-400 mt-1">₹2,900</div>
              <div className="text-[11px] font-mono text-saffron-300 mt-2">
                ★ Updated Confirmed Total
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAGE-BY-STAGE FINANCIAL VERIFICATION TRACKER (Section 12 Spec) */}
      <section className="mb-8">
        <div className="rounded-3xl bg-paper-light border border-paper-border shadow-paper-md p-6 sm:p-8">
          <div className="flex items-center space-x-2 text-stone-500 font-mono text-xs font-bold uppercase tracking-wider mb-2">
            <TrendingUp className="w-4 h-4 text-saffron-600" />
            <span>Specification Audit • Stage-by-Stage Financial Calculation Tracker</span>
          </div>
          <p className="text-xs text-stone-500 font-sans mb-4">
            Monetary calculations are computed dynamically in code using integer paise (`paise / 100`). Unspecified material costs are never mixed into labour balances.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-paper-border text-stone-400 uppercase font-mono text-[10px]">
                  <th className="pb-2.5">Agreement Stage</th>
                  <th className="pb-2.5 text-right">Labour Total</th>
                  <th className="pb-2.5 text-right">Recorded Payments</th>
                  <th className="pb-2.5 text-right">Remaining Balance</th>
                  <th className="pb-2.5 text-right">Ledger State</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-paper-border font-mono text-ink-950">
                {/* Stage 1 */}
                <tr>
                  <td className="py-3 font-sans font-medium text-stone-800">1. Original Agreement</td>
                  <td className="py-3 text-right font-bold">₹2,500</td>
                  <td className="py-3 text-right text-emerald-700">₹500</td>
                  <td className="py-3 text-right font-bold text-saffron-600">₹2,000</td>
                  <td className="py-3 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-900 font-semibold">
                      Confirmed
                    </span>
                  </td>
                </tr>

                {/* Stage 2 */}
                <tr>
                  <td className="py-3 font-sans font-medium text-stone-800">
                    2. Extra Work Pending (+₹400)
                  </td>
                  <td className="py-3 text-right font-bold">
                    ₹2,500 <span className="text-purple-600 text-[10px]">(+₹400)</span>
                  </td>
                  <td className="py-3 text-right text-emerald-700">₹500</td>
                  <td className="py-3 text-right font-bold text-saffron-600">₹2,000</td>
                  <td className="py-3 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-purple-100 text-purple-900 font-semibold">
                      Unchanged Total
                    </span>
                  </td>
                </tr>

                {/* Stage 3 */}
                <tr>
                  <td className="py-3 font-sans font-medium text-stone-800">
                    3. Extra Work Approved
                  </td>
                  <td className="py-3 text-right font-bold text-ink-950">₹2,900</td>
                  <td className="py-3 text-right text-emerald-700">₹500</td>
                  <td className="py-3 text-right font-bold text-saffron-600">₹2,400</td>
                  <td className="py-3 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-900 font-semibold">
                      Labour Updated
                    </span>
                  </td>
                </tr>

                {/* Stage 4 */}
                <tr className="bg-saffron-50/60 font-bold">
                  <td className="py-3 font-sans text-saffron-900">
                    4. Additional ₹1,000 Payment Recorded
                  </td>
                  <td className="py-3 text-right text-ink-950">₹2,900</td>
                  <td className="py-3 text-right text-emerald-700">₹1,500</td>
                  <td className="py-3 text-right text-saffron-700 text-sm">₹1,400</td>
                  <td className="py-3 text-right">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-saffron-200 text-saffron-900 font-bold">
                      Final Balance
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CHRONOLOGICAL IMMUTABLE AUDIT TRAIL */}
      <section>
        <div className="rounded-3xl bg-paper-light border border-paper-border shadow-paper-md p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 text-saffron-600" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink-950">
                Chronological Audit History ({activeJob.timeline.length} Events)
              </h3>
            </div>
            <span className="text-[11px] font-mono text-stone-400">
              Immutable Records
            </span>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-paper-border">
            {activeJob.timeline.map((event, idx) => {
              const isWorker = event.actor === 'worker';
              const isCustomer = event.actor === 'customer';

              return (
                <div key={event.id || idx} className="relative group">
                  <div
                    className={`absolute -left-6 sm:-left-8 top-1 w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-paper-light shadow-paper-sm flex items-center justify-center text-xs font-bold ${
                      isWorker
                        ? 'bg-saffron-500 text-white'
                        : isCustomer
                        ? 'bg-emerald-600 text-white'
                        : 'bg-ink-900 text-white'
                    }`}
                  >
                    {isWorker ? '⚡' : isCustomer ? '👤' : '⚙️'}
                  </div>

                  <div className="p-4 sm:p-5 rounded-2xl bg-paper-soft border border-paper-border hover:border-ink-800/20 transition-all text-left">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1.5">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-serif text-base font-bold text-ink-950">{event.title}</h4>
                        {event.badge && (
                          <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-paper-light text-ink-800 border border-paper-border">
                            {event.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] font-mono text-stone-400">
                        {formatISTDateTime(event.timestamp)} ({formatRelativeTime(event.timestamp)})
                      </span>
                    </div>

                    <p className="text-xs font-sans text-stone-700 leading-relaxed font-medium">
                      {event.description}
                    </p>

                    {event.meta?.transcript && (
                      <div className="mt-2.5 p-2.5 rounded-xl bg-paper-light border border-paper-border text-[11px] font-mono text-stone-600 italic">
                        Spoken transcript: "{event.meta.transcript}"
                      </div>
                    )}

                    {event.meta?.correctionDiff && (
                      <div className="mt-2.5 p-2.5 rounded-xl bg-saffron-50 border border-saffron-200 text-[11px] font-mono text-saffron-900 font-semibold">
                        Diff Note: {event.meta.correctionDiff}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* MODAL: PROPOSE EXTRA WORK */}
      <AnimatePresence>
        {isAddingExtraWork && (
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
                    <Plus className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-ink-950">
                    Propose Additional Work
                  </h3>
                </div>
                <button
                  onClick={() => setIsAddingExtraWork(false)}
                  className="text-stone-400 hover:text-ink-900 font-bold"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-stone-600 font-sans mb-4 leading-relaxed">
                Customer approval ke bina confirmed labour total nahi badlega.
              </p>

              {/* Sample Voice Scenario */}
              <div className="mb-4">
                <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block mb-1">
                  Tap Sample Voice Scenario:
                </span>
                <button
                  onClick={() =>
                    handleProposeExtraWork('Do extra sockets lagane hain, chaar sau labour extra.')
                  }
                  className="w-full p-3 rounded-2xl bg-purple-50 hover:bg-purple-100/70 border border-purple-200 text-left transition-all flex items-center justify-between"
                >
                  <span className="font-serif text-sm font-bold text-purple-950">
                    "Do extra sockets lagane hain, chaar sau labour extra."
                  </span>
                  <span className="text-[10px] font-mono font-bold text-purple-700 bg-purple-200 px-2 py-0.5 rounded-full">
                    +₹400
                  </span>
                </button>
              </div>

              <div className="mb-4">
                <input
                  type="text"
                  value={extraWorkSpeech}
                  onChange={e => setExtraWorkSpeech(e.target.value)}
                  placeholder="e.g. 2 extra sockets lagane hain, 400 labour extra"
                  className="w-full p-3 text-xs font-sans rounded-2xl bg-paper-soft border border-paper-border focus:outline-none focus:ring-2 focus:ring-saffron-500"
                />
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    if (extraWorkSpeech.trim()) {
                      handleProposeExtraWork(extraWorkSpeech);
                    }
                  }}
                  className="flex-1 py-2.5 rounded-full bg-saffron-500 hover:bg-saffron-400 text-white font-mono text-xs font-bold shadow-paper-sm"
                >
                  Propose Amendment
                </button>
                <button
                  onClick={() => setIsAddingExtraWork(false)}
                  className="px-4 py-2.5 rounded-full bg-paper-soft text-ink-800 font-mono text-xs"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL: RECORD PAYMENT WITH EXPLICIT READ-BACK */}
      <AnimatePresence>
        {isRecordingPayment && (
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
                  <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <IndianRupee className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-ink-950">Record Payment</h3>
                </div>
                <button
                  onClick={() => {
                    setIsRecordingPayment(false);
                    setPaymentConfirmationPrompt(null);
                  }}
                  className="text-stone-400 hover:text-ink-900 font-bold"
                >
                  ✕
                </button>
              </div>

              <p className="text-xs text-stone-600 font-sans mb-4 leading-relaxed">
                Spoken amount verify hone ke baad system read-back karega aur explicit confirmation maangega.
              </p>

              <div className="mb-4">
                <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider block mb-1">
                  Tap Sample Voice Scenario:
                </span>
                <button
                  onClick={() => {
                    setPaymentSpeech('Ek hazaar aur mile.');
                    handleProcessPaymentSpeech('Ek hazaar aur mile.');
                  }}
                  className="w-full p-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100/70 border border-emerald-200 text-left transition-all flex items-center justify-between"
                >
                  <span className="font-serif text-sm font-bold text-emerald-950">
                    "Ek hazaar aur mile."
                  </span>
                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-200 px-2 py-0.5 rounded-full">
                    ₹1,000 Receipt
                  </span>
                </button>
              </div>

              <div className="mb-4">
                <input
                  type="text"
                  value={paymentSpeech}
                  onChange={e => setPaymentSpeech(e.target.value)}
                  placeholder="e.g. Ek hazaar aur mile"
                  className="w-full p-3 text-xs font-sans rounded-2xl bg-paper-soft border border-paper-border focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {paymentConfirmationPrompt && (
                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 mb-4 animate-pulse">
                  <span className="text-[10px] font-mono uppercase font-bold text-amber-800 block mb-1">
                    Spoken Read-Back Confirmation:
                  </span>
                  <p className="font-serif text-base font-bold text-amber-950 mb-3">
                    "{paymentConfirmationPrompt}"
                  </p>
                  <button
                    onClick={handleConfirmRecordedPayment}
                    className="w-full py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs font-bold shadow-paper-sm"
                  >
                    Haan, Sahi Hai (Confirm & Record)
                  </button>
                </div>
              )}

              {!paymentConfirmationPrompt && (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      if (paymentSpeech.trim()) {
                        handleProcessPaymentSpeech(paymentSpeech);
                      }
                    }}
                    className="flex-1 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs font-bold shadow-paper-sm"
                  >
                    Verify Payment
                  </button>
                  <button
                    onClick={() => setIsRecordingPayment(false)}
                    className="px-4 py-2.5 rounded-full bg-paper-soft text-ink-800 font-mono text-xs"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
