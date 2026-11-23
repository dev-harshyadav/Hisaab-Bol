// Section 6: Interactive Agreement Timeline & Changes (Signature Feature)
// "Agreement badal sakta hai. History nahi."
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  Sparkles,
  CheckCircle2,
  ThumbsUp,
  XCircle,
  Plus,
  IndianRupee,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

export const TimelineSection: React.FC = () => {
  const [amendmentStatus, setAmendmentStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');

  const handleApprove = () => {
    setAmendmentStatus('approved');
    sounds.playSuccess();
  };

  const handleReject = () => {
    setAmendmentStatus('rejected');
    sounds.playUpdate();
  };

  const handleReset = () => {
    setAmendmentStatus('pending');
    sounds.playUpdate();
  };

  return (
    <section className="py-24 sm:py-32 px-4 sm:px-6 bg-[#F5F1E6] border-y border-[#E8E2D5] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-[#10271F]">
              <Sparkles className="w-3.5 h-3.5 text-[#E85B27]" />
              <span>The Signature Feature: Change Management</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#10271F] leading-[1.05]">
              Agreement badal sakta hai. <br />
              <span className="italic font-normal text-[#E85B27]">History nahi.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#17221D]/80 leading-relaxed">
              When work expands mid-job, Hisaab Bol does not silently overwrite original terms. Every
              extra socket, fan, or payment is recorded as an immutable amendment awaiting confirmation.
            </p>
          </div>

          <button
            onClick={handleReset}
            className="self-start md:self-end px-4 py-2 rounded-full bg-[#FDFBF7] hover:bg-[#EFEAE2] border border-[#E8E2D5] text-xs font-mono text-[#17221D] flex items-center space-x-1.5 shadow-hisaab-sm transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#88857D]" />
            <span>Reset Demo State</span>
          </button>
        </div>

        {/* Interactive Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: TIMELINE PROGRESSION FLOW */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-[#FDFBF7] border border-[#E8E2D5] shadow-hisaab-lg text-left relative">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E2D5] mb-6">
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#E85B27]" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#10271F]">
                  Timeline: Sharma ji • Job #HB-842
                </span>
              </div>
              <span className="text-[11px] font-mono text-stone-500">
                Audited Log
              </span>
            </div>

            {/* Event 1: Original Agreement */}
            <div className="relative pl-6 pb-6 border-l-2 border-[#10271F]/20 last:border-l-0">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#10271F] border-2 border-[#FDFBF7]" />
              <div className="p-4 rounded-2xl bg-[#EFEAE2] border border-[#E8E2D5]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-serif font-bold text-base text-[#10271F]">
                    1. Original Agreement Confirmed
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                    Both Confirmed
                  </span>
                </div>
                <p className="text-xs font-sans text-stone-600 mb-2">
                  Installation of 3 ceiling fans. Labour: ₹2,500, Advance: ₹500, Balance: ₹2,000.
                </p>
                <span className="text-[10px] font-mono text-stone-400">
                  Confirmed on 23 Nov, 10:30 AM IST
                </span>
              </div>
            </div>

            {/* Event 2: Proposed Change */}
            <div className="relative pl-6 pb-6 border-l-2 border-[#10271F]/20">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-[#E85B27] border-2 border-[#FDFBF7]" />
              <div className="p-4 rounded-2xl bg-purple-50 border-2 border-purple-200">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-serif font-bold text-base text-purple-950">
                    2. Proposed Change: +1 Extra Fan
                  </span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                      amendmentStatus === 'approved'
                        ? 'bg-emerald-100 text-emerald-900'
                        : amendmentStatus === 'rejected'
                        ? 'bg-red-100 text-red-900'
                        : 'bg-purple-200 text-purple-900 animate-pulse'
                    }`}
                  >
                    {amendmentStatus === 'approved'
                      ? 'Approved ✓'
                      : amendmentStatus === 'rejected'
                      ? 'Declined ✗'
                      : 'Awaiting Customer'}
                  </span>
                </div>
                <p className="text-xs font-sans text-stone-700 mb-3">
                  Electrician Rajesh proposed: “+1 additional fan installation, +₹400 extra labour”.
                </p>

                {/* Interactive Action Buttons */}
                {amendmentStatus === 'pending' ? (
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-2 border-t border-purple-200">
                    <button
                      onClick={handleApprove}
                      className="px-4 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-mono text-xs font-bold flex items-center justify-center space-x-1.5 shadow-sm touch-target"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Approve (+₹400)</span>
                    </button>
                    <button
                      onClick={handleReject}
                      className="px-4 py-2.5 rounded-full bg-white hover:bg-stone-200 text-stone-700 font-mono text-xs font-medium border border-purple-200 touch-target flex items-center justify-center"
                    >
                      Decline
                    </button>
                  </div>
                ) : (
                  <div className="text-[11px] font-mono text-stone-600 pt-1">
                    Decision recorded: <strong className="uppercase">{amendmentStatus}</strong> by Sharma ji
                  </div>
                )}
              </div>
            </div>

            {/* Event 3: Payment Record */}
            <div className="relative pl-6">
              <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-600 border-2 border-[#FDFBF7]" />
              <div className="p-4 rounded-2xl bg-[#EFEAE2] border border-[#E8E2D5]">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-serif font-bold text-base text-[#10271F]">
                    3. Payment Recorded: ₹1,000
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                    Acknowledged
                  </span>
                </div>
                <p className="text-xs font-sans text-stone-600">
                  Second milestone cash payment recorded via voice.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: LIVE RESULTING FINANCIAL AUDIT DEED */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30] shadow-hisaab-xl text-left relative overflow-hidden">
            <div className="flex items-center justify-between pb-4 border-b border-[#1E3B30] mb-6">
              <span className="text-xs font-mono font-bold text-[#F6A84B] uppercase tracking-wider">
                Live Calculated Balances
              </span>
              <span className="text-[10px] font-mono text-stone-400">
                Integer Paise Math
              </span>
            </div>

            <div className="space-y-4 text-xs font-mono">
              <div className="flex items-center justify-between pb-2 border-b border-[#1E3B30]">
                <span className="text-stone-300">Original Confirmed Labour</span>
                <span className="font-bold text-white text-sm">₹2,500</span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-[#1E3B30]">
                <span className="text-stone-300">Proposed Amendment (+1 fan)</span>
                <span
                  className={`font-bold text-sm ${
                    amendmentStatus === 'approved'
                      ? 'text-emerald-400'
                      : amendmentStatus === 'rejected'
                      ? 'text-stone-500 line-through'
                      : 'text-purple-400'
                  }`}
                >
                  {amendmentStatus === 'approved'
                    ? '+₹400 (Approved)'
                    : amendmentStatus === 'rejected'
                    ? '+₹0 (Declined)'
                    : '+₹400 (Pending)'}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-[#1E3B30]">
                <span className="text-[#F6A84B] font-bold">New Confirmed Total</span>
                <span className="font-serif text-2xl font-bold text-white">
                  {amendmentStatus === 'approved' ? '₹2,900' : '₹2,500'}
                </span>
              </div>

              <div className="flex items-center justify-between pb-2 border-b border-[#1E3B30]">
                <span className="text-stone-300">Total Payments Cleared</span>
                <span className="font-bold text-emerald-400 text-sm">₹1,500</span>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <div>
                  <span className="text-xs uppercase font-bold text-[#E85B27] block">
                    Outstanding Balance
                  </span>
                  <span className="text-[10px] text-stone-400">Payable on completion</span>
                </div>
                <span className="font-serif text-3xl sm:text-4xl font-bold text-[#E85B27]">
                  {amendmentStatus === 'approved' ? '₹1,400' : '₹1,000'}
                </span>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-[#1E3B30] text-[11px] font-mono text-stone-400">
              * Notice that when the amendment is pending, the confirmed total remains locked at ₹2,500 until explicit customer approval.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

