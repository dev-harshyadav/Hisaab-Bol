// Screen 4: Customer Review Interface (Clean, trustworthy, no-install experience)
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR, calculateJobFinancials } from '../../utils/currency';
import { formatISTDateTime } from '../../utils/date';
import {
  ShieldCheck,
  Check,
  AlertCircle,
  Volume2,
  VolumeX,
  MessageSquare,
  HelpCircle,
  Calendar,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Sparkles,
  ThumbsUp,
  X,
  User,
  Wrench,
} from 'lucide-react';

export const CustomerReviewScreen: React.FC = () => {
  const {
    activeJob,
    customerConfirmAgreement,
    customerRequestCorrection,
    approveAdditionalWork,
    rejectAdditionalWork,
    navigate,
    setIsCustomerView,
    speakText,
    stopSpeaking,
    isSpeaking,
  } = useApp();

  const [correctionMsg, setCorrectionMsg] = useState('');
  const [isRequestingCorrection, setIsRequestingCorrection] = useState(false);
  const [questionMsg, setQuestionMsg] = useState('');
  const [isAskingQuestion, setIsAskingQuestion] = useState(false);
  const [questionAnswer, setQuestionAnswer] = useState<string | null>(null);

  if (!activeJob) {
    return (
      <div className="max-w-xl mx-auto p-8 text-center">
        <p className="text-slate-500">Agreement nahi mila.</p>
        <button
          onClick={() => navigate('home')}
          className="mt-3 px-4 py-2 bg-orange-600 text-white rounded-xl text-xs font-bold"
        >
          Job List par jayein
        </button>
      </div>
    );
  }

  const currentVer = activeJob.versions[activeJob.currentVersionIndex] || activeJob.versions[0];
  const financials = calculateJobFinancials(currentVer, activeJob.proposedChanges, activeJob.payments);
  const isCustomerConfirmed = !!currentVer.customerConfirmedAt;
  const isWorkerConfirmed = !!currentVer.workerConfirmedAt;
  const isBothConfirmed = isWorkerConfirmed && isCustomerConfirmed;

  // Pending proposed changes awaiting customer decision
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
        'Material arrangement: Saman/material alag se bill ke mutabiq charge hoga, agreed labour ₹2,500 mein material shamil nahi hai.'
      );
    } else if (q.includes('deadline') || q.includes('kab tak')) {
      setQuestionAnswer(
        `Kaam complete karne ki date: ${currentVer.completionDateDisplay} sham tak tay hui hai.`
      );
    } else {
      setQuestionAnswer(
        `Agreed Labour: ${formatINR(financials.totalConfirmedLabourPaise)}, Received: ${formatINR(
          financials.totalPaymentsPaise
        )}, Remaining: ${formatINR(financials.confirmedRemainingLabourPaise)}.`
      );
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 pb-24">
      {/* Customer Mode Indicator Header */}
      <div className="bg-emerald-800 text-white p-3 rounded-2xl mb-4 shadow-sm flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-4 h-4 text-emerald-300" />
          <span className="font-bold">Grahak (Customer) Review Mode</span>
          <span className="text-[10px] bg-emerald-700 px-2 py-0.5 rounded-full text-emerald-200">
            Link Preview
          </span>
        </div>
        <button
          onClick={() => {
            setIsCustomerView(false);
            navigate('agreement_review');
          }}
          className="px-2.5 py-1 bg-white/20 hover:bg-white/30 rounded-lg text-white font-bold text-[11px] flex items-center space-x-1"
        >
          <Wrench className="w-3 h-3 text-amber-300" />
          <span>Switch to Worker</span>
        </button>
      </div>

      {/* Trust & Greeting Card */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm mb-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Shared Work Agreement
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              Namaste, {activeJob.customerName}
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Rajesh Kumar (Electrician • Delhi-NCR) ne aapke sath hisaab share kiya hai.
            </p>
          </div>

          <button
            onClick={isSpeaking ? stopSpeaking : handleListenAloud}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-sm transition-all ${
              isSpeaking
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
            }`}
          >
            {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{isSpeaking ? 'Rokein' : 'Suniye (Listen)'}</span>
          </button>
        </div>

        {/* Confirmation State Pill */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs text-slate-500">Electrician Status:</span>
            {isWorkerConfirmed ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-900">
                <Check className="w-3 h-3 mr-1 text-blue-700" />
                Electrician Confirmed
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                Draft
              </span>
            )}
          </div>

          <div>
            {isBothConfirmed ? (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-300">
                <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-700" />
                Both Confirmed ✓
              </span>
            ) : isCustomerConfirmed ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900">
                Aapne Confirm Kiya
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 animate-pulse">
                Aapki Manzoori Baaki Hai
              </span>
            )}
          </div>
        </div>
      </div>

      {/* PENDING PROPOSED CHANGES (Additional Work) SECTION */}
      {pendingChanges.length > 0 && (
        <div className="bg-purple-50 rounded-3xl p-5 border-2 border-purple-300 shadow-md mb-5">
          <div className="flex items-center space-x-2 mb-2 text-purple-900 font-bold text-sm">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span>Naya Kaam / Badlaav Propose Hua Hai (Customer Approval Pending):</span>
          </div>

          {pendingChanges.map(change => (
            <div
              key={change.id}
              className="bg-white rounded-2xl p-4 border border-purple-200 shadow-sm mb-3"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm">{change.description}</h4>
                  <p className="text-xs text-slate-500">
                    Electrician ne yeh extra kaam propose kiya hai
                  </p>
                </div>
                <span className="text-sm font-extrabold text-purple-700 bg-purple-100 px-2.5 py-1 rounded-xl">
                  +{formatINR(change.additionalLabourPaise)}
                </span>
              </div>

              {change.transcript && (
                <p className="text-[11px] text-slate-600 bg-slate-50 p-2 rounded-lg font-mono italic mb-3">
                  "{change.transcript}"
                </p>
              )}

              <div className="flex items-center space-x-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => approveAdditionalWork(activeJob.id, change.id)}
                  className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center justify-center space-x-1"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Approve Extra Work (+{formatINR(change.additionalLabourPaise)})</span>
                </button>
                <button
                  onClick={() => rejectAdditionalWork(activeJob.id, change.id)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Decline
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ITEMISED AGREEMENT DETAILS */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm mb-5">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-3">
          Tay Hua Kaam (Scope of Work):
        </span>

        <div className="space-y-2.5 mb-5">
          {currentVer.workItems.map((item, idx) => (
            <div
              key={item.id || idx}
              className="p-3 bg-slate-50 rounded-2xl border border-slate-200 flex items-center justify-between"
            >
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-800 font-bold text-xs flex items-center justify-center">
                  {item.quantity}
                </div>
                <div>
                  <span className="font-bold text-slate-900 text-sm block">{item.description}</span>
                  <span className="text-xs text-slate-500">
                    Total: {item.quantity} {item.unit || 'units'}
                  </span>
                </div>
              </div>

              {item.wasCorrected && (
                <span className="text-[10px] font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
                  Updated
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Financial Transparency Grid */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 mb-5 shadow-inner">
          <div className="flex items-center justify-between pb-2.5 border-b border-slate-800 text-xs">
            <span className="text-slate-400">Agreed Labour Total</span>
            <span className="font-extrabold text-white text-base">
              {formatINR(financials.totalConfirmedLabourPaise)}
            </span>
          </div>

          <div className="flex items-center justify-between py-2.5 border-b border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block">Material Arrangement</span>
              <span className="text-[11px] text-amber-300">
                {currentVer.materialCondition === 'charged_separately'
                  ? 'Material bill ke mutabiq alag se hoga'
                  : 'Material included in labour'}
              </span>
            </div>
            <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-800 text-amber-200 border border-slate-700">
              {currentVer.materialCondition === 'charged_separately' ? 'Alag Se' : 'Included'}
            </span>
          </div>

          <div className="flex items-center justify-between py-2.5 border-b border-slate-800 text-xs">
            <span className="text-slate-400">Advance Paid (Diya Hua)</span>
            <span className="font-bold text-emerald-400">
              {formatINR(financials.totalPaymentsPaise)}
            </span>
          </div>

          <div className="flex items-center justify-between pt-3">
            <div>
              <span className="text-xs font-bold text-orange-400 uppercase tracking-wider block">
                Baaki Payment
              </span>
              <span className="text-[10px] text-slate-400">Kaam poora hone par</span>
            </div>
            <span className="text-2xl font-extrabold text-orange-400">
              {formatINR(financials.confirmedRemainingLabourPaise)}
            </span>
          </div>
        </div>

        {/* Completion Deadline */}
        <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 flex items-center justify-between text-xs mb-6">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-orange-600" />
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Kaam Khatam Hone Ki Tareekh
              </span>
              <span className="font-bold text-slate-900 text-sm">
                {currentVer.completionDateDisplay}
              </span>
            </div>
          </div>
          <span className="text-[11px] font-semibold text-slate-500">Delhi-NCR IST</span>
        </div>

        {/* CUSTOMER ACTION BUTTONS */}
        <div className="space-y-2.5">
          {/* Action 1: Confirm Agreement */}
          <button
            onClick={() => customerConfirmAgreement(activeJob.id)}
            disabled={isCustomerConfirmed}
            className={`w-full py-4 px-4 rounded-2xl text-sm font-extrabold flex items-center justify-center space-x-2 shadow-md transition-all ${
              isCustomerConfirmed
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 cursor-default'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-98'
            }`}
          >
            <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
            <span>
              {isCustomerConfirmed ? 'Hisaab Manzoor Hai (Confirmed ✓)' : 'Confirm Agreement (Hisaab Manzoor Hai)'}
            </span>
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            {/* Action 2: Request Correction */}
            <button
              onClick={() => setIsRequestingCorrection(!isRequestingCorrection)}
              className="py-3 px-3 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 flex items-center justify-center space-x-1.5"
            >
              <MessageSquare className="w-4 h-4 text-amber-600" />
              <span>Sudhaar Maangein</span>
            </button>

            {/* Action 3: Ask Question */}
            <button
              onClick={() => setIsAskingQuestion(!isAskingQuestion)}
              className="py-3 px-3 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 flex items-center justify-center space-x-1.5"
            >
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>Sawaal Poochhein</span>
            </button>
          </div>
        </div>
      </div>

      {/* REQUEST CORRECTION MODAL/INPUT */}
      {isRequestingCorrection && (
        <div className="bg-amber-50 rounded-2xl p-4 border border-amber-300 mb-5 animate-scaleUp">
          <h4 className="text-xs font-bold text-amber-950 mb-1">
            Rajesh Electrician ko sudhaar batayein:
          </h4>
          <p className="text-[11px] text-amber-800 mb-2">
            Aapka message electrician ke timeline mein review ke liye judega, bina unke review ke agreement silently nahi badlega.
          </p>
          <textarea
            rows={2}
            value={correctionMsg}
            onChange={e => setCorrectionMsg(e.target.value)}
            placeholder="e.g. Bhaiya 8 nahi 6 lights lagwani hain..."
            className="w-full p-2.5 text-xs rounded-xl border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 mb-2"
          />
          <div className="flex items-center space-x-2">
            <button
              onClick={handleSendCorrectionRequest}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl"
            >
              Bhejein (Send Request)
            </button>
            <button
              onClick={() => setIsRequestingCorrection(false)}
              className="px-3 py-2 bg-white text-slate-600 text-xs font-bold rounded-xl border border-slate-200"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ASK A QUESTION QUICK MODAL */}
      {isAskingQuestion && (
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-200 mb-5 animate-scaleUp">
          <h4 className="text-xs font-bold text-blue-950 mb-2">
            Aapka Sawaal (Frequently Asked Questions):
          </h4>
          <div className="space-y-1.5 mb-3">
            <button
              onClick={() => handleAskQuickQuestion('material')}
              className="w-full text-left p-2 rounded-lg bg-white hover:bg-blue-100 border border-blue-200 text-xs font-medium text-blue-900"
            >
              • Material ka paisa included hai ya alag?
            </button>
            <button
              onClick={() => handleAskQuickQuestion('deadline')}
              className="w-full text-left p-2 rounded-lg bg-white hover:bg-blue-100 border border-blue-200 text-xs font-medium text-blue-900"
            >
              • Kaam kis din tak poora hoga?
            </button>
            <button
              onClick={() => handleAskQuickQuestion('balance')}
              className="w-full text-left p-2 rounded-lg bg-white hover:bg-blue-100 border border-blue-200 text-xs font-medium text-blue-900"
            >
              • Abhi kitna balance baaki hai?
            </button>
          </div>

          {questionAnswer && (
            <div className="p-3 bg-white rounded-xl border border-blue-300 text-xs text-slate-800 leading-relaxed font-medium">
              <span className="font-bold text-blue-900 block mb-1">Answer:</span>
              {questionAnswer}
            </div>
          )}
        </div>
      )}

      {/* CUSTOMER REQUESTS LOG (if any exist) */}
      {activeJob.customerRequests.length > 0 && (
        <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
            Aapke Bheje Gaye Sudhaar Requests:
          </span>
          <div className="space-y-2">
            {activeJob.customerRequests.map(req => (
              <div
                key={req.id}
                className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs flex items-start justify-between"
              >
                <div>
                  <p className="font-semibold text-slate-900">"{req.message}"</p>
                  <span className="text-[10px] text-slate-500">
                    {formatISTDateTime(req.requestedAt)}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-amber-900 bg-amber-200 px-2 py-0.5 rounded-full">
                  Under Electrician Review
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
