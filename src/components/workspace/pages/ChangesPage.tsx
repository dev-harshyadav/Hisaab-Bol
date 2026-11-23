// Workspace Page 4: Changes & Amendments Management
import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { formatINR } from '../../../utils/currency';
import { formatISTDateTime } from '../../../utils/date';
import {
  AlertCircle,
  Sparkles,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Mic,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ChangesPage: React.FC = () => {
  const { jobs, approveAdditionalWork, rejectAdditionalWork, proposeAdditionalWork, activeJobId } = useApp();
  const [isProposing, setIsProposing] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(activeJobId || jobs[0]?.id || '');
  const [description, setDescription] = useState('');
  const [labourAmount, setLabourAmount] = useState('400');
  const [transcript, setTranscript] = useState('');

  // Collect all changes across jobs
  const allChanges = jobs.flatMap(job =>
    job.proposedChanges.map(c => ({
      ...c,
      jobId: job.id,
      customerName: job.customerName,
    }))
  );

  const pendingChanges = allChanges.filter(c => c.status === 'pending');
  const resolvedChanges = allChanges.filter(c => c.status !== 'pending');

  const handleCreateProposal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim() || !selectedJobId) return;
    const amountPaise = Math.round(parseFloat(labourAmount || '0') * 100);
    proposeAdditionalWork(selectedJobId, {
      description,
      additionalLabourPaise: amountPaise,
      transcript: transcript || `${description}, ₹${labourAmount} extra labour.`,
    });
    setDescription('');
    setTranscript('');
    setIsProposing(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 text-left">
      {/* Top Banner explaining the Core Differentiator */}
      <div className="rounded-3xl p-6 sm:p-8 bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-purple-700 font-bold uppercase tracking-wider mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Core Differentiator: Immutable Amendments</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#10271F]">
            Changes & Amendments
          </h2>
          <p className="font-sans text-xs sm:text-sm text-[#88857D] mt-1 max-w-xl">
            When work scope expands on site, Hisaab Bol never silently overwrites the original deed.
            Every addition is recorded as an amendment requiring explicit mutual approval.
          </p>
        </div>

        <button
          onClick={() => setIsProposing(!isProposing)}
          className="px-5 py-3 rounded-full bg-[#10271F] hover:bg-[#1E3B30] text-white font-mono text-xs font-bold flex items-center space-x-2 shadow-hisaab-sm shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F6A84B]" />
          <span>Propose Additional Work</span>
        </button>
      </div>

      {/* PROPOSE AMENDMENT FORM MODAL */}
      <AnimatePresence>
        {isProposing && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 rounded-3xl bg-purple-50/90 border-2 border-purple-300 shadow-hisaab-md"
          >
            <h3 className="font-serif text-2xl font-bold text-purple-950 mb-1">
              Propose New Work Scope
            </h3>
            <p className="text-xs font-sans text-purple-800 mb-4">
              Enter extra work requested on site. The confirmed total will not update until the customer approves.
            </p>

            <form onSubmit={handleCreateProposal} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                    Select Customer Job:
                  </label>
                  <select
                    value={selectedJobId}
                    onChange={e => setSelectedJobId(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-white border border-purple-200 text-[#10271F] font-sans font-semibold focus:outline-none focus:ring-2 focus:ring-purple-600"
                  >
                    {jobs.map(j => (
                      <option key={j.id} value={j.id}>
                        {j.customerName} ({j.workerTrade})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                    Additional Labour (₹):
                  </label>
                  <input
                    type="number"
                    inputMode="numeric"
                    value={labourAmount}
                    onChange={e => setLabourAmount(e.target.value)}
                    placeholder="e.g. 400"
                    className="w-full p-3 rounded-xl bg-white border border-purple-200 text-[#10271F] font-bold focus:outline-none focus:ring-2 focus:ring-purple-600 min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                  Description of Extra Work:
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="e.g. 2 Extra Power Sockets for AC line"
                  className="w-full p-3 rounded-xl bg-white border border-purple-200 text-[#10271F] font-sans font-medium focus:outline-none focus:ring-2 focus:ring-purple-600 min-h-[44px]"
                />
              </div>

              <div>
                <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                  Spoken Note / Voice Transcript (Optional):
                </label>
                <input
                  type="text"
                  value={transcript}
                  onChange={e => setTranscript(e.target.value)}
                  placeholder="e.g. Do extra sockets lagane hain, chaar sau labour extra."
                  className="w-full p-3 rounded-xl bg-white border border-purple-200 text-[#10271F] italic focus:outline-none focus:ring-2 focus:ring-purple-600 min-h-[44px]"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-purple-700 hover:bg-purple-600 text-white font-mono font-bold text-xs touch-target flex items-center justify-center"
                >
                  Submit Proposal
                </button>
                <button
                  type="button"
                  onClick={() => setIsProposing(false)}
                  className="px-4 py-3 rounded-full bg-white text-stone-600 font-mono text-xs border border-purple-200 touch-target flex items-center justify-center"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* PENDING AMENDMENTS SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl font-bold text-[#10271F]">
            Pending Customer Decisions ({pendingChanges.length})
          </h3>
          <span className="text-xs font-mono text-purple-700 font-bold bg-purple-100 px-3 py-1 rounded-full">
            Awaiting Confirmation
          </span>
        </div>

        {pendingChanges.length === 0 ? (
          <div className="p-8 text-center rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5]">
            <p className="text-xs font-mono text-[#88857D]">
              No change proposals currently awaiting customer approval.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {pendingChanges.map(change => (
              <div
                key={change.id}
                className="p-5 rounded-3xl bg-[#FDFBF7] border-2 border-purple-300 shadow-hisaab-sm space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-purple-800 font-bold block mb-0.5">
                      Customer: {change.customerName}
                    </span>
                    <h4 className="font-serif text-xl font-bold text-[#10271F]">
                      {change.description}
                    </h4>
                  </div>
                  <span className="font-serif text-2xl font-bold text-purple-800">
                    +{formatINR(change.additionalLabourPaise)}
                  </span>
                </div>

                {change.transcript && (
                  <div className="p-3 rounded-xl bg-purple-50 text-xs font-mono text-purple-900 italic">
                    "{change.transcript}"
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-[#E8E2D5] text-xs font-mono">
                  <span className="text-[#88857D]">
                    Proposed {formatISTDateTime(change.proposedAt)}
                  </span>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => approveAdditionalWork(change.jobId, change.id)}
                      className="px-4 py-1.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-bold flex items-center space-x-1"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Approve (+{formatINR(change.additionalLabourPaise)})</span>
                    </button>
                    <button
                      onClick={() => rejectAdditionalWork(change.jobId, change.id)}
                      className="px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700"
                    >
                      Decline
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* RESOLVED AMENDMENTS AUDIT LOG */}
      <div className="space-y-4 pt-4 border-t border-[#E8E2D5]">
        <h3 className="font-serif text-2xl font-bold text-[#10271F]">
          Amendment History ({resolvedChanges.length})
        </h3>

        {resolvedChanges.length === 0 ? (
          <div className="p-8 text-center rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5]">
            <p className="text-xs font-mono text-[#88857D]">No resolved amendments yet.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {resolvedChanges.map(change => (
              <div
                key={change.id}
                className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#E8E2D5] flex items-center justify-between text-xs font-mono"
              >
                <div>
                  <span className="font-bold text-[#10271F] font-serif text-base block">
                    {change.customerName}: {change.description}
                  </span>
                  <span className="text-[#88857D]">
                    Resolved {formatISTDateTime(change.resolvedAt || change.proposedAt)}
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  <span className="font-bold text-sm">
                    +{formatINR(change.additionalLabourPaise)}
                  </span>
                  {change.status === 'approved' ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                      Approved ✓
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-stone-100 text-stone-600">
                      Declined
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

