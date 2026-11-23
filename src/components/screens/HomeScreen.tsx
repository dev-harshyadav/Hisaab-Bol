// Screen 1: Home / Job List for the Electrician
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Job, AgreementStatus } from '../../types/agreement';
import { formatINR, calculateJobFinancials } from '../../utils/currency';
import {
  Mic,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  FileText,
  Share2,
  Calendar,
  IndianRupee,
  ChevronRight,
  Sparkles,
  Search,
  HelpCircle,
  ShieldCheck,
  User,
  WifiOff,
} from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const {
    jobs,
    selectJob,
    navigate,
    setIsCustomerView,
    startGuidedDemo,
    isOfflineSimulated,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'pending_confirmation' | 'pending_changes' | 'completed'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Compute aggregate financial summary across all jobs
  const aggregates = jobs.reduce(
    (acc, job) => {
      const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
      const fin = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);
      acc.totalAgreedLabour += fin.totalConfirmedLabourPaise;
      acc.totalReceived += fin.totalPaymentsPaise;
      acc.totalBalance += fin.confirmedRemainingLabourPaise;
      if (job.status === 'awaiting_customer_confirmation') acc.pendingConfirmations += 1;
      if (job.status === 'change_pending_approval') acc.pendingChanges += 1;
      return acc;
    },
    {
      totalAgreedLabour: 0,
      totalReceived: 0,
      totalBalance: 0,
      pendingConfirmations: 0,
      pendingChanges: 0,
    }
  );

  // Filter jobs based on active tab & search
  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.workerTrade.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeTab === 'all') return true;
    if (activeTab === 'active') return job.status !== 'completed';
    if (activeTab === 'pending_confirmation') return job.status === 'awaiting_customer_confirmation';
    if (activeTab === 'pending_changes') return job.status === 'change_pending_approval';
    if (activeTab === 'completed') return job.status === 'completed';
    return true;
  });

  const getStatusBadge = (status: AgreementStatus, synced: boolean) => {
    if (!synced || status === 'not_synced') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300">
          <WifiOff className="w-3 h-3 mr-1" />
          Not Synced
        </span>
      );
    }
    switch (status) {
      case 'draft':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-300">
            Draft
          </span>
        );
      case 'awaiting_worker_confirmation':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-900 border border-blue-300">
            <Clock className="w-3 h-3 mr-1 text-blue-700" />
            Worker Confirm Baaki
          </span>
        );
      case 'awaiting_customer_confirmation':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-300">
            <Clock className="w-3 h-3 mr-1 text-amber-700" />
            Customer Approval Baaki
          </span>
        );
      case 'both_confirmed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300">
            <ShieldCheck className="w-3 h-3 mr-1 text-emerald-700" />
            Both Confirmed ✓
          </span>
        );
      case 'change_pending_approval':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-purple-100 text-purple-900 border border-purple-300">
            <AlertCircle className="w-3 h-3 mr-1 text-purple-700" />
            Change Pending Approval
          </span>
        );
      case 'payment_recorded':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-100 text-teal-900 border border-teal-300">
            Payment Recorded
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-200 text-slate-800 border border-slate-300">
            <CheckCircle2 className="w-3 h-3 mr-1 text-slate-600" />
            Completed
          </span>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-5 pb-28">
      {/* Worker Greeting & Primary Call to Action */}
      <div className="bg-gradient-to-br from-white via-orange-50/40 to-amber-50/60 rounded-3xl p-5 sm:p-6 border border-orange-200/70 shadow-sm mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xl">⚡</span>
              <h2 className="text-2xl font-bold text-slate-900">Namaste, Rajesh ji</h2>
            </div>
            <p className="text-sm text-slate-600 mt-0.5">
              Residential Electrician • Delhi-NCR (Shivalik & Noida Belt)
            </p>
            <p className="text-xs font-medium text-orange-700 mt-2 bg-orange-100/60 inline-block px-2.5 py-1 rounded-lg">
              "If it was agreed, it should be remembered."
            </p>
          </div>

          {/* Prominent NAYA KAAM Action */}
          <button
            onClick={() => navigate('voice_capture')}
            className="group relative flex items-center justify-center space-x-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-6 py-4 rounded-2xl shadow-touch hover:shadow-xl transition-all transform active:scale-95"
          >
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
              <Mic className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div className="text-left">
              <div className="text-xs uppercase font-extrabold tracking-wider text-orange-200">
                Voice Agreement
              </div>
              <div className="text-lg font-extrabold text-white">Naya Kaam Bolkar Likhein</div>
            </div>
            <ChevronRight className="w-5 h-5 text-orange-200 ml-1 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Quick Balance Overview */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-4 mt-5 pt-4 border-t border-orange-200/50">
          <div className="bg-white/80 p-3 sm:p-3.5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider block">
              Kul Agreed Labour
            </span>
            <span className="text-base sm:text-xl font-extrabold text-slate-900 mt-0.5 block">
              {formatINR(aggregates.totalAgreedLabour)}
            </span>
          </div>

          <div className="bg-white/80 p-3 sm:p-3.5 rounded-2xl border border-slate-200 shadow-sm">
            <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider block">
              Mila Hua Payment
            </span>
            <span className="text-base sm:text-xl font-extrabold text-emerald-700 mt-0.5 block">
              {formatINR(aggregates.totalReceived)}
            </span>
          </div>

          <div className="bg-white/80 p-3 sm:p-3.5 rounded-2xl border border-orange-200 bg-orange-50/40 shadow-sm">
            <span className="text-[11px] font-bold text-orange-800 uppercase tracking-wider block">
              Baaki Labour
            </span>
            <span className="text-base sm:text-xl font-extrabold text-orange-600 mt-0.5 block">
              {formatINR(aggregates.totalBalance)}
            </span>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Quick Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-4">
        {/* Tabs */}
        <div className="flex items-center space-x-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs font-semibold">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-2 rounded-xl whitespace-nowrap transition-colors ${
              activeTab === 'all'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Sabhi ({jobs.length})
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`px-3 py-2 rounded-xl whitespace-nowrap transition-colors ${
              activeTab === 'active'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Chalu Kaam
          </button>
          <button
            onClick={() => setActiveTab('pending_confirmation')}
            className={`px-3 py-2 rounded-xl whitespace-nowrap transition-colors ${
              activeTab === 'pending_confirmation'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Awaiting Customer ({aggregates.pendingConfirmations})
          </button>
          <button
            onClick={() => setActiveTab('pending_changes')}
            className={`px-3 py-2 rounded-xl whitespace-nowrap transition-colors ${
              activeTab === 'pending_changes'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Changes ({aggregates.pendingChanges})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`px-3 py-2 rounded-xl whitespace-nowrap transition-colors ${
              activeTab === 'completed'
                ? 'bg-slate-900 text-white shadow-sm'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            Poora Hua
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Grahak ka naam..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full sm:w-48 pl-9 pr-3 py-2 bg-white rounded-xl text-xs border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 shadow-sm"
          />
        </div>
      </div>

      {/* Job Cards List */}
      <div className="space-y-3.5">
        {filteredJobs.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 shadow-sm">
            <p className="text-slate-500 text-sm">Koi kaam nahi mila.</p>
          </div>
        ) : (
          filteredJobs.map(job => {
            const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
            const fin = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);
            const workSummary = currentVer.workItems
              .map(i => `${i.quantity} ${i.unit || i.description}`)
              .join(', ');

            return (
              <div
                key={job.id}
                className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-sm hover:shadow-md transition-all group"
              >
                {/* Top Row: Customer Name & Status Badge */}
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div className="flex items-center space-x-2.5">
                    <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-800 font-bold flex items-center justify-center text-sm shadow-inner">
                      {job.customerName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base leading-tight">
                        {job.customerName}
                      </h3>
                      <p className="text-xs text-slate-500">{job.customerPhone || 'Delhi-NCR'}</p>
                    </div>
                  </div>
                  <div>{getStatusBadge(job.status, job.synced)}</div>
                </div>

                {/* Brief description of work */}
                <div className="bg-slate-50 rounded-xl p-2.5 mb-3 border border-slate-100 text-xs text-slate-700 font-medium flex items-center justify-between">
                  <span className="truncate pr-2">{workSummary}</span>
                  <span className="shrink-0 text-slate-500 text-[11px] flex items-center">
                    <Calendar className="w-3 h-3 mr-1 text-slate-400" />
                    {currentVer.completionDateDisplay}
                  </span>
                </div>

                {/* Financial Row: Labour, Received, Balance */}
                <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-xl bg-slate-50/70 mb-3 border border-slate-200/60 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block font-semibold">
                      Agreed Labour
                    </span>
                    <span className="font-bold text-slate-900 text-sm">
                      {formatINR(fin.totalConfirmedLabourPaise)}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block font-semibold">
                      Received
                    </span>
                    <span className="font-bold text-emerald-700 text-sm">
                      {formatINR(fin.totalPaymentsPaise)}
                    </span>
                  </div>

                  <div>
                    <span className="text-[10px] text-orange-800 uppercase block font-bold">
                      Baaki Balance
                    </span>
                    <span className="font-extrabold text-orange-600 text-sm">
                      {formatINR(fin.confirmedRemainingLabourPaise)}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-semibold">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        selectJob(job.id);
                        setIsCustomerView(false);
                        navigate('agreement_review');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-800 border border-orange-200 flex items-center space-x-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Agreement</span>
                    </button>

                    <button
                      onClick={() => {
                        selectJob(job.id);
                        setIsCustomerView(false);
                        navigate('timeline');
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center space-x-1"
                    >
                      <Clock className="w-3.5 h-3.5" />
                      <span>Timeline & Hisaab</span>
                    </button>
                  </div>

                  {/* Switch to customer view demo */}
                  <button
                    onClick={() => {
                      selectJob(job.id);
                      setIsCustomerView(true);
                      navigate('customer_review');
                    }}
                    className="text-emerald-700 hover:text-emerald-800 font-bold flex items-center space-x-1"
                    title="Preview customer-facing review link"
                  >
                    <span>Customer Link</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Floating Bottom Voice Shortcut (Ask question or Start new job) */}
      <div className="fixed bottom-4 left-0 right-0 max-w-md mx-auto px-4 z-20">
        <div className="bg-slate-900/95 backdrop-blur-md text-white p-2.5 rounded-2xl shadow-2xl border border-slate-700 flex items-center justify-between">
          <button
            onClick={() => navigate('qa_memory')}
            className="flex-1 flex items-center space-x-2 px-3 py-2 rounded-xl hover:bg-slate-800 text-xs font-semibold transition-colors text-amber-300"
          >
            <HelpCircle className="w-4 h-4" />
            <span>"Kitna baaki hai?" Poochhein</span>
          </button>

          <div className="h-5 w-px bg-slate-700 mx-1" />

          <button
            onClick={() => navigate('voice_capture')}
            className="flex items-center space-x-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-all"
          >
            <Mic className="w-4 h-4 animate-pulse" />
            <span>Naya Kaam</span>
          </button>
        </div>
      </div>
    </div>
  );
};
