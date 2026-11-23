// Dedicated Application Shell & Workspace Layout for Hisaab Bol
import React, { useState } from 'react';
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
  Wrench,
  RotateCcw,
  Wifi,
  WifiOff,
  Menu,
  X,
  Plus,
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

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleNavClick = (page: WorkspacePage) => {
    setWorkspacePage(page);
    setSidebarOpen(false);
  };

  const getPageTitle = (page: WorkspacePage) => {
    switch (page) {
      case 'overview':
        return 'Overview Dashboard';
      case 'agreements':
        return 'Agreements Ledger';
      case 'awaiting':
        return 'Awaiting Confirmation';
      case 'changes':
        return 'Changes & Amendments';
      case 'payments':
        return 'Payment Records & Balances';
      case 'voice_studio':
        return 'Voice Capture Studio';
      case 'memory':
        return 'Memory & Knowledge Q&A';
      case 'settings':
        return 'Settings & Preferences';
      case 'deed_review':
        return activeJob ? `Agreement Deed • ${activeJob.customerName}` : 'Agreement Deed Review';
      case 'timeline_audit':
        return activeJob ? `Timeline & Audit • ${activeJob.customerName}` : 'Agreement Timeline';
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
    <div className="min-h-screen bg-[#F8F5EC] text-[#17221D] flex flex-col font-sans selection:bg-[#E85B27]/20 selection:text-[#10271F]">
      {/* Top Guided Demo Director's Bar for Hackathon Walkthrough */}
      <GuidedDemoBar />

      <div className="flex-1 flex overflow-hidden">
        {/* PERSISTENT SIDEBAR NAVIGATION (Desktop Fixed, Mobile Drawer) */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#FDFBF7] border-r border-[#E8E2D5] flex flex-col justify-between p-5 transition-transform duration-300 lg:static lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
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
            <nav className="space-y-1 font-mono text-xs">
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

          {/* Bottom Sidebar Actions: Demo Runner & Reset */}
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
                  Workspace
                </span>
                <h3 className="font-serif text-lg font-bold text-[#10271F]">
                  {getPageTitle(workspacePage)}
                </h3>
              </div>
            </div>

            {/* Top Right Quick Actions */}
            <div className="flex items-center space-x-2">
              {/* Offline simulator toggle */}
              <button
                onClick={toggleOfflineSimulation}
                title={isOfflineSimulated ? 'Reconnect Network' : 'Simulate Offline Site'}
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
                  setIsCustomerView(true);
                  setCurrentView('customer');
                }}
                className="px-3 py-1.5 rounded-full text-xs font-mono font-semibold flex items-center space-x-1.5 transition-all shadow-hisaab-sm bg-[#FDFBF7] hover:bg-[#EFEAE2] text-[#17221D] border border-[#E8E2D5]"
                title="Preview zero-install customer view"
              >
                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span className="hidden sm:inline">Customer View</span>
              </button>

              {/* Create Agreement Shortcut */}
              <button
                onClick={() => setWorkspacePage('voice_studio')}
                className="px-4 py-1.5 rounded-full bg-[#E85B27] hover:bg-[#c5491c] text-white font-mono text-xs font-bold flex items-center space-x-1.5 shadow-hisaab-sm"
              >
                <Mic className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Naya Kaam</span>
              </button>
            </div>
          </header>

          {/* DEDICATED DISTINCT PAGE ROUTER */}
          <main className="flex-1 p-4 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={workspacePage}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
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
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#EFEAE2] hover:bg-stone-200 text-xs font-mono text-[#10271F] transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to Agreements Ledger</span>
                    </button>
                    <AgreementReviewScreen />
                  </div>
                )}

                {workspacePage === 'timeline_audit' && (
                  <div className="max-w-4xl mx-auto space-y-4">
                    <button
                      onClick={() => setWorkspacePage('agreements')}
                      className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-[#EFEAE2] hover:bg-stone-200 text-xs font-mono text-[#10271F] transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to Agreements Ledger</span>
                    </button>
                    <JobTimelineScreen />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
};
