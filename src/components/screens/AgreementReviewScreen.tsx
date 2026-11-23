// Screen 3: Agreement Review & Voice-Based Correction
import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { formatINR, calculateJobFinancials } from '../../utils/currency';
import { speechService } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';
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
  Wrench,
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
  const [isManualEditing, setIsManualEditing] = useState(false);
  const [lastCorrectedField, setLastCorrectedField] = useState<string | null>(null);

  if (!activeJob) {
    return (
      <div className="max-w-2xl mx-auto p-8 text-center">
        <p className="text-slate-500">Koi agreement select nahi hai.</p>
        <button
          onClick={() => navigate('home')}
          className="mt-3 px-4 py-2 bg-orange-600 text-white rounded-xl text-xs font-bold"
        >
          Home par jayein
        </button>
      </div>
    );
  }

  const currentVer = activeJob.versions[activeJob.currentVersionIndex] || activeJob.versions[0];
  const financials = calculateJobFinancials(currentVer, activeJob.proposedChanges, activeJob.payments);
  const isWorkerConfirmed = !!currentVer.workerConfirmedAt;
  const isCustomerConfirmed = !!currentVer.customerConfirmedAt;
  const isBothConfirmed = isWorkerConfirmed && isCustomerConfirmed;

  // Generate read-back speech text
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

  /**
   * Handle Voice Correction (e.g., "Nahi, teen nahi chaar fans.")
   */
  const handleApplyCorrection = (speechText: string) => {
    setIsVoiceCorrecting(false);
    const { changedField, readBackText: revisedReadBack } = correctAgreementByVoice(
      activeJob.id,
      speechText
    );
    setLastCorrectedField(changedField);
    speakText(revisedReadBack);
  };

  /**
   * Copy shareable customer link
   */
  const handleCopyLink = () => {
    const link = `${window.location.origin}/#customer-review/${activeJob.shareToken}`;
    navigator.clipboard?.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-5 pb-24">
      {/* Top Navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigate('home')}
          className="flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-slate-900 bg-white px-3 py-2 rounded-xl border border-slate-200 shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Job List</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigate('timeline')}
            className="flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
          >
            <History className="w-3.5 h-3.5" />
            <span>Timeline</span>
          </button>
        </div>
      </div>

      {/* Confirmation Status Banner */}
      <div className="mb-5">
        {isBothConfirmed ? (
          <div className="bg-emerald-50 border-2 border-emerald-400 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-3">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              <div>
                <h3 className="font-extrabold text-emerald-950 text-sm">
                  Both Confirmed (Dono taraf se manzoor)
                </h3>
                <p className="text-xs text-emerald-800">
                  Worker & Customer separately confirmed agreement v{currentVer.versionNumber}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-200 text-emerald-900">
              Active Agreement
            </span>
          </div>
        ) : isWorkerConfirmed ? (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-3">
              <CheckCircle2 className="w-6 h-6 text-amber-600" />
              <div>
                <h3 className="font-extrabold text-amber-950 text-sm">
                  Awaiting Customer Confirmation
                </h3>
                <p className="text-xs text-amber-800">
                  Electrician Rajesh confirmed. Link ready to share with {activeJob.customerName}.
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setIsCustomerView(true);
                navigate('customer_review');
              }}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold rounded-xl shadow-sm flex items-center space-x-1 shrink-0"
            >
              <span>Customer View</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3.5 flex items-center justify-between shadow-sm">
            <div className="flex items-center space-x-2.5">
              <AlertCircle className="w-5 h-5 text-blue-600" />
              <div>
                <span className="text-xs font-bold text-blue-900 block">
                  Awaiting Worker Confirmation
                </span>
                <span className="text-[11px] text-blue-700">
                  Review terms below and tap "Confirm (Sahi Hai)" to finalize.
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Spoken Read-Back Audio Card */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-3xl p-5 shadow-lg mb-5 relative overflow-hidden">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center">
              <Volume2 className="w-4 h-4 text-white" />
            </div>
            <span className="text-xs font-bold uppercase tracking-wider text-orange-200">
              Spoken Agreement Read-Back
            </span>
          </div>

          <button
            onClick={isSpeaking ? stopSpeaking : handleReadAloud}
            className={`px-3 py-1 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-sm ${
              isSpeaking
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-white text-orange-900 hover:bg-orange-50'
            }`}
          >
            {isSpeaking ? (
              <>
                <VolumeX className="w-3.5 h-3.5" />
                <span>Rokein</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span>Sunen (Play)</span>
              </>
            )}
          </button>
        </div>

        <p className="text-sm sm:text-base font-medium text-orange-50 italic leading-relaxed">
          "{readBackText}"
        </p>

        {isSpeaking && (
          <div className="flex items-center space-x-1 mt-3">
            <div className="h-2 w-1 bg-white rounded-full animate-bounce" />
            <div className="h-4 w-1 bg-white rounded-full animate-bounce [animation-delay:0.1s]" />
            <div className="h-3 w-1 bg-white rounded-full animate-bounce [animation-delay:0.2s]" />
            <div className="h-5 w-1 bg-white rounded-full animate-bounce [animation-delay:0.15s]" />
            <span className="text-xs text-orange-200 ml-2">Speaking in natural Hinglish...</span>
          </div>
        )}
      </div>

      {/* Main Structured Agreement Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm mb-6">
        {/* Customer Header */}
        <div className="border-b border-slate-100 pb-4 mb-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Grahak (Customer)
            </span>
            <h2 className="text-xl font-extrabold text-slate-900">{activeJob.customerName}</h2>
          </div>
          <div className="text-right">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Agreement Version
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
              v{currentVer.versionNumber}.0
            </span>
          </div>
        </div>

        {/* WORK ITEMS LIST */}
        <div className="mb-5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
            Tay Hua Kaam (Scope of Work):
          </span>
          <div className="space-y-2">
            {currentVer.workItems.map(item => {
              const isHighlight = item.wasCorrected || lastCorrectedField === 'fans';
              return (
                <div
                  key={item.id}
                  className={`p-3 rounded-2xl flex items-center justify-between border transition-all ${
                    isHighlight
                      ? 'bg-amber-50/80 border-amber-300 ring-2 ring-amber-200 animate-pulseSlow'
                      : 'bg-slate-50 border-slate-200/80'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-xl bg-orange-100 text-orange-800 flex items-center justify-center font-bold text-sm">
                      {item.quantity}
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 text-sm block">
                        {item.description}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {item.quantity} {item.unit || 'units'} installation
                      </span>
                    </div>
                  </div>

                  {isHighlight && (
                    <span className="text-[10px] font-extrabold text-amber-900 bg-amber-200/70 px-2 py-0.5 rounded-full flex items-center space-x-1">
                      <Sparkles className="w-3 h-3 text-amber-700" />
                      <span>Voice Corrected</span>
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* FINANCIAL SUMMARY BREAKDOWN - VISUALLY PROMINENT */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-navy-900 text-white rounded-2xl p-5 mb-5 shadow-md">
          <div className="flex items-center justify-between pb-3 border-b border-slate-700/80 text-xs">
            <span className="text-slate-300">Labour Charge (Tay Labour)</span>
            <span className="font-extrabold text-lg text-white">
              {formatINR(currentVer.labourPaise)}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-slate-700/80 text-xs">
            <div>
              <span className="text-slate-300 block">Material Condition</span>
              <span className="text-[11px] text-amber-300">
                {currentVer.materialCondition === 'charged_separately'
                  ? 'Charged separately (Labour mein shamil nahi)'
                  : 'Materials included'}
              </span>
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-amber-200 border border-slate-600">
              {currentVer.materialCondition === 'charged_separately' ? 'Alag Se' : 'Included'}
            </span>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-slate-700/80 text-xs">
            <span className="text-slate-300">Advance Received (Advance Mila)</span>
            <span className="font-bold text-emerald-400">
              {formatINR(currentVer.advancePaise)}
            </span>
          </div>

          {/* Prominent Balance */}
          <div className="flex items-center justify-between pt-3">
            <div>
              <span className="text-xs font-bold text-orange-400 uppercase tracking-wider block">
                Baaki Labour Balance
              </span>
              <span className="text-[10px] text-slate-400">Due upon completion</span>
            </div>
            <span className="text-2xl font-extrabold text-orange-400">
              {formatINR(remainingPaise)}
            </span>
          </div>
        </div>

        {/* Completion Date */}
        <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/80 flex items-center justify-between text-xs mb-6">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-orange-600" />
            <div>
              <span className="text-[10px] text-slate-400 uppercase font-semibold block">
                Completion Deadline (Asia/Kolkata)
              </span>
              <span className="font-bold text-slate-900 text-sm">
                {currentVer.completionDateDisplay}
              </span>
            </div>
          </div>
          <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-1 rounded-lg border border-slate-200">
            Kolkata IST
          </span>
        </div>

        {/* 3 PRIMARY ACTIONS: [Confirm] [Bolkar Sudhaarein] [Edit] */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {/* Option 1: Confirm (Worker explicitly confirms) */}
          <button
            onClick={() => workerConfirmAgreement(activeJob.id)}
            disabled={isWorkerConfirmed}
            className={`py-3.5 px-4 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-2 shadow-sm transition-all ${
              isWorkerConfirmed
                ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 cursor-default'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md active:scale-95'
            }`}
          >
            <Check className="w-4 h-4 stroke-[3]" />
            <span>{isWorkerConfirmed ? 'Worker Confirmed ✓' : 'Sahi Hai (Confirm)'}</span>
          </button>

          {/* Option 2: Bolkar Sudhaarein (Voice Correct) */}
          <button
            onClick={() => setIsVoiceCorrecting(true)}
            className="py-3.5 px-4 rounded-xl text-xs font-extrabold bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-md flex items-center justify-center space-x-1.5 active:scale-95"
          >
            <Mic className="w-4 h-4 animate-pulse" />
            <span>Bolkar Sudhaarein</span>
          </button>

          {/* Option 3: Edit (Manual fallback) */}
          <button
            onClick={() => setIsManualEditing(!isManualEditing)}
            className="py-3.5 px-4 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 flex items-center justify-center space-x-1.5"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit (Badlein)</span>
          </button>
        </div>
      </div>

      {/* VOICE CORRECTION MODAL / POPUP */}
      {isVoiceCorrecting && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 animate-scaleUp">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Mic className="w-5 h-5 text-orange-600 animate-pulse" />
                <h3 className="font-extrabold text-slate-900 text-base">Bolkar Sudhaarein</h3>
              </div>
              <button
                onClick={() => setIsVoiceCorrecting(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
              Boliye kya sudharna hai. Sirf wahi item badlega, baaki saari jaankari surakshit
              rahegi.
            </p>

            {/* Quick Demonstration Chips for instant test */}
            <div className="space-y-2 mb-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Sample Voice Correction Chips (Tap to Test):
              </span>
              <button
                onClick={() => handleApplyCorrection('Nahi, teen nahi chaar fans.')}
                className="w-full text-left p-3 rounded-xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-xs font-bold text-orange-950 flex items-center justify-between"
              >
                <span>"Nahi, teen nahi chaar fans."</span>
                <span className="text-[10px] text-orange-700 bg-orange-200 px-2 py-0.5 rounded-full">
                  Fans 3 → 4
                </span>
              </button>

              <button
                onClick={() => handleApplyCorrection('Labour teen hazaar hoga.')}
                className="w-full text-left p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-bold text-slate-800 flex items-center justify-between"
              >
                <span>"Labour teen hazaar hoga."</span>
                <span className="text-[10px] text-slate-600 bg-slate-200 px-2 py-0.5 rounded-full">
                  Labour ₹3,000
                </span>
              </button>
            </div>

            <div className="text-left mb-4">
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Ya yahan bolkar / likhkar dalein:
              </label>
              <input
                type="text"
                value={correctionInput}
                onChange={e => setCorrectionInput(e.target.value)}
                placeholder="e.g. chaar fans lagane hain"
                className="w-full p-2.5 text-xs rounded-xl border border-slate-300 focus:ring-2 focus:ring-orange-500 focus:outline-none"
              />
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => {
                  if (correctionInput.trim()) {
                    handleApplyCorrection(correctionInput);
                  }
                }}
                className="flex-1 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl shadow-sm"
              >
                Apply Correction
              </button>
              <button
                onClick={() => setIsVoiceCorrecting(false)}
                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SHAREABLE CUSTOMER LINK CARD (When worker confirmed) */}
      {isWorkerConfirmed && (
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Share2 className="w-4 h-4 text-emerald-600" />
              <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                Grahak Shareable Link
              </h4>
            </div>
            <span className="text-[10px] text-slate-400 font-semibold">
              No app install required for customer
            </span>
          </div>

          <div className="flex items-center space-x-2 bg-slate-50 p-2 rounded-xl border border-slate-200 text-xs font-mono text-slate-600 mb-3 truncate">
            <span className="truncate">
              {window.location.origin}/#customer-review/{activeJob.shareToken}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopyLink}
              className="flex-1 py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-sm"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Link Copied!' : 'Copy Review Link'}</span>
            </button>

            <button
              onClick={() => {
                setIsCustomerView(true);
                navigate('customer_review');
              }}
              className="flex-1 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Switch to Customer View (Demo)</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
