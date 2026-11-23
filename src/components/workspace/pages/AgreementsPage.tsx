// Workspace Page 2: Full Agreements Ledger
import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { AgreementStatus, Job } from '../../../types/agreement';
import { formatINR, calculateJobFinancials } from '../../../utils/currency';
import {
  Search,
  FileText,
  Clock,
  ShieldCheck,
  AlertCircle,
  Calendar,
  ExternalLink,
  ChevronRight,
  Filter,
  Mic,
  ArrowRight,
  X,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AgreementsPage: React.FC = () => {
  const { jobs, selectJob, enterWorkspace, navigate } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'confirmed' | 'awaiting' | 'changes'>('all');
  const [selectedDrawerJob, setSelectedDrawerJob] = useState<Job | null>(null);

  const filteredJobs = jobs.filter(j => {
    const matchesSearch =
      j.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.workerTrade.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (j.customerPhone && j.customerPhone.includes(searchQuery));
    if (!matchesSearch) return false;

    if (statusFilter === 'confirmed') return j.status === 'both_confirmed';
    if (statusFilter === 'awaiting')
      return j.status === 'awaiting_customer_confirmation' || j.status === 'awaiting_worker_confirmation';
    if (statusFilter === 'changes') return j.status === 'change_pending_approval';
    return true;
  });

  const getStatusBadge = (status: AgreementStatus) => {
    switch (status) {
      case 'both_confirmed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-100 text-emerald-900 border border-emerald-300">
            <ShieldCheck className="w-3 h-3 mr-1 text-emerald-700" />
            Both Confirmed ✓
          </span>
        );
      case 'awaiting_customer_confirmation':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-amber-100 text-amber-900 border border-amber-300">
            <Clock className="w-3 h-3 mr-1 text-amber-700" />
            Awaiting Customer
          </span>
        );
      case 'change_pending_approval':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-purple-100 text-purple-900 border border-purple-300">
            <AlertCircle className="w-3 h-3 mr-1 text-purple-700" />
            Change Pending
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-stone-100 text-stone-700">
            Draft
          </span>
        );
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 text-left">
      {/* Top Header & Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-3xl font-bold text-[#10271F]">
            Agreements Ledger
          </h2>
          <p className="text-xs font-mono text-[#88857D] mt-0.5">
            Complete list of recorded, confirmed, and active agreements ({filteredJobs.length} shown)
          </p>
        </div>

        <button
          onClick={() => enterWorkspace('voice_studio')}
          className="px-5 py-2.5 rounded-full bg-[#E85B27] hover:bg-[#c5491c] text-white font-mono text-xs font-bold flex items-center space-x-2 shadow-hisaab-sm shrink-0"
        >
          <Mic className="w-3.5 h-3.5" />
          <span>New Agreement</span>
        </button>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-2.5 sm:p-3 rounded-2xl bg-[#FDFBF7] border border-[#E8E2D5]">
        <div className="flex items-center space-x-1.5 font-mono text-xs overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => setStatusFilter('all')}
            className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap touch-target flex items-center justify-center ${
              statusFilter === 'all'
                ? 'bg-[#10271F] text-[#F8F5EC] font-bold'
                : 'text-[#17221D] hover:bg-[#EFEAE2]'
            }`}
          >
            All ({jobs.length})
          </button>
          <button
            onClick={() => setStatusFilter('confirmed')}
            className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap touch-target flex items-center justify-center ${
              statusFilter === 'confirmed'
                ? 'bg-[#10271F] text-[#F8F5EC] font-bold'
                : 'text-[#17221D] hover:bg-[#EFEAE2]'
            }`}
          >
            Confirmed ({jobs.filter(j => j.status === 'both_confirmed').length})
          </button>
          <button
            onClick={() => setStatusFilter('awaiting')}
            className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap touch-target flex items-center justify-center ${
              statusFilter === 'awaiting'
                ? 'bg-[#10271F] text-[#F8F5EC] font-bold'
                : 'text-[#17221D] hover:bg-[#EFEAE2]'
            }`}
          >
            Awaiting ({jobs.filter(j => j.status === 'awaiting_customer_confirmation').length})
          </button>
          <button
            onClick={() => setStatusFilter('changes')}
            className={`px-3 py-1.5 rounded-xl transition-all whitespace-nowrap touch-target flex items-center justify-center ${
              statusFilter === 'changes'
                ? 'bg-[#10271F] text-[#F8F5EC] font-bold'
                : 'text-[#17221D] hover:bg-[#EFEAE2]'
            }`}
          >
            Pending Changes ({jobs.filter(j => j.status === 'change_pending_approval').length})
          </button>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#88857D] absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search customer name..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-8 pr-3 py-2 rounded-full text-xs font-sans bg-[#EFEAE2] border border-[#E8E2D5] focus:outline-none focus:ring-2 focus:ring-[#10271F] w-full sm:w-56"
          />
        </div>
      </div>

      {/* Agreements Cards Grid */}
      <div className="space-y-3.5">
        {filteredJobs.map(job => {
          const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
          const fin = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);
          const workSummary = currentVer.workItems
            .map(i => `${i.quantity} ${i.unit || i.description}`)
            .join(', ');

          return (
            <div
              key={job.id}
              onClick={() => setSelectedDrawerJob(job)}
              className="p-5 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] hover:border-[#10271F]/40 shadow-hisaab-sm hover:shadow-hisaab-md transition-all cursor-pointer group"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#EFEAE2] text-[#10271F] flex items-center justify-center font-serif text-lg font-bold">
                    {job.customerName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#10271F] group-hover:text-[#E85B27] transition-colors">
                      {job.customerName}
                    </h3>
                    <span className="text-xs font-mono text-[#88857D]">
                      {job.workerTrade} • {job.customerPhone || 'Delhi-NCR'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {getStatusBadge(job.status)}
                </div>
              </div>

              {/* Scope Box */}
              <div className="p-3.5 rounded-2xl bg-[#EFEAE2] text-xs font-mono text-[#17221D] flex items-center justify-between mb-3.5">
                <span className="font-medium truncate pr-4">{workSummary}</span>
                <span className="shrink-0 text-stone-600 font-semibold text-[11px]">
                  Target: {currentVer.completionDateDisplay}
                </span>
              </div>

              {/* Financial Row (Responsive Grid on Mobile, Flex Row on Desktop) */}
              <div className="grid grid-cols-2 sm:flex sm:items-center sm:justify-between gap-2 text-xs font-mono pt-3 border-t border-[#E8E2D5]">
                <span>Agreed: <strong>{formatINR(fin.totalConfirmedLabourPaise)}</strong></span>
                <span>Paid: <strong className="text-emerald-700">{formatINR(fin.totalPaymentsPaise)}</strong></span>
                <span className="text-[#E85B27] font-bold">
                  Bal: {formatINR(fin.confirmedRemainingLabourPaise)}
                </span>
                <span className="text-[#10271F] font-bold group-hover:underline flex items-center justify-end sm:justify-start space-x-1">
                  <span>View Deed</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          );
        })}

        {filteredJobs.length === 0 && (
          <div className="p-12 text-center rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5]">
            <p className="text-xs font-mono text-[#88857D]">No agreements match this search.</p>
          </div>
        )}
      </div>

      {/* DETAIL MODAL / BOTTOM SHEET */}
      <AnimatePresence>
        {selectedDrawerJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#071E17]/70 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 text-left"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-[#FDFBF7] rounded-t-3xl sm:rounded-3xl p-5 sm:p-8 max-w-lg w-full border border-[#E8E2D5] shadow-2xl overflow-y-auto max-h-[85vh] pb-[max(1.5rem,env(safe-area-inset-bottom,0px))]"
            >
              <div className="flex items-center justify-between pb-3.5 border-b border-[#E8E2D5] mb-4">
                <div>
                  <span className="text-[10px] font-mono text-[#88857D] uppercase tracking-wider block">
                    Agreement Record Detail
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#10271F]">
                    {selectedDrawerJob.customerName}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedDrawerJob(null)}
                  className="w-10 h-10 rounded-full bg-[#EFEAE2] flex items-center justify-center text-stone-600 hover:text-stone-900 touch-target"
                  aria-label="Close details"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Detail Content */}
              <div className="space-y-4 text-xs font-mono">
                <div className="p-3.5 rounded-2xl bg-[#EFEAE2] border border-[#E8E2D5]">
                  <span className="text-[10px] text-[#88857D] uppercase block mb-1">
                    Agreed Scope:
                  </span>
                  <div className="space-y-1 font-sans font-medium text-sm text-[#10271F]">
                    {selectedDrawerJob.versions[selectedDrawerJob.currentVersionIndex]?.workItems.map(
                      (item, i) => (
                        <div key={i}>
                          • {item.quantity} {item.unit || item.description}
                        </div>
                      )
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="p-3 rounded-xl bg-[#EFEAE2]">
                    <span className="text-[10px] text-[#88857D] block uppercase">Labour</span>
                    <span className="font-serif text-lg font-bold text-[#10271F]">
                      {formatINR(
                        selectedDrawerJob.versions[selectedDrawerJob.currentVersionIndex]?.labourPaise || 0
                      )}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#EFEAE2]">
                    <span className="text-[10px] text-[#88857D] block uppercase">Advance</span>
                    <span className="font-serif text-lg font-bold text-emerald-700">
                      {formatINR(
                        selectedDrawerJob.versions[selectedDrawerJob.currentVersionIndex]?.advancePaise || 0
                      )}
                    </span>
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#10271F] text-[#F8F5EC] flex items-center justify-between">
                  <span>Balance Due on Completion:</span>
                  <span className="font-serif text-xl font-bold text-[#E85B27]">
                    {formatINR(
                      (selectedDrawerJob.versions[selectedDrawerJob.currentVersionIndex]?.labourPaise || 0) -
                        (selectedDrawerJob.versions[selectedDrawerJob.currentVersionIndex]?.advancePaise || 0)
                    )}
                  </span>
                </div>

                <div className="pt-2 flex items-center space-x-2">
                  <button
                    onClick={() => {
                      selectJob(selectedDrawerJob.id);
                      setSelectedDrawerJob(null);
                      enterWorkspace('deed_review', selectedDrawerJob.id);
                    }}
                    className="flex-1 py-2.5 rounded-full bg-[#10271F] text-white font-mono text-xs font-bold flex items-center justify-center space-x-1"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Open Full Deed</span>
                  </button>

                  <button
                    onClick={() => {
                      selectJob(selectedDrawerJob.id);
                      setSelectedDrawerJob(null);
                      enterWorkspace('timeline_audit', selectedDrawerJob.id);
                    }}
                    className="flex-1 py-2.5 rounded-full bg-[#EFEAE2] text-[#10271F] font-mono text-xs font-bold flex items-center justify-center space-x-1 border border-[#E8E2D5]"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>View Timeline</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

