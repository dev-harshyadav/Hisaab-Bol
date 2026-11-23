// Dedicated Workspace Application Experience for Hisaab Bol
import React, { useState } from 'react';
import { useApp, AppScreen } from '../../context/AppContext';
import { AgreementStatus, Job } from '../../types/agreement';
import { formatINR, calculateJobFinancials } from '../../utils/currency';
import { formatISTDateTime, formatRelativeTime } from '../../utils/date';
import { HomeScreen } from '../screens/HomeScreen';
import { VoiceCaptureScreen } from '../screens/VoiceCaptureScreen';
import { AgreementReviewScreen } from '../screens/AgreementReviewScreen';
import { CustomerReviewScreen } from '../screens/CustomerReviewScreen';
import { JobTimelineScreen } from '../screens/JobTimelineScreen';
import { VoiceQAModal } from '../screens/VoiceQAModal';
import { GuidedDemoBar } from '../GuidedDemoBar';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  Clock,
  Sparkles,
  IndianRupee,
  Mic,
  Settings,
  ArrowLeft,
  Search,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Calendar,
  ChevronRight,
  UserCheck,
  Wrench,
  RotateCcw,
  Wifi,
  WifiOff,
  Menu,
  X,
  Plus,
  Radio,
  ExternalLink,
} from 'lucide-react';

