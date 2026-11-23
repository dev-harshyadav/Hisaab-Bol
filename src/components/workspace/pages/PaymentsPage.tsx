// Workspace Page 5: Dedicated Payments & Financial Records
import React, { useState } from 'react';
import { useApp } from '../../../context/AppContext';
import { formatINR, calculateJobFinancials } from '../../../utils/currency';
import { formatISTDateTime, formatRelativeTime } from '../../../utils/date';
import {
  IndianRupee,
  Plus,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  UserCheck,
  Receipt,
  Mic,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const PaymentsPage: React.FC = () => {
  const {
    jobs,
    recordPayment,
    acknowledgePayment,
    disputePayment,
    activeJobId,
  } = useApp();

  const [isRecordingPayment, setIsRecordingPayment] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(activeJobId || jobs[0]?.id || '');
  const [paymentAmount, setPaymentAmount] = useState('1000');
  const [paymentNotes, setPaymentNotes] = useState('');
  const [spokenTranscript, setSpokenTranscript] = useState('');

  // Collect all payments across all agreements
  const allPayments = jobs.flatMap(job => {
    const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
    return job.payments.map(payment => ({
      ...payment,
      customerName: job.customerName,
      workerTrade: job.workerTrade,
      jobId: job.id,
      agreementSummary: currentVer.workItems.map(i => `${i.quantity} ${i.unit || i.description}`).join(', '),
    }));
  }).sort((a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime());

  // Aggregate totals
  const totalReceivedPaise = allPayments.reduce((sum, p) => sum + p.amountPaise, 0);

  const totalAgreedPaise = jobs.reduce((sum, job) => {
    const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
    const fin = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);
    return sum + fin.totalConfirmedLabourPaise;
  }, 0);

  const totalBalancePaise = Math.max(0, totalAgreedPaise - totalReceivedPaise);

  const handleRecordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJobId || !paymentAmount) return;
    const amountPaise = Math.round(parseFloat(paymentAmount) * 100);
    recordPayment(
      selectedJobId,
      amountPaise,
      paymentNotes || 'Payment received on site',
      spokenTranscript || `₹${paymentAmount} payment mila.`
    );
    setPaymentNotes('');
    setSpokenTranscript('');
    setIsRecordingPayment(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 text-left">
      {/* 1. Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono text-[#E85B27] uppercase tracking-wider font-bold block mb-1">
            Financial Ledger & Cash Records
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#10271F]">
            Payment Records & Balances
          </h2>
          <p className="text-xs font-mono text-[#88857D] mt-0.5">
            Transparent tracking of advances, on-site installments, and outstanding customer balances
          </p>
        </div>

        <button
          onClick={() => setIsRecordingPayment(!isRecordingPayment)}
          className="px-5 py-3 rounded-full bg-[#10271F] hover:bg-[#1E3B30] text-white font-mono text-xs font-bold flex items-center space-x-2 shadow-hisaab-sm shrink-0"
        >
          <Plus className="w-4 h-4 text-[#F6A84B]" />
          <span>Record New Payment</span>
        </button>
      </div>

      {/* 2. Financial Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm">
          <div className="flex items-center justify-between text-[#88857D] mb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold">
              Total Labour Value
            </span>
            <Receipt className="w-4 h-4 text-stone-400" />
          </div>
          <span className="font-serif text-3xl font-bold text-[#10271F]">
            {formatINR(totalAgreedPaise)}
          </span>
          <span className="text-[11px] font-mono text-[#88857D] block mt-1">
            Across {jobs.length} active jobs
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm">
          <div className="flex items-center justify-between text-[#88857D] mb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold">
              Payments Received
            </span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <span className="font-serif text-3xl font-bold text-emerald-800">
            {formatINR(totalReceivedPaise)}
          </span>
          <span className="text-[11px] font-mono text-emerald-700 block mt-1">
            {allPayments.length} transactions recorded
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30] shadow-hisaab-md">
          <div className="flex items-center justify-between text-[#F6A84B] mb-1">
            <span className="text-[10px] font-mono uppercase tracking-widest font-bold">
              Outstanding Balance Due
            </span>
            <Clock className="w-4 h-4 text-[#E85B27]" />
          </div>
          <span className="font-serif text-3xl font-bold text-[#E85B27]">
            {formatINR(totalBalancePaise)}
          </span>
          <span className="text-[11px] font-mono text-[#CADBD0] block mt-1">
            Payable upon job completion
          </span>
        </div>
      </div>

      {/* 3. RECORD PAYMENT FORM MODAL / DRAWER */}
      <AnimatePresence>
        {isRecordingPayment && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 rounded-3xl bg-emerald-50/90 border-2 border-emerald-300 shadow-hisaab-md"
          >
            <h3 className="font-serif text-2xl font-bold text-emerald-950 mb-1">
              Record Payment from Customer
            </h3>
            <p className="text-xs font-sans text-emerald-800 mb-4">
              Log an installment or final payment. This will immediately update the agreement balance and notify the customer.
            </p>

            <form onSubmit={handleRecordSubmit} className="space-y-4 text-xs font-mono">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                    Select Customer:
                  </label>
                  <select
                    value={selectedJobId}
                    onChange={e => setSelectedJobId(e.target.value)}
                    className="w-full p-3 rounded-xl bg-white border border-emerald-300 text-[#10271F] font-sans font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600 min-h-[44px]"
                  >
                    {jobs.map(j => (
                      <option key={j.id} value={j.id}>
                        {j.customerName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                    Amount Received (₹):
                  </label>
                  <input
                    type="number"
                    inputMode="numeric"
                    value={paymentAmount}
                    onChange={e => setPaymentAmount(e.target.value)}
                    placeholder="e.g. 1000"
                    className="w-full p-3 rounded-xl bg-white border border-emerald-300 text-[#10271F] font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600 min-h-[44px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#88857D] uppercase font-bold text-[10px] mb-1">
                  Payment Mode / Note:
                </label>
                <input
                  type="text"
                  value={paymentNotes}
                  onChange={e => setPaymentNotes(e.target.value)}
                  placeholder="e.g. Cash received at site / UPI transaction"
                  className="w-full p-3 rounded-xl bg-white border border-emerald-300 text-[#10271F] font-sans font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600 min-h-[44px]"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-mono font-bold text-xs shadow-hisaab-sm touch-target flex items-center justify-center"
                >
                  Confirm & Save Payment
                </button>
                <button
                  type="button"
                  onClick={() => setIsRecordingPayment(false)}
                  className="px-4 py-3 rounded-full bg-white text-stone-600 font-mono text-xs border border-emerald-300 touch-target flex items-center justify-center"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Payment Ledger Table / List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-serif text-2xl font-bold text-[#10271F]">
            Transaction History ({allPayments.length})
          </h3>
          <span className="text-xs font-mono text-[#88857D]">
            All entries logged with timestamp & actor
          </span>
        </div>

        {allPayments.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5]">
            <p className="text-xs font-mono text-[#88857D]">No payments recorded yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {allPayments.map(payment => (
              <div
                key={payment.id}
                className="p-5 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center font-bold font-serif text-lg shrink-0 mt-0.5">
                    ₹
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-serif text-xl font-bold text-[#10271F]">
                        {payment.customerName}
                      </h4>
                      <span className="text-[11px] font-mono text-[#88857D]">
                        • {payment.notes || 'Payment on site'}
                      </span>
                    </div>

                    <p className="text-xs font-mono text-[#88857D] mt-0.5">
                      Scope: {payment.agreementSummary}
                    </p>

                    <span className="text-[10px] font-mono text-stone-500 block mt-1">
                      Recorded on {formatISTDateTime(payment.paymentDate)} • Reported by {payment.reportedBy === 'worker' ? 'Electrician Rajesh' : 'Customer'}
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1.5 pt-3 sm:pt-0 border-t sm:border-t-0 border-[#E8E2D5]">
                  <span className="font-serif text-2xl font-bold text-emerald-800">
                    +{formatINR(payment.amountPaise)}
                  </span>

                  <div>
                    {payment.status === 'acknowledged' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                        <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-700" />
                        Customer Verified
                      </span>
                    ) : payment.status === 'disputed' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-amber-100 text-amber-900 border border-amber-300">
                        <AlertCircle className="w-3 h-3 mr-1 text-amber-700" />
                        Clarification Needed
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-stone-100 text-stone-700">
                        Reported on Site
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 5. Customer Outstanding Balances Breakdown */}
      <div className="p-6 rounded-3xl bg-[#EFEAE2] border border-[#E8E2D5] space-y-4">
        <h4 className="font-serif text-xl font-bold text-[#10271F]">
          Outstanding Balance by Customer
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {jobs.map(job => {
            const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
            const fin = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);
            return (
              <div key={job.id} className="p-3.5 rounded-2xl bg-[#FDFBF7] border border-[#E8E2D5] text-xs font-mono">
                <span className="font-bold text-[#10271F] font-serif text-base block">
                  {job.customerName}
                </span>
                <div className="flex items-center justify-between text-[#88857D] mt-1">
                  <span>Agreed: {formatINR(fin.totalConfirmedLabourPaise)}</span>
                  <span>Paid: {formatINR(fin.totalPaymentsPaise)}</span>
                </div>
                <div className="flex items-center justify-between font-bold text-[#E85B27] pt-2 mt-2 border-t border-[#E8E2D5]">
                  <span>Balance Due:</span>
                  <span>{formatINR(fin.confirmedRemainingLabourPaise)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

