// Mobile-First Dedicated Application Shell & Workspace Layout for Hisaab Bol
import React, { useState, useEffect } from 'react';
import { useApp, WorkspacePage } from '../../context/AppContext';
import { OverviewPage } from './pages/OverviewPage';
import { AgreementsPage } from './pages/AgreementsPage';
import { AwaitingPage } from './pages/AwaitingPage';
import { ChangesPage } from './pages/ChangesPage';
import { PaymentsPage } from './pages/PaymentsPage';
import { VoiceStudioPage } from './pages/VoiceStudioPage';
import { MemoryPage } from './pages/MemoryPage';
import { SettingsPage } from './pages/SettingsPage';
import { AgreementReviewScreen } from '../screens/AgreementReviewScreen';
import { JobTimelineScreen } from '../screens/JobTimelineScreen';
import { CustomerReviewScreen } from '../screens/CustomerReviewScreen';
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
  AlertCircle,
  ShieldCheck,
  UserCheck,
  RotateCcw,
  Wifi,
  WifiOff,
  Menu,
  X,
  Plus,
  MoreHorizontal,
  ChevronRight,
} from 'lucide-react';

export const WorkspaceLayout: React.FC = () => {
  const {
    jobs,
    activeJob,
    workspacePage,
    setWorkspacePage,
    exitToLanding,
    isCustomerView,
    setIsCustomerView,
    setCurrentView,
    isOfflineSimulated,
    toggleOfflineSimulation,
    startGuidedDemo,
    isDemoRunning,
    resetAllDemoData,
  } = useApp();

  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

  // Lock body scroll when mobile more drawer is open
  useEffect(() => {
    if (mobileMoreOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMoreOpen]);

  const handleNavClick = (page: WorkspacePage) => {
    setWorkspacePage(page);
    setDesktopSidebarOpen(false);
    setMobileMoreOpen(false);
  };

  const getPageTitle = (page: WorkspacePage) => {
    switch (page) {
      case 'overview':
        return 'Overview';
      case 'agreements':
        return 'Agreements Ledger';
      case 'awaiting':
        return 'Awaiting Confirmation';
      case 'changes':
        return 'Changes & Amendments';
      case 'payments':
        return 'Payments & Balances';
      case 'voice_studio':
        return 'Voice Studio';
      case 'memory':
        return 'Memory & Q&A';
      case 'settings':
        return 'Settings';
      case 'deed_review':
        return activeJob ? `Deed • ${activeJob.customerName}` : 'Agreement Deed';
      case 'timeline_audit':
        return activeJob ? `Timeline • ${activeJob.customerName}` : 'Agreement Timeline';
      default:
        return 'Workspace';
    }
  };

  const awaitingCount = jobs.filter(
    j => j.status === 'awaiting_customer_confirmation' || j.status === 'awaiting_worker_confirmation'
  ).length;

  const pendingChangesCount = jobs.flatMap(j =>
    j.proposedChanges.filter(c => c.status === 'pending')
  ).length;

  return (
    <div className="min-h-screen bg-[#F8F5EC] text-[#17221D] flex flex-col font-sans selection:bg-[#E85B27]/20 selection:text-[#10271F] overflow-x-hidden">
      {/* Top Guided Demo Director's Bar for Hackathon Walkthrough */}
      <GuidedDemoBar />

      <div className="flex-1 flex overflow-hidden">
        {/* DESKTOP SIDEBAR NAVIGATION (Hidden on Mobile) */}
        <aside className="hidden lg:flex w-64 bg-[#FDFBF7] border-r border-[#E8E2D5] flex-col justify-between p-5 shrink-0">
          <div>
            {/* Brand Logo & Back to Marketing Website */}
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

            {/* Navigation Links — Distinct Routes */}
            <nav className="space-y-1 font-mono text-xs text-left">
              <button
                onClick={() => handleNavClick('overview')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition-all ${
                  workspacePage === 'overview'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <LayoutDashboard className="w-4 h-4 text-[#F6A84B]" />
                  <span>Overview</span>
                </div>
              </button>

              <button
                onClick={() => handleNavClick('agreements')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition-all ${
                  workspacePage === 'agreements' || workspacePage === 'deed_review' || workspacePage === 'timeline_audit'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <FileText className="w-4 h-4 text-[#88857D]" />
                  <span>Agreements</span>
                </div>
                <span className="text-[10px] bg-[#EFEAE2] text-[#10271F] px-2 py-0.5 rounded-full font-bold">
                  {jobs.length}
                </span>
              </button>

              <button
                onClick={() => handleNavClick('awaiting')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition-all ${
                  workspacePage === 'awaiting'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Clock className="w-4 h-4 text-amber-600" />
                  <span>Awaiting Confirmation</span>
                </div>
                {awaitingCount > 0 && (
                  <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full font-bold">
                    {awaitingCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleNavClick('changes')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition-all ${
                  workspacePage === 'changes'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <AlertCircle className="w-4 h-4 text-purple-600" />
                  <span>Changes</span>
                </div>
                {pendingChangesCount > 0 && (
                  <span className="text-[10px] bg-purple-200 text-purple-900 px-2 py-0.5 rounded-full font-bold">
                    {pendingChangesCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => handleNavClick('payments')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition-all ${
                  workspacePage === 'payments'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <IndianRupee className="w-4 h-4 text-emerald-600" />
                  <span>Payments</span>
                </div>
              </button>

              <button
                onClick={() => handleNavClick('voice_studio')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition-all ${
                  workspacePage === 'voice_studio'
                    ? 'bg-[#E85B27] text-white font-bold shadow-glow-orange'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Mic className="w-4 h-4 text-[#E85B27]" />
                  <span>Voice Studio</span>
                </div>
              </button>

              <button
                onClick={() => handleNavClick('memory')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition-all ${
                  workspacePage === 'memory'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Sparkles className="w-4 h-4 text-[#F6A84B]" />
                  <span>Memory & Q&A</span>
                </div>
              </button>

              <button
                onClick={() => handleNavClick('settings')}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl transition-all ${
                  workspacePage === 'settings'
                    ? 'bg-[#10271F] text-[#F8F5EC] font-bold shadow-hisaab-sm'
                    : 'text-[#17221D] hover:bg-[#EFEAE2]'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Settings className="w-4 h-4 text-stone-500" />
                  <span>Settings</span>
                </div>
              </button>
            </nav>
          </div>

          {/* Bottom Desktop Sidebar Actions */}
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
          {/* Mobile & Desktop Header */}
          <header className="h-14 sm:h-16 bg-[#FDFBF7] border-b border-[#E8E2D5] px-3.5 sm:px-8 flex items-center justify-between sticky top-0 z-30 shadow-hisaab-sm shrink-0">
            <div className="flex items-center space-x-2.5">
              {/* Back to Website on Mobile */}
              <button
                onClick={exitToLanding}
                className="lg:hidden p-2 rounded-xl text-[#10271F] hover:bg-[#EFEAE2] touch-target flex items-center justify-center"
                title="Return to Story Landing Page"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <div className="text-left">
                <span className="text-[9px] sm:text-[10px] font-mono text-[#88857D] uppercase tracking-wider block leading-none mb-0.5">
                  Hisaab Bol
                </span>
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#10271F] truncate max-w-[170px] sm:max-w-none">
                  {getPageTitle(workspacePage)}
                </h3>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center space-x-1.5 sm:space-x-2">
              {/* Offline simulator toggle */}
              <button
                onClick={toggleOfflineSimulation}
                title={isOfflineSimulated ? 'Reconnect Network' : 'Simulate Offline Site'}
                className={`p-2 rounded-full text-xs font-mono transition-all border touch-target flex items-center justify-center ${
                  isOfflineSimulated
                    ? 'bg-amber-100 border-amber-300 text-amber-900 font-bold'
                    : 'hover:bg-[#EFEAE2] text-[#88857D] hover:text-[#10271F] border-transparent'
                }`}
              >
                {isOfflineSimulated ? <WifiOff className="w-4 h-4 text-amber-800" /> : <Wifi className="w-4 h-4" />}
              </button>

              {/* Customer Link Preview Switcher */}
              <button
                onClick={() => {
                  setIsCustomerView(true);
                  setCurrentView('customer');
                }}
                className="px-3 py-1.5 rounded-full text-xs font-mono font-semibold flex items-center space-x-1.5 transition-all shadow-hisaab-sm bg-[#FDFBF7] hover:bg-[#EFEAE2] text-[#17221D] border border-[#E8E2D5] touch-target"
                title="Preview zero-install customer view"
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span className="hidden sm:inline">Customer View</span>
              </button>

              {/* Desktop Create Shortcut (On mobile, central bottom FAB handles this) */}
              <button
                onClick={() => setWorkspacePage('voice_studio')}
                className="hidden sm:flex px-4 py-1.5 rounded-full bg-[#E85B27] hover:bg-[#c5491c] text-white font-mono text-xs font-bold items-center space-x-1.5 shadow-hisaab-sm touch-target"
              >
                <Mic className="w-3.5 h-3.5" />
                <span>Naya Kaam</span>
              </button>

              {/* Mobile More Options Button */}
              <button
                onClick={() => setMobileMoreOpen(true)}
                className="lg:hidden p-2 rounded-xl text-[#10271F] hover:bg-[#EFEAE2] touch-target flex items-center justify-center"
                aria-label="More options"
              >
                <MoreHorizontal className="w-5 h-5 text-[#10271F]" />
              </button>
            </div>
          </header>

          {/* DEDICATED DISTINCT PAGE ROUTER WITH SAFE BOTTOM PADDING ON MOBILE */}
          <main className="flex-1 p-3.5 sm:p-8 pb-28 sm:pb-32">
            <AnimatePresence mode="wait">
              <motion.div
                key={workspacePage}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="w-full"
              >
                {workspacePage === 'overview' && <OverviewPage />}
                {workspacePage === 'agreements' && <AgreementsPage />}
                {workspacePage === 'awaiting' && <AwaitingPage />}
                {workspacePage === 'changes' && <ChangesPage />}
                {workspacePage === 'payments' && <PaymentsPage />}
                {workspacePage === 'voice_studio' && <VoiceStudioPage />}
                {workspacePage === 'memory' && <MemoryPage />}
                {workspacePage === 'settings' && <SettingsPage />}

                {workspacePage === 'deed_review' && (
                  <div className="max-w-4xl mx-auto space-y-4">
                    <button
                      onClick={() => setWorkspacePage('agreements')}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#EFEAE2] hover:bg-stone-200 text-xs font-mono text-[#10271F] transition-colors touch-target"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to Agreements</span>
                    </button>
                    <AgreementReviewScreen />
                  </div>
                )}

                {workspacePage === 'timeline_audit' && (
                  <div className="max-w-4xl mx-auto space-y-4">
                    <button
                      onClick={() => setWorkspacePage('agreements')}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#EFEAE2] hover:bg-stone-200 text-xs font-mono text-[#10271F] transition-colors touch-target"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to Agreements</span>
                    </button>
                    <JobTimelineScreen />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR (Fixed at bottom on < lg screens) */}
      <nav
        aria-label="Mobile workspace navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-t border-[#E8E2D5] shadow-2xl px-2 pt-1 pb-[max(0.5rem,env(safe-area-inset-bottom,0px))]"
      >
        <div className="grid grid-cols-5 items-center justify-items-center max-w-md mx-auto">
          {/* 1. Overview */}
          <button
            onClick={() => handleNavClick('overview')}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors min-h-[44px] w-full ${
              workspacePage === 'overview'
                ? 'text-[#10271F] font-bold'
                : 'text-[#88857D] hover:text-[#10271F]'
            }`}
          >
            <LayoutDashboard className={`w-5 h-5 ${workspacePage === 'overview' ? 'text-[#E85B27]' : ''}`} />
            <span className="text-[10px] font-mono mt-0.5">Overview</span>
          </button>

          {/* 2. Agreements */}
          <button
            onClick={() => handleNavClick('agreements')}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors min-h-[44px] w-full relative ${
              workspacePage === 'agreements' || workspacePage === 'deed_review' || workspacePage === 'timeline_audit'
                ? 'text-[#10271F] font-bold'
                : 'text-[#88857D] hover:text-[#10271F]'
            }`}
          >
            <div className="relative">
              <FileText className={`w-5 h-5 ${workspacePage === 'agreements' ? 'text-[#E85B27]' : ''}`} />
              <span className="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-[#10271F] text-[9px] text-[#F8F5EC] flex items-center justify-center font-bold">
                {jobs.length}
              </span>
            </div>
            <span className="text-[10px] font-mono mt-0.5">Agreements</span>
          </button>

          {/* 3. ELEVATED FLOATING VOICE CAPTURE ACTION */}
          <button
            onClick={() => handleNavClick('voice_studio')}
            aria-label="Naya Kaam voice capture"
            className="flex flex-col items-center -mt-5 group"
          >
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-gradient-to-br from-[#E85B27] to-[#c5491c] text-white flex items-center justify-center shadow-glow-orange border-4 border-[#F8F5EC] active:scale-95 transition-transform">
              <Mic className="w-6 h-6 animate-pulse" />
            </div>
            <span className="text-[10px] font-mono font-bold text-[#E85B27] mt-0.5">
              Naya Kaam
            </span>
          </button>

          {/* 4. Changes */}
          <button
            onClick={() => handleNavClick('changes')}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors min-h-[44px] w-full relative ${
              workspacePage === 'changes'
                ? 'text-[#10271F] font-bold'
                : 'text-[#88857D] hover:text-[#10271F]'
            }`}
          >
            <div className="relative">
              <AlertCircle className={`w-5 h-5 ${workspacePage === 'changes' ? 'text-[#E85B27]' : ''}`} />
              {pendingChangesCount > 0 && (
                <span className="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-purple-600 text-[9px] text-white flex items-center justify-center font-bold">
                  {pendingChangesCount}
                </span>
              )}
            </div>
            <span className="text-[10px] font-mono mt-0.5">Changes</span>
          </button>

          {/* 5. Payments */}
          <button
            onClick={() => handleNavClick('payments')}
            className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-colors min-h-[44px] w-full ${
              workspacePage === 'payments'
                ? 'text-[#10271F] font-bold'
                : 'text-[#88857D] hover:text-[#10271F]'
            }`}
          >
            <IndianRupee className={`w-5 h-5 ${workspacePage === 'payments' ? 'text-[#E85B27]' : ''}`} />
            <span className="text-[10px] font-mono mt-0.5">Payments</span>
          </button>
        </div>
      </nav>

      {/* MOBILE "MORE" BOTTOM SHEET DRAWER */}
      <AnimatePresence>
        {mobileMoreOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMoreOpen(false)}
              className="absolute inset-0 bg-[#071E17]/60 backdrop-blur-sm"
            />

            {/* Bottom Sheet */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="relative z-10 bg-[#FDFBF7] rounded-t-3xl border-t border-[#E8E2D5] shadow-2xl p-5 pb-[max(1.5rem,env(safe-area-inset-bottom,0px))] max-h-[85vh] overflow-y-auto text-left font-mono"
            >
              {/* Grabber handle */}
              <div className="w-10 h-1 rounded-full bg-[#E8E2D5] mx-auto mb-4" />

              <div className="flex items-center justify-between pb-3 border-b border-[#E8E2D5] mb-3">
                <span className="text-xs uppercase tracking-wider text-[#88857D] font-bold">
                  Workspace Actions & Tools
                </span>
                <button
                  onClick={() => setMobileMoreOpen(false)}
                  className="p-1 rounded-full text-stone-400 hover:text-stone-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Secondary Navigation Options */}
              <div className="space-y-1 mb-5">
                <button
                  onClick={() => handleNavClick('awaiting')}
                  className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-[#EFEAE2] transition-colors text-xs font-bold text-[#10271F] touch-target"
                >
                  <div className="flex items-center space-x-2.5">
                    <Clock className="w-4 h-4 text-amber-600" />
                    <span>Awaiting Customer Confirmation</span>
                  </div>
                  {awaitingCount > 0 ? (
                    <span className="text-[10px] bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full">
                      {awaitingCount}
                    </span>
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#88857D]" />
                  )}
                </button>

                <button
                  onClick={() => handleNavClick('memory')}
                  className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-[#EFEAE2] transition-colors text-xs font-bold text-[#10271F] touch-target"
                >
                  <div className="flex items-center space-x-2.5">
                    <Sparkles className="w-4 h-4 text-[#F6A84B]" />
                    <span>Memory & Knowledge Q&A</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#88857D]" />
                </button>

                <button
                  onClick={() => handleNavClick('settings')}
                  className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-[#EFEAE2] transition-colors text-xs font-bold text-[#10271F] touch-target"
                >
                  <div className="flex items-center space-x-2.5">
                    <Settings className="w-4 h-4 text-stone-600" />
                    <span>Settings & Trade Profile</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#88857D]" />
                </button>
              </div>

              {/* Demo Controls */}
              <div className="p-3.5 rounded-2xl bg-[#EFEAE2] border border-[#E8E2D5] space-y-2 mb-4">
                <span className="text-[10px] uppercase font-bold text-[#88857D] block mb-1">
                  Hackathon Demonstrator
                </span>
                <button
                  onClick={() => {
                    setMobileMoreOpen(false);
                    startGuidedDemo();
                  }}
                  className="w-full py-2.5 px-3 rounded-xl bg-[#10271F] text-white font-bold text-xs flex items-center justify-center space-x-2"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#F6A84B]" />
                  <span>Launch 8-Step Guided Demo</span>
                </button>

                <button
                  onClick={() => {
                    setMobileMoreOpen(false);
                    resetAllDemoData();
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-white text-stone-600 font-medium text-[11px] flex items-center justify-center space-x-1.5 border border-[#E8E2D5]"
                >
                  <RotateCcw className="w-3 h-3 text-[#E85B27]" />
                  <span>Reset Demo Scenarios</span>
                </button>
              </div>

              {/* Back to Story Website */}
              <button
                onClick={() => {
                  setMobileMoreOpen(false);
                  exitToLanding();
                }}
                className="w-full py-3 rounded-2xl bg-[#F8F5EC] text-[#10271F] font-bold text-xs flex items-center justify-center space-x-2 border border-[#E8E2D5] touch-target"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Marketing Story Page</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
