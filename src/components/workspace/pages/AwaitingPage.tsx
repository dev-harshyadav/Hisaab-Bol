// Workspace Page 3: Awaiting Confirmation
import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { formatINR, calculateJobFinancials } from '../../../utils/currency';
import { formatRelativeTime } from '../../../utils/date';
import {
  Clock,
  CheckCircle2,
  Share2,
  ExternalLink,
  ShieldCheck,
  Calendar,
  UserCheck,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';

export const AwaitingPage: React.FC = () => {
  const { jobs, workerConfirmAgreement, selectJob, enterWorkspace, setCurrentView, setIsCustomerView } = useApp();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const awaitingJobs = jobs.filter(
    j => j.status === 'awaiting_customer_confirmation' || j.status === 'awaiting_worker_confirmation'
  );

  const handleCopyLink = (jobId: string, shareToken?: string) => {
    const url = `${window.location.origin}/#customer-review/${shareToken || jobId}`;
    navigator.clipboard.writeText(url);
    setCopiedId(jobId);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handlePreviewCustomer = (jobId: string) => {
    selectJob(jobId);
    setIsCustomerView(true);
    setCurrentView('customer');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 text-left">
      <div>
        <h2 className="font-serif text-3xl font-bold text-[#10271F]">
          Awaiting Confirmation ({awaitingJobs.length})
        </h2>
        <p className="text-xs font-mono text-[#88857D] mt-0.5">
          Agreements waiting for electrician or customer confirmation before work begins
        </p>
      </div>

      {awaitingJobs.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] space-y-2">
          <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
          <h3 className="font-serif text-lg font-bold text-[#10271F]">All Caught Up!</h3>
          <p className="text-xs font-mono text-[#88857D]">
            There are no agreements currently pending confirmation.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {awaitingJobs.map(job => {
            const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
            const fin = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);
            const isWorkerPending = !currentVer.workerConfirmedAt;
            const isCustomerPending = !currentVer.customerConfirmedAt;

            return (
              <div
                key={job.id}
                className="p-6 rounded-3xl bg-[#FDFBF7] border-2 border-amber-200/80 shadow-hisaab-md space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E8E2D5]">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-amber-800 font-bold block mb-1">
                      Action Required
                    </span>
                    <h3 className="font-serif text-2xl font-bold text-[#10271F]">
                      {job.customerName}
                    </h3>
                    <span className="text-xs font-mono text-[#88857D]">
                      Created {formatRelativeTime(job.createdAt)} • Target: {currentVer.completionDateDisplay}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {isWorkerPending ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-100 text-blue-900 border border-blue-200">
                        <Clock className="w-3.5 h-3.5 mr-1 text-blue-700" />
                        Electrician Review Needed
                      </span>
                    ) : isCustomerPending ? (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-100 text-amber-900 border border-amber-300">
                        <Clock className="w-3.5 h-3.5 mr-1 text-amber-700" />
                        Waiting for Customer Approval
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* Scope & Financial summary */}
                <div className="p-4 rounded-2xl bg-[#EFEAE2] text-xs font-mono">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase text-[#88857D] font-bold">Scope of Work</span>
                    <span className="font-bold text-[#10271F]">Labour: {formatINR(fin.totalConfirmedLabourPaise)}</span>
                  </div>
                  <div className="space-y-1 font-sans text-sm font-medium text-[#10271F]">
                    {currentVer.workItems.map((item, idx) => (
                      <div key={idx}>
                        • {item.quantity} {item.unit || item.description}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2 pt-2">
                  {isWorkerPending && (
                    <button
                      onClick={() => workerConfirmAgreement(job.id)}
                      className="px-5 py-3 rounded-full bg-[#10271F] hover:bg-[#1E3B30] text-white font-mono text-xs font-bold flex items-center justify-center space-x-1.5 shadow-hisaab-sm touch-target"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F6A84B]" />
                      <span>Confirm as Electrician</span>
                    </button>
                  )}

                  <button
                    onClick={() => handleCopyLink(job.id, job.shareToken)}
                    className="px-4 py-3 rounded-full bg-[#EFEAE2] hover:bg-stone-200 text-[#17221D] font-mono text-xs font-semibold flex items-center justify-center space-x-1.5 border border-[#E8E2D5] touch-target"
                  >
                    {copiedId === job.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>WhatsApp Link Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#88857D]" />
                        <span>Copy Share Link</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => handlePreviewCustomer(job.id)}
                    className="px-4 py-3 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-mono text-xs font-bold flex items-center justify-center space-x-1.5 border border-emerald-300 touch-target"
                  >
                    <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>Customer Link Preview</span>
                  </button>

                  <button
                    onClick={() => enterWorkspace('deed_review', job.id)}
                    className="px-4 py-3 rounded-full bg-[#FDFBF7] text-[#17221D] font-mono text-xs font-semibold border border-[#E8E2D5] sm:ml-auto hover:bg-[#EFEAE2] touch-target text-center"
                  >
                    <span>Open Deed →</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