export const WorkspaceLayout: React.FC = () => {
  const {
    jobs,
    activeJobId,
    activeJob,
    currentScreen,
    navigate,
    exitToLanding,
    selectJob,
    isCustomerView,
    setIsCustomerView,
    isOfflineSimulated,
    toggleOfflineSimulation,
    startGuidedDemo,
    isDemoRunning,
    resetAllDemoData,
  } = useApp();

  const [activeNav, setActiveNav] = useState<'overview' | 'agreements' | 'awaiting' | 'changes' | 'payments' | 'voice' | 'qa'>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedDrawerJob, setSelectedDrawerJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Financial aggregates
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

  const filteredJobs = jobs.filter(j => {
    const match =
      j.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.workerTrade.toLowerCase().includes(searchQuery.toLowerCase());
    if (!match) return false;
    if (activeNav === 'awaiting') return j.status === 'awaiting_customer_confirmation';
    if (activeNav === 'changes') return j.status === 'change_pending_approval';
    if (activeNav === 'payments') return j.payments.length > 0;
    return true;
  });

  const handleNavClick = (nav: typeof activeNav) => {
    setActiveNav(nav);
    setSidebarOpen(false);
    if (nav === 'voice') {
      navigate('voice_capture');
    } else if (nav === 'qa') {
      navigate('qa_memory');
    } else if (nav === 'changes') {
      navigate('timeline');
    } else {
      navigate('home');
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
    <div className="min-h-screen bg-[#F8F5EC] text-[#17221D] flex flex-col font-sans selection:bg-[#E85B27]/20 selection:text-[#10271F]">
      {/* Top Guided Demo Director's Console */}
      <GuidedDemoBar />

      <div className="flex-1 flex overflow-hidden">
        {/* SIDEBAR NAVIGATION (Desktop Fixed, Mobile Drawer) */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#FDFBF7] border-r border-[#E8E2D5] flex flex-col justify-between p-5 transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div>
            {/* Brand Logo & Return to Website */}
            <div className="pb-4 mb-4 border-b border-[#E8E2D5]">
              <div
                onClick={exitToLanding}
                className="flex items-center space-x-2.5 cursor-pointer group mb-2"
                title="Return to Story Landing Page"
              >
                <div className="w-8 h-8 rounded-xl bg-[#10271F] text-[#F8F5EC] flex items-center justify-center font-serif font-bold text-base shadow-sm">
                  ह
                </div>
                <div>
                  <span className="font-serif text-xl font-bold text-[#10271F] block leading-none">
                    Hisaab Bol
                  </span>
                  <span className="text-[10px] font-mono text-[#88857D] group-hover:text-[#E85B27] transition-colors flex items-center space-x-1 mt-0.5">
                    <ArrowLeft className="w-3 h-3" />
                    <span>Back to Website</span>
                  </span>
                </div>
              </div>

              {/* Worker Profile Badge */}
              <div className="p-3 rounded-2xl bg-[#EFEAE2] border border-[#E8E2D5] text-left mt-3">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-full bg-[#10271F] text-white flex items-center justify-center font-serif font-bold text-xs">
                    R
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#10271F] leading-tight">
                      Rajesh Kumar
                    </h4>
                    <span className="text-[10px] font-mono text-[#88857D]">
                      Electrician • Delhi-NCR
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Links */}
            <nav className="space-y-1 font-mono text-xs">
              <button
                onClick={() => handleNavClick('overview')}
                className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-2xl transition-all ${
                  activeNav === 'overview' && currentScreen === 'home'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <LayoutDashboard className="w-4 h-4 text-[#F6A84B]" />
                <span>Overview (Dashboard)</span>
              </button>

              <button
                onClick={() => handleNavClick('agreements')}
                className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-2xl transition-all ${
                  activeNav === 'agreements'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <FileText className="w-4 h-4 text-[#88857D]" />
                <span>Agreements Ledger</span>
              </button>

              <button
                onClick={() => handleNavClick('awaiting')}
                className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-2xl transition-all ${
                  activeNav === 'awaiting'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <Clock className="w-4 h-4 text-amber-600" />
                <span>Awaiting Confirmation</span>
              </button>

              <button
                onClick={() => handleNavClick('changes')}
                className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-2xl transition-all ${
                  activeNav === 'changes' || currentScreen === 'timeline'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <AlertCircle className="w-4 h-4 text-purple-600" />
                <span>Changes & Amendments</span>
              </button>

              <button
                onClick={() => handleNavClick('payments')}
                className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-2xl transition-all ${
                  activeNav === 'payments'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <IndianRupee className="w-4 h-4 text-emerald-600" />
                <span>Payment Records</span>
              </button>

              <button
                onClick={() => handleNavClick('voice')}
                className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-2xl transition-all ${
                  currentScreen === 'voice_capture'
                    ? 'bg-[#E85B27] text-white font-bold shadow-glow-orange'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <Mic className="w-4 h-4 text-[#E85B27]" />
                <span>Voice Studio ("Naya Kaam")</span>
              </button>

              <button
                onClick={() => handleNavClick('qa')}
                className={`w-full flex items-center space-x-2.5 px-3.5 py-2.5 rounded-2xl transition-all ${
                  currentScreen === 'qa_memory'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <Sparkles className="w-4 h-4 text-[#F6A84B]" />
                <span>Memory & Q&A</span>
              </button>
            </nav>
          </div>

          {/* Bottom Sidebar Action: Guided Demo & Reset */}
          <div className="pt-4 border-t border-[#E8E2D5] space-y-2 font-mono text-xs">
            <button
              onClick={startGuidedDemo}
              className={`w-full py-2.5 px-3 rounded-2xl text-left flex items-center space-x-2 transition-all ${
                isDemoRunning
                  ? 'bg-[#E85B27] text-white font-bold shadow-glow-orange animate-pulse'
                  : 'bg-[#10271F] hover:bg-[#1E3B30] text-[#F8F5EC] font-bold'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#F6A84B]" />
              <span>{isDemoRunning ? 'Demo Running...' : 'Launch Guided Demo'}</span>
            </button>

            <button
              onClick={resetAllDemoData}
              className="w-full py-2 px-3 rounded-2xl bg-[#EFEAE2] hover:bg-stone-200 text-stone-600 hover:text-[#10271F] text-left flex items-center space-x-2 transition-colors text-[11px]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Demo Scenario</span>
            </button>
          </div>
        </aside>

        {/* MAIN WORKSPACE CONTENT CONTAINER */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {/* Workspace Top Bar */}
          <header className="h-16 bg-[#FDFBF7] border-b border-[#E8E2D5] px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-hisaab-sm">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl text-[#10271F] hover:bg-[#EFEAE2]"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div>
                <span className="text-[10px] font-mono text-[#88857D] uppercase tracking-wider block">
                  Hisaab Bol Workspace
                </span>
                <h3 className="font-serif text-lg font-bold text-[#10271F] capitalize">
                  {currentScreen === 'home'
                    ? activeNav === 'overview'
                      ? 'Dashboard Overview'
                      : activeNav
                    : currentScreen.replace('_', ' ')}
                </h3>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center space-x-2">
              {/* Offline simulator toggle */}
              <button
                onClick={toggleOfflineSimulation}
                title={isOfflineSimulated ? 'Reconnect Network' : 'Simulate Offline Drop'}
                className={`p-2 rounded-full text-xs font-mono transition-all border ${
                  isOfflineSimulated
                    ? 'bg-amber-100 border-amber-300 text-amber-900 font-bold'
                    : 'hover:bg-[#EFEAE2] text-[#88857D] hover:text-[#10271F] border-transparent'
                }`}
              >
                {isOfflineSimulated ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
              </button>

              {/* Customer Link Preview Switcher */}
              <button
                onClick={() => {
                  const nextState = !isCustomerView;
                  setIsCustomerView(nextState);
                  if (nextState) {
                    navigate('customer_review');
                  } else {
                    navigate('agreement_review');
                  }
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-mono font-semibold flex items-center space-x-1.5 transition-all shadow-hisaab-sm ${
                  isCustomerView
                    ? 'bg-emerald-800 text-white border border-emerald-600'
                    : 'bg-[#FDFBF7] hover:bg-[#EFEAE2] text-[#17221D] border border-[#E8E2D5]'
                }`}
              >
                {isCustomerView ? (
                  <>
                    <UserCheck className="w-3.5 h-3.5 text-emerald-300" />
                    <span>Customer View</span>
                  </>
                ) : (
                  <>
                    <Wrench className="w-3.5 h-3.5 text-[#E85B27]" />
                    <span className="hidden sm:inline">Worker Studio</span>
                    <span className="sm:hidden">Worker</span>
                  </>
                )}
              </button>

              {/* Create Agreement Button */}
              <button
                onClick={() => navigate('voice_capture')}
                className="px-4 py-1.5 rounded-full bg-[#E85B27] hover:bg-[#c5491c] text-white font-mono text-xs font-bold flex items-center space-x-1.5 shadow-hisaab-sm"
              >
                <Mic className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Naya Kaam</span>
              </button>
            </div>
          </header>

          {/* DYNAMIC SCREEN ROUTING */}
          <main className="flex-1 p-4 sm:p-8">
            {currentScreen === 'home' && activeNav === 'overview' && (
              <div className="max-w-5xl mx-auto space-y-8">
                {/* Greeting & Header Callout */}
                <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#FDFBF7] via-[#F8F5EC] to-[#EFEAE2] border border-[#E8E2D5] shadow-hisaab-md text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center space-x-2 text-xs font-mono text-[#E85B27] font-bold uppercase tracking-wider mb-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Electrician Workspace • Delhi-NCR</span>
                      </div>
                      <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#10271F] tracking-tight">
                        Good morning, Rajesh.
                      </h2>
                      <p className="font-sans text-sm text-[#88857D] mt-1">
                        Your agreements, without the confusion.
                      </p>
                    </div>

                    <button
                      onClick={() => navigate('voice_capture')}
                      className="px-6 py-3.5 rounded-full bg-[#E85B27] hover:bg-[#c5491c] text-white font-mono font-bold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-hisaab-md hover:shadow-glow-orange transition-all"
                    >
                      <Mic className="w-4 h-4" />
                      <span>Bolkar naya agreement banayein</span>
                    </button>
                  </div>

                  {/* Financial Overview Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-8 pt-6 border-t border-[#E8E2D5]">
                    <div className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#E8E2D5]">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#88857D] block mb-1">
                        Total Labour Agreed
                      </span>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-[#10271F]">
                        {formatINR(aggregates.totalAgreed)}
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#E8E2D5]">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#88857D] block mb-1">
                        Payments Received
                      </span>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-emerald-800">
                        {formatINR(aggregates.totalReceived)}
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#10271F] text-[#F8F5EC] border border-[#1E3B30]">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#F6A84B] block mb-1">
                        Outstanding Balance
                      </span>
                      <span className="font-serif text-2xl sm:text-3xl font-bold text-[#E85B27]">
                        {formatINR(aggregates.totalBalance)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Agreement Ledger Preview List */}
                <div className="space-y-4 text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-[#10271F]">
                        Active Work Agreements ({jobs.length})
                      </h3>
                      <p className="text-xs font-mono text-[#88857D]">
                        Click any agreement to view deed details or amend terms
                      </p>
                    </div>

                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-[#88857D] absolute left-3 top-2.5" />
                      <input
                        type="text"
                        placeholder="Search agreements..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        className="pl-8 pr-3 py-1.5 rounded-full text-xs font-sans bg-[#FDFBF7] border border-[#E8E2D5] focus:outline-none focus:ring-2 focus:ring-[#10271F]"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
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
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                            <div className="flex items-center space-x-3">
                              <div className="w-9 h-9 rounded-xl bg-[#EFEAE2] text-[#10271F] flex items-center justify-center font-serif text-base font-bold">
                                {job.customerName.charAt(0)}
                              </div>
                              <div>
                                <h4 className="font-serif text-lg font-bold text-[#10271F] group-hover:text-[#E85B27] transition-colors">
                                  {job.customerName}
                                </h4>
                                <span className="text-[11px] font-mono text-[#88857D]">
                                  {job.customerPhone || 'Delhi-NCR'}
                                </span>
                              </div>
                            </div>
                            <div>{getStatusBadge(job.status, job.synced)}</div>
                          </div>

                          <div className="p-3 rounded-2xl bg-[#EFEAE2] text-xs font-mono text-[#17221D] flex items-center justify-between mb-3">
                            <span className="font-medium truncate pr-2">{workSummary}</span>
                            <span className="shrink-0 text-stone-500 text-[11px]">
                              Due: {currentVer.completionDateDisplay}
                            </span>
                          </div>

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
              </div>
            )}

            {currentScreen === 'home' && activeNav !== 'overview' && (
              <div className="max-w-5xl mx-auto">
                <HomeScreen />
              </div>
            )}

            {currentScreen === 'voice_capture' && <VoiceCaptureScreen />}
            {currentScreen === 'agreement_review' && <AgreementReviewScreen />}
            {currentScreen === 'customer_review' && <CustomerReviewScreen />}
            {currentScreen === 'timeline' && <JobTimelineScreen />}
            {currentScreen === 'qa_memory' && <VoiceQAModal />}
          </main>
        </div>
      </div>

      {/* DETAIL DRAWER / MODAL FOR CLICKED AGREEMENT */}
      <AnimatePresence>
        {selectedDrawerJob && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#071E17]/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 text-left"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-[#FDFBF7] rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-[#E8E2D5] shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#E8E2D5] mb-4">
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
                  className="p-1 rounded-full text-stone-400 hover:text-stone-700"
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
                        selectedDrawerJob.versions[selectedDrawerJob.currentVersionIndex]?.labourPaise ||
                          0
                      )}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#EFEAE2]">
                    <span className="text-[10px] text-[#88857D] block uppercase">Advance</span>
                    <span className="font-serif text-lg font-bold text-emerald-700">
                      {formatINR(
                        selectedDrawerJob.versions[selectedDrawerJob.currentVersionIndex]?.advancePaise ||
                          0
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
                      navigate('agreement_review');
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
                      navigate('timeline');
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
