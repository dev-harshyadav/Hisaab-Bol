// Screen 1: Reimagined Editorial Workspace for Hisaab Bol
import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AgreementStatus } from '../../types/agreement';
import { formatINR, calculateJobFinancials } from '../../utils/currency';
import { LivingVoiceObject } from '../voice/LivingVoiceObject';
import { speechService } from '../../utils/speech';
import { sounds } from '../../utils/soundEffects';
import { motion } from 'framer-motion';
import {
  Mic,
  Clock,
  ShieldCheck,
  AlertCircle,
  FileText,
  Calendar,
  ChevronRight,
  Sparkles,
  Search,
  HelpCircle,
  WifiOff,
  ArrowUpRight,
  TrendingUp,
} from 'lucide-react';

export const HomeScreen: React.FC = () => {
  const {
    jobs,
    selectJob,
    navigate,
    setIsCustomerView,
  } = useApp();

  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'pending' | 'confirmed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isHeroRecording, setIsHeroRecording] = useState(false);
  const [heroTranscript, setHeroTranscript] = useState('');

  // Financial aggregates calculated dynamically from integer paise
  const aggregates = jobs.reduce(
    (acc, job) => {
      const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
      const fin = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);
      acc.totalLabour += fin.totalConfirmedLabourPaise;
      acc.totalReceived += fin.totalPaymentsPaise;
      acc.totalBalance += fin.confirmedRemainingLabourPaise;
      return acc;
    },
    { totalLabour: 0, totalReceived: 0, totalBalance: 0 }
  );

  const filteredJobs = jobs.filter(job => {
    const matchesSearch =
      job.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.workerTrade.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    if (activeTab === 'all') return true;
    if (activeTab === 'active') return job.status !== 'completed';
    if (activeTab === 'pending')
      return (
        job.status === 'awaiting_customer_confirmation' ||
        job.status === 'change_pending_approval'
      );
    if (activeTab === 'confirmed') return job.status === 'both_confirmed';
    return true;
  });

  const handleHeroMicToggle = () => {
    if (isHeroRecording) {
      sounds.playMicStop();
      speechService.stopListening();
      setIsHeroRecording(false);
      navigate('voice_capture');
    } else {
      sounds.playMicStart();
      setIsHeroRecording(true);
      const started = speechService.startListening(
        res => {
          setHeroTranscript(res.transcript);
          if (res.isFinal) {
            setIsHeroRecording(false);
            sounds.playMicStop();
            navigate('voice_capture');
          }
        },
        () => {
          setIsHeroRecording(false);
          sounds.playMicStop();
          navigate('voice_capture');
        },
        () => {
          setIsHeroRecording(false);
        }
      );
      if (!started) {
        navigate('voice_capture');
      }
    }
  };

  const getStatusBadge = (status: AgreementStatus, synced: boolean) => {
    if (!synced || status === 'not_synced') {
      return (
        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-mono font-medium bg-amber-50 text-amber-900 border border-amber-300">
          <WifiOff className="w-3 h-3 mr-1" />
          Not Synced
        </span>
      );
    }
    switch (status) {
      case 'draft':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-stone-100 text-stone-700 border border-stone-200">
            Draft
          </span>
        );
      case 'awaiting_worker_confirmation':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-blue-50 text-blue-800 border border-blue-200">
            <Clock className="w-3 h-3 mr-1 text-blue-600" />
            Worker Review
          </span>
        );
      case 'awaiting_customer_confirmation':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-amber-50 text-amber-900 border border-amber-300">
            <Clock className="w-3 h-3 mr-1 text-amber-600" />
            Awaiting Customer
          </span>
        );
      case 'both_confirmed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-50 text-emerald-900 border border-emerald-300">
            <ShieldCheck className="w-3 h-3 mr-1 text-emerald-700" />
            Both Confirmed ✓
          </span>
        );
      case 'change_pending_approval':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-purple-50 text-purple-900 border border-purple-300">
            <AlertCircle className="w-3 h-3 mr-1 text-purple-600" />
            Change Pending
          </span>
        );
      case 'payment_recorded':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-teal-50 text-teal-900 border border-teal-200">
            Payment Recorded
          </span>
        );
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-stone-100 text-stone-600 border border-stone-200">
            Completed
          </span>
        );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 pb-32">
      {/* SECTION 1: EDITORIAL HERO WITH LIVING VOICE OBJECT */}
      <section className="relative rounded-3xl p-6 sm:p-12 mb-12 bg-gradient-to-b from-paper-light via-paper-base to-paper-soft border border-paper-border shadow-paper-lg overflow-hidden">
        {/* Subtle decorative grid lines */}
        <div className="absolute inset-0 bg-noise opacity-70 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Expressive Headline & Narrative */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-paper-subtle border border-paper-border text-xs font-mono text-ink-700">
              <span className="w-2 h-2 rounded-full bg-saffron-500 animate-pulse" />
              <span>Voice-First Work Agreements • Delhi-NCR</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-ink-950 leading-[0.96]">
              Kaam ki baat. <br />
              <span className="italic font-normal text-saffron-600">Ab yaad bhi rahe.</span>
            </h1>

            <p className="font-sans text-sm sm:text-base text-stone-600 max-w-xl leading-relaxed">
              Electricians work with their hands and negotiate verbally. Hisaab Bol listens in natural
              Hindi or Hinglish, preserves exact terms, and creates a transparent, shared record that
              both you and your customer can confirm.
            </p>

            {/* Primary & Secondary Call to Actions */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={() => navigate('voice_capture')}
                className="group px-6 py-3.5 rounded-full bg-ink-900 hover:bg-ink-850 text-paper-light font-sans font-bold text-sm flex items-center justify-center space-x-2.5 shadow-paper-md hover:shadow-glow-forest transition-all"
              >
                <div className="w-6 h-6 rounded-full bg-saffron-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mic className="w-3.5 h-3.5" />
                </div>
                <span>Bolkar Naya Hisaab Banayein</span>
                <ChevronRight className="w-4 h-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => navigate('voice_capture')}
                className="px-5 py-3.5 rounded-full bg-paper-light hover:bg-paper-soft text-ink-800 border border-paper-border font-sans font-semibold text-sm transition-all"
              >
                Ya Likh Kar Batayein
              </button>
            </div>

            {/* Spoken example prompt hint */}
            <div className="pt-1 flex items-center space-x-2 text-xs font-mono text-stone-500">
              <Sparkles className="w-3.5 h-3.5 text-saffron-500 shrink-0" />
              <span className="truncate">
                Try speaking: "Sharma ji ke ghar aath lights aur teen fans lagane hain..."
              </span>
            </div>
          </div>

          {/* Right Column: The Living Voice Object Centerpiece */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative p-6 sm:p-8 rounded-3xl bg-paper-light/80 border border-paper-border/80 shadow-paper-md backdrop-blur-sm">
              <LivingVoiceObject
                isListening={isHeroRecording}
                mode="hero"
                onToggleRecord={handleHeroMicToggle}
                statusLabel={isHeroRecording ? 'Sun rahe hain...' : 'Tap to start recording'}
                transcriptPreview={heroTranscript}
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: EDITORIAL FINANCIAL RIBBON */}
      <section className="mb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Confirmed Labour */}
          <div className="p-5 sm:p-6 rounded-3xl bg-paper-light border border-paper-border shadow-paper-sm relative overflow-hidden">
            <div className="flex items-center justify-between text-xs font-mono text-stone-500 uppercase tracking-wider mb-2">
              <span>Agreed Labour Booked</span>
              <FileText className="w-4 h-4 text-stone-400" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-ink-950">
              {formatINR(aggregates.totalLabour)}
            </div>
            <p className="text-xs text-stone-500 mt-2 font-sans">
              Mutually agreed across active Delhi-NCR contracts
            </p>
          </div>

          {/* Card 2: Received Payments */}
          <div className="p-5 sm:p-6 rounded-3xl bg-paper-light border border-paper-border shadow-paper-sm relative overflow-hidden">
            <div className="flex items-center justify-between text-xs font-mono text-stone-500 uppercase tracking-wider mb-2">
              <span>Payments Cleared</span>
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-emerald-800">
              {formatINR(aggregates.totalReceived)}
            </div>
            <p className="text-xs text-stone-500 mt-2 font-sans">
              Recorded advances and milestone payments
            </p>
          </div>

          {/* Card 3: Outstanding Balance */}
          <div className="p-5 sm:p-6 rounded-3xl bg-ink-900 border border-ink-800 shadow-paper-md text-paper-light relative overflow-hidden">
            <div className="flex items-center justify-between text-xs font-mono text-saffron-300 uppercase tracking-wider mb-2">
              <span>Outstanding Labour Balance</span>
              <ArrowUpRight className="w-4 h-4 text-saffron-400" />
            </div>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-saffron-400">
              {formatINR(aggregates.totalBalance)}
            </div>
            <p className="text-xs text-stone-400 mt-2 font-sans">
              Due upon completion & mutual verification
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: WORKSPACE DIRECTORY & AGREEMENT LEDGER */}
      <section className="space-y-4">
        {/* Navigation & Filter Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-2 border-b border-paper-border">
          <div className="flex items-center space-x-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
                activeTab === 'all'
                  ? 'bg-ink-900 text-paper-light shadow-paper-sm'
                  : 'bg-paper-light text-stone-600 hover:bg-paper-soft'
              }`}
            >
              All Agreements ({jobs.length})
            </button>
            <button
              onClick={() => setActiveTab('active')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
                activeTab === 'active'
                  ? 'bg-ink-900 text-paper-light shadow-paper-sm'
                  : 'bg-paper-light text-stone-600 hover:bg-paper-soft'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
                activeTab === 'pending'
                  ? 'bg-ink-900 text-paper-light shadow-paper-sm'
                  : 'bg-paper-light text-stone-600 hover:bg-paper-soft'
              }`}
            >
              Awaiting Approval
            </button>
            <button
              onClick={() => setActiveTab('confirmed')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all ${
                activeTab === 'confirmed'
                  ? 'bg-ink-900 text-paper-light shadow-paper-sm'
                  : 'bg-paper-light text-stone-600 hover:bg-paper-soft'
              }`}
            >
              Both Confirmed
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by customer..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full sm:w-56 pl-8 pr-3 py-1.5 rounded-full text-xs font-sans bg-paper-light border border-paper-border focus:outline-none focus:ring-2 focus:ring-ink-900 shadow-paper-sm"
            />
          </div>
        </div>

        {/* List of Agreement Ledger Entries */}
        <div className="space-y-3.5">
          {filteredJobs.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-paper-light border border-paper-border text-stone-500 font-sans text-sm">
              Koi agreement nahi mila. Naya hisaab banane ke liye microphone tap karein.
            </div>
          ) : (
            filteredJobs.map(job => {
              const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
              const fin = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);
              const workSummary = currentVer.workItems
                .map(i => `${i.quantity} ${i.unit || i.description}`)
                .join(', ');

              return (
                <motion.div
                  key={job.id}
                  whileHover={{ y: -2 }}
                  className="p-5 sm:p-6 rounded-3xl bg-paper-light border border-paper-border hover:border-ink-800/30 shadow-paper-sm hover:shadow-paper-md transition-all group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-2xl bg-paper-soft border border-paper-border flex items-center justify-center font-serif text-lg font-bold text-ink-900">
                        {job.customerName.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-serif text-xl font-bold text-ink-950 group-hover:text-saffron-600 transition-colors">
                          {job.customerName}
                        </h3>
                        <p className="text-xs text-stone-500 font-mono">
                          {job.customerPhone || 'Delhi-NCR'}
                        </p>
                      </div>
                    </div>
                    <div>{getStatusBadge(job.status, job.synced)}</div>
                  </div>

                  {/* Work description */}
                  <div className="p-3 rounded-2xl bg-paper-soft border border-paper-border text-xs text-ink-800 mb-4 flex items-center justify-between">
                    <span className="font-medium truncate pr-2">{workSummary}</span>
                    <span className="shrink-0 text-stone-500 font-mono text-[11px] flex items-center">
                      <Calendar className="w-3 h-3 mr-1 text-stone-400" />
                      {currentVer.completionDateDisplay}
                    </span>
                  </div>

                  {/* Financial Triad */}
                  <div className="grid grid-cols-3 gap-2 py-2 px-3 rounded-2xl bg-paper-base border border-paper-border/80 text-xs mb-4">
                    <div>
                      <span className="text-[10px] font-mono text-stone-400 uppercase block">
                        Labour
                      </span>
                      <span className="font-bold text-ink-900 text-sm">
                        {formatINR(fin.totalConfirmedLabourPaise)}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-stone-400 uppercase block">
                        Paid
                      </span>
                      <span className="font-bold text-emerald-700 text-sm">
                        {formatINR(fin.totalPaymentsPaise)}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-saffron-600 uppercase block font-semibold">
                        Balance
                      </span>
                      <span className="font-serif text-base font-bold text-saffron-600">
                        {formatINR(fin.confirmedRemainingLabourPaise)}
                      </span>
                    </div>
                  </div>

                  {/* Footer actions */}
                  <div className="flex items-center justify-between pt-3 border-t border-paper-border text-xs font-sans font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          selectJob(job.id);
                          setIsCustomerView(false);
                          navigate('agreement_review');
                        }}
                        className="px-3 py-1.5 rounded-full bg-ink-900 hover:bg-ink-850 text-paper-light flex items-center space-x-1"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>View Deed</span>
                      </button>

                      <button
                        onClick={() => {
                          selectJob(job.id);
                          setIsCustomerView(false);
                          navigate('timeline');
                        }}
                        className="px-3 py-1.5 rounded-full bg-paper-soft hover:bg-stone-200 text-ink-800 flex items-center space-x-1"
                      >
                        <Clock className="w-3.5 h-3.5" />
                        <span>History & Changes</span>
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        selectJob(job.id);
                        setIsCustomerView(true);
                        navigate('customer_review');
                      }}
                      className="text-emerald-800 hover:text-emerald-950 font-bold flex items-center space-x-1 font-mono text-xs"
                    >
                      <span>Customer Review</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </section>

      {/* Floating Bottom Quick Retrieval Bar */}
      <div className="fixed bottom-6 left-0 right-0 max-w-lg mx-auto px-4 z-20">
        <div className="bg-ink-950/95 backdrop-blur-md text-paper-light p-2.5 rounded-full shadow-2xl border border-ink-800 flex items-center justify-between">
          <button
            onClick={() => navigate('qa_memory')}
            className="flex-1 flex items-center space-x-2 px-4 py-2 rounded-full hover:bg-ink-900 text-xs font-mono font-medium text-saffron-300 transition-colors"
          >
            <HelpCircle className="w-4 h-4 text-saffron-400" />
            <span>"Kitna baaki hai?" Poochhein</span>
          </button>

          <div className="h-5 w-px bg-ink-800 mx-1" />

          <button
            onClick={() => navigate('voice_capture')}
            className="px-4 py-2 rounded-full bg-saffron-500 hover:bg-saffron-400 text-white font-mono text-xs font-bold shadow-paper-sm transition-all flex items-center space-x-1.5"
          >
            <Mic className="w-3.5 h-3.5" />
            <span>Naya Kaam</span>
          </button>
        </div>
      </div>
    </div>
  );
};
