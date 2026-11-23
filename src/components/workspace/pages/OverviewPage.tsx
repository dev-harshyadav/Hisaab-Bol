// Workspace Page 1: Overview Dashboard
import React from 'react';
import { useApp } from '../../../context/AppContext';
import { formatINR, calculateJobFinancials } from '../../../utils/currency';
import { formatRelativeTime, formatISTDateTime } from '../../../utils/date';
import {
  Mic,
  ArrowRight,
  TrendingUp,
  Clock,
  ShieldCheck,
  AlertCircle,
  IndianRupee,
  Calendar,
  Sparkles,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';

export const OverviewPage: React.FC = () => {
  const { jobs, enterWorkspace, selectJob, setWorkspacePage } = useApp();

  // Aggregate metrics
  const aggregates = jobs.reduce(
    (acc, job) => {
      const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
      const fin = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);
      acc.totalAgreed += fin.totalConfirmedLabourPaise;
      acc.totalReceived += fin.totalPaymentsPaise;
      acc.totalBalance += fin.confirmedRemainingLabourPaise;
      return acc;
    },
    { totalAgreed: 0, totalReceived: 0, totalBalance: 0 }
  );

  const awaitingConfirmationJobs = jobs.filter(
    j => j.status === 'awaiting_customer_confirmation' || j.status === 'awaiting_worker_confirmation'
  );

  const pendingChanges = jobs.flatMap(j =>
    j.proposedChanges
      .filter(c => c.status === 'pending')
      .map(c => ({ ...c, customerName: j.customerName, jobId: j.id }))
  );

  // Recent timeline events across all jobs
  const recentEvents = jobs
    .flatMap(j => j.timeline.map(t => ({ ...t, customerName: j.customerName })))
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5);

  return (
    <div className="max-w-6xl mx-auto space-y-8 text-left">
      {/* 1. Welcoming Hero Banner with Voice Action */}
      <div className="rounded-3xl p-4 sm:p-8 bg-gradient-to-br from-[#FDFBF7] via-[#F8F5EC] to-[#EFEAE2] border border-[#E8E2D5] shadow-hisaab-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#E85B27]/10 via-[#F6A84B]/10 to-transparent rounded-full filter blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-[#E85B27] font-bold uppercase tracking-wider mb-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Electrician Workspace • Delhi-NCR</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-[#10271F] tracking-tight">
              Good morning, Rajesh.
            </h1>
            <p className="font-sans text-xs sm:text-sm lg:text-base text-[#17221D]/80 mt-1 max-w-xl">
              Your agreements are tracked, confirmed, and remembered. No verbal confusion on site.
            </p>
          </div>

          <button
            onClick={() => enterWorkspace('voice_studio')}
            className="w-full sm:w-auto px-5 sm:px-6 py-3.5 sm:py-4 rounded-full bg-[#E85B27] hover:bg-[#c5491c] text-white font-mono font-bold text-xs sm:text-sm flex items-center justify-center space-x-2.5 shadow-hisaab-md hover:shadow-glow-orange transition-all shrink-0 active:scale-98 touch-target"
          >
            <Mic className="w-4 h-4 shrink-0" />
            <span>Bolkar naya agreement banayein</span>
          </button>
        </div>

        {/* 3 Key Financial Aggregates - Highlight Outstanding Balance */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-[#E8E2D5]">
          {/* Outstanding Balance highlighted first or most prominent */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30] shadow-hisaab-md order-first sm:order-last">
            <div className="flex items-center justify-between text-[#F6A84B] mb-1">
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold">
                Outstanding Balance Due
              </span>
              <span className="text-[10px] font-mono bg-[#E85B27] text-white px-2 py-0.5 rounded-full font-bold">
                Payable
              </span>
            </div>
            <span className="font-serif text-3xl sm:text-4xl font-bold text-[#E85B27] block">
              {formatINR(aggregates.totalBalance)}
            </span>
            <span className="text-[11px] font-mono text-[#CADBD0] block mt-1">
              Due upon job completion
            </span>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#88857D] block mb-1 font-bold">
              Total Labour Agreed
            </span>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#10271F] block">
              {formatINR(aggregates.totalAgreed)}
            </span>
            <span className="text-[11px] font-mono text-[#88857D] block mt-1">
              Across {jobs.length} recorded jobs
            </span>
          </div>

          <div className="p-4 sm:p-5 rounded-2xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#88857D] block mb-1 font-bold">
              Payments Received
            </span>
            <span className="font-serif text-2xl sm:text-3xl font-bold text-emerald-800 block">
              {formatINR(aggregates.totalReceived)}
            </span>
            <span className="text-[11px] font-mono text-emerald-700 block mt-1">
              Confirmed on site
            </span>
          </div>
        </div>
      </div>

      {/* 2. Actionable Alerts (Pending Approvals / Changes) */}
      {(awaitingConfirmationJobs.length > 0 || pendingChanges.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {awaitingConfirmationJobs.length > 0 && (
            <div
              onClick={() => setWorkspacePage('awaiting')}
              className="p-5 rounded-3xl bg-amber-50/80 border border-amber-200 shadow-hisaab-sm cursor-pointer hover:border-amber-300 transition-all flex items-start justify-between group"
            >
              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-xl bg-amber-200 text-amber-900 mt-0.5">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-amber-950">
                    {awaitingConfirmationJobs.length} Agreement{awaitingConfirmationJobs.length > 1 ? 's' : ''} Awaiting Confirmation
                  </h4>
                  <p className="text-xs font-sans text-amber-800 mt-0.5">
                    {awaitingConfirmationJobs.map(j => j.customerName).join(', ')}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-amber-700 group-hover:translate-x-1 transition-transform" />
            </div>
          )}

          {pendingChanges.length > 0 && (
            <div
              onClick={() => setWorkspacePage('changes')}
              className="p-5 rounded-3xl bg-purple-50/80 border border-purple-200 shadow-hisaab-sm cursor-pointer hover:border-purple-300 transition-all flex items-start justify-between group"
            >
              <div className="flex items-start space-x-3">
                <div className="p-2.5 rounded-xl bg-purple-200 text-purple-900 mt-0.5">
                  <AlertCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-purple-950">
                    {pendingChanges.length} Change Request{pendingChanges.length > 1 ? 's' : ''} Pending
                  </h4>
                  <p className="text-xs font-sans text-purple-800 mt-0.5">
                    {pendingChanges.map(c => c.customerName).join(', ')} • +{formatINR(pendingChanges.reduce((s, c) => s + c.additionalLabourPaise, 0))}
                  </p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-purple-700 group-hover:translate-x-1 transition-transform" />
            </div>
          )}
        </div>
      )}

      {/* 3. Main Grid: Recent Agreements + Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Active Agreements List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-[#10271F]">
              Recent Agreements
            </h3>
            <button
              onClick={() => setWorkspacePage('agreements')}
              className="text-xs font-mono text-[#E85B27] hover:underline font-bold flex items-center space-x-1"
            >
              <span>View all ({jobs.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {jobs.slice(0, 3).map(job => {
              const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
              const fin = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);
              const workSummary = currentVer.workItems
                .map(i => `${i.quantity} ${i.unit || i.description}`)
                .join(', ');

              return (
                <div
                  key={job.id}
                  onClick={() => {
                    selectJob(job.id);
                    enterWorkspace('deed_review', job.id);
                  }}
                  className="p-5 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] hover:border-[#10271F]/40 shadow-hisaab-sm hover:shadow-hisaab-md transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-9 h-9 rounded-xl bg-[#EFEAE2] text-[#10271F] flex items-center justify-center font-serif text-base font-bold">
                        {job.customerName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-bold text-[#10271F] group-hover:text-[#E85B27] transition-colors">
                          {job.customerName}
                        </h4>
                        <span className="text-[11px] font-mono text-[#88857D]">
                          Due: {currentVer.completionDateDisplay}
                        </span>
                      </div>
                    </div>

                    <span className={`text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full ${
                      job.status === 'both_confirmed'
                        ? 'bg-emerald-100 text-emerald-900'
                        : job.status === 'awaiting_customer_confirmation'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-stone-100 text-stone-700'
                    }`}>
                      {job.status === 'both_confirmed' ? 'Both Confirmed ✓' : 'Awaiting Review'}
                    </span>
                  </div>

                  <p className="text-xs font-mono text-[#17221D] bg-[#EFEAE2] p-2.5 rounded-xl truncate mb-3">
                    {workSummary}
                  </p>

                  <div className="flex items-center justify-between text-xs font-mono pt-2 border-t border-[#E8E2D5]">
                    <span>Agreed: <strong>{formatINR(fin.totalConfirmedLabourPaise)}</strong></span>
                    <span>Paid: <strong className="text-emerald-700">{formatINR(fin.totalPaymentsPaise)}</strong></span>
                    <span className="text-[#E85B27] font-bold">
                      Balance: {formatINR(fin.confirmedRemainingLabourPaise)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Live Activity Timeline */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="font-serif text-2xl font-bold text-[#10271F]">
            Recent Activity
          </h3>

          <div className="p-5 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm space-y-4">
            {recentEvents.map(event => (
              <div key={event.id} className="flex items-start space-x-3 text-xs">
                <div className="w-2 h-2 rounded-full bg-[#E85B27] mt-1.5 shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[#10271F] font-sans">
                      {event.title}
                    </span>
                    <span className="text-[10px] font-mono text-[#88857D]">
                      {formatRelativeTime(event.timestamp)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#88857D] font-mono mt-0.5">
                    {event.customerName} • {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

