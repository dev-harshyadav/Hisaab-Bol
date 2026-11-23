// Central State & Business Logic for Hisaab Bol
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  Job,
  AgreementVersion,
  ExtractionResult,
  ProposedChange,
  Payment,
  TimelineEvent,
} from '../types/agreement';
import {
  loadJobs,
  saveJobs,
  resetDemoJob,
  saveOfflineDraft,
  clearOfflineDraft,
} from '../utils/storage';
import {
  applyVoiceCorrection,
} from '../utils/nlpParser';
import { formatINR, calculateJobFinancials } from '../utils/currency';
import { speechService } from '../utils/speech';
import { sounds } from '../utils/soundEffects';
import confetti from 'canvas-confetti';

export type WorkspacePage =
  | 'overview'
  | 'agreements'
  | 'awaiting'
  | 'changes'
  | 'payments'
  | 'voice_studio'
  | 'memory'
  | 'settings'
  | 'deed_review'
  | 'timeline_audit';

export type AppScreen = WorkspacePage | 'home' | 'voice_capture' | 'agreement_review' | 'customer_review' | 'timeline' | 'qa_memory';

export type AppView = 'landing' | 'workspace' | 'customer';

interface AppContextType {
  jobs: Job[];
  activeJobId: string | null;
  activeJob: Job | null;
  currentScreen: AppScreen;
  workspacePage: WorkspacePage;
  currentView: AppView;
  isCustomerView: boolean;
  isOfflineSimulated: boolean;
  isSpeaking: boolean;
  activeUtterance: string | null;
  
  // Guided Demo
  isDemoRunning: boolean;
  currentDemoStep: number;
  demoMessage: string | null;
  
  // Navigation
  navigate: (screen: AppScreen) => void;
  setWorkspacePage: (page: WorkspacePage) => void;
  setCurrentView: (view: AppView) => void;
  enterWorkspace: (pageOrScreen?: AppScreen, targetJobId?: string) => void;
  exitToLanding: () => void;
  selectJob: (jobId: string) => void;
  setIsCustomerView: (isCustomer: boolean) => void;
  toggleOfflineSimulation: () => void;
  
  // Audio Speech
  speakText: (text: string, onEnd?: () => void) => void;
  stopSpeaking: () => void;
  
  // Job Flow
  createJobFromExtraction: (extraction: ExtractionResult) => Job;
  correctAgreementByVoice: (jobId: string, speech: string) => { changedField: string; diffSummary: string; readBackText: string };
  workerConfirmAgreement: (jobId: string) => void;
  customerConfirmAgreement: (jobId: string) => void;
  customerRequestCorrection: (jobId: string, message: string) => void;
  proposeAdditionalWork: (jobId: string, speechOrData: { description: string; additionalLabourPaise: number; transcript?: string }) => void;
  approveAdditionalWork: (jobId: string, changeId: string) => void;
  rejectAdditionalWork: (jobId: string, changeId: string) => void;
  recordPayment: (jobId: string, amountPaise: number, notes?: string, transcript?: string) => void;
  acknowledgePayment: (jobId: string, paymentId: string) => void;
  disputePayment: (jobId: string, paymentId: string) => void;
  retrySync: (jobId: string) => void;
  
  // Demo Runner
  startGuidedDemo: () => void;
  runDemoStep: (step: number) => void;
  nextDemoStep: () => void;
  previousDemoStep: () => void;
  stopGuidedDemo: () => void;
  resetAllDemoData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [jobs, setJobs] = useState<Job[]>(() => loadJobs());
  const [activeJobId, setActiveJobId] = useState<string | null>('job-sharma-ji-demo');
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('home');
  const [workspacePage, setWorkspacePage] = useState<WorkspacePage>('overview');
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [isCustomerView, setIsCustomerView] = useState<boolean>(false);
  const [isOfflineSimulated, setIsOfflineSimulated] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [activeUtterance, setActiveUtterance] = useState<string | null>(null);

  // Demo Runner state
  const [isDemoRunning, setIsDemoRunning] = useState<boolean>(false);
  const [currentDemoStep, setCurrentDemoStep] = useState<number>(0);
  const [demoMessage, setDemoMessage] = useState<string | null>(null);

  // Initialize view from URL hash on mount
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      const path = window.location.pathname;
      if (hash.startsWith('#customer-review') || path.startsWith('/customer-review')) {
        setCurrentView('customer');
        setIsCustomerView(true);
      } else if (hash === '#app' || hash === '#workspace' || path === '/app' || hash.startsWith('#/app')) {
        setCurrentView('workspace');
      } else if (hash === '' && (path === '/' || path === '')) {
        setCurrentView('landing');
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Sync to localStorage
  useEffect(() => {
    saveJobs(jobs);
  }, [jobs]);

  const activeJob = jobs.find(j => j.id === activeJobId) || jobs[0] || null;

  const normalizePage = (target?: AppScreen): WorkspacePage => {
    if (!target) return 'overview';
    if (target === 'home' || target === 'overview') return 'overview';
    if (target === 'voice_capture' || target === 'voice_studio') return 'voice_studio';
    if (target === 'agreement_review' || target === 'deed_review') return 'deed_review';
    if (target === 'timeline' || target === 'timeline_audit') return 'timeline_audit';
    if (target === 'qa_memory' || target === 'memory') return 'memory';
    if (target === 'payments') return 'payments';
    if (target === 'agreements') return 'agreements';
    if (target === 'awaiting') return 'awaiting';
    if (target === 'changes') return 'changes';
    if (target === 'settings') return 'settings';
    return 'overview';
  };

  const navigate = (screen: AppScreen) => {
    stopSpeaking();
    setCurrentScreen(screen);
    setWorkspacePage(normalizePage(screen));
  };

  const enterWorkspace = (target?: AppScreen, targetJobId?: string) => {
    stopSpeaking();
    if (targetJobId) setActiveJobId(targetJobId);
    const page = normalizePage(target);
    setWorkspacePage(page);
    setCurrentScreen(page);
    setCurrentView('workspace');
    window.location.hash = '#app';
    sounds.playUpdate();
  };

  const exitToLanding = () => {
    stopSpeaking();
    setCurrentView('landing');
    window.location.hash = '';
    sounds.playUpdate();
  };

  const selectJob = (jobId: string) => {
    stopSpeaking();
    setActiveJobId(jobId);
  };

  const toggleOfflineSimulation = () => {
    setIsOfflineSimulated(prev => !prev);
  };

  const speakText = (text: string, onEnd?: () => void) => {
    setIsSpeaking(true);
    setActiveUtterance(text);
    speechService.speak(text, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => {
        setIsSpeaking(false);
        setActiveUtterance(null);
        onEnd?.();
      },
    });
  };

  const stopSpeaking = () => {
    speechService.cancelSpeech();
    setIsSpeaking(false);
    setActiveUtterance(null);
  };

  /**
   * Creates a new job from voice extraction
   */
  const createJobFromExtraction = (extraction: ExtractionResult): Job => {
    const now = new Date().toISOString();
    const jobId = `job-${Date.now()}`;

    const initialVersion: AgreementVersion = {
      versionNumber: 1,
      timestamp: now,
      workItems: extraction.workItems,
      labourPaise: extraction.labourPaise,
      materialCondition: extraction.materialCondition,
      materialCostPaise: extraction.materialCostPaise,
      advancePaise: extraction.advancePaise,
      completionDate: extraction.completionDate,
      completionDateDisplay: extraction.completionDateDisplay,
      originalTranscript: extraction.rawTranscript,
    };

    const initialPayments: Payment[] = [];
    if (extraction.advancePaise > 0) {
      initialPayments.push({
        id: `pay-${Date.now()}`,
        jobId,
        amountPaise: extraction.advancePaise,
        paymentDate: now,
        reportedBy: 'worker',
        status: 'reported',
        notes: 'Advance recorded from agreement speech',
      });
    }

    const initialTimeline: TimelineEvent[] = [
      {
        id: `tl-${Date.now()}-1`,
        jobId,
        timestamp: now,
        actor: 'worker',
        action: 'job_created',
        title: 'Voice Agreement Captured',
        description: `Voice note processed: "${extraction.rawTranscript.slice(0, 60)}..."`,
        badge: 'Voice Input',
        badgeColor: 'blue',
        meta: { transcript: extraction.rawTranscript },
      },
    ];

    const newJob: Job = {
      id: jobId,
      customerName: extraction.customerName,
      workerName: 'Rajesh Kumar (Mistri Ji)',
      workerTrade: 'Electrician',
      workerLocation: 'Delhi-NCR',
      status: 'awaiting_worker_confirmation',
      createdAt: now,
      updatedAt: now,
      synced: !isOfflineSimulated,
      currentVersionIndex: 0,
      versions: [initialVersion],
      payments: initialPayments,
      proposedChanges: [],
      customerRequests: [],
      timeline: initialTimeline,
      shareToken: `hb_${Date.now()}`,
    };

    if (isOfflineSimulated) {
      newJob.status = 'not_synced';
      saveOfflineDraft(newJob);
    }

    setJobs(prev => [newJob, ...prev]);
    setActiveJobId(jobId);
    sounds.playUpdate();
    return newJob;
  };

  /**
   * Applies voice correction to active agreement
   */
  const correctAgreementByVoice = (jobId: string, speech: string) => {
    const job = jobs.find(j => j.id === jobId);
    if (!job) throw new Error('Job not found');

    const currentVer = job.versions[job.currentVersionIndex];
    const { updatedVersion, changedField, diffSummary, readBackText } = applyVoiceCorrection(currentVer, speech);

    const now = new Date().toISOString();
    const timelineEntry: TimelineEvent = {
      id: `tl-${Date.now()}`,
      jobId,
      timestamp: now,
      actor: 'worker',
      action: 'agreement_corrected',
      title: 'Agreement Corrected by Voice',
      description: diffSummary,
      badge: 'Voice Correction',
      badgeColor: 'amber',
      meta: {
        transcript: speech,
        correctionDiff: diffSummary,
        version: updatedVersion.versionNumber,
      },
    };

    const updatedJob: Job = {
      ...job,
      status: 'awaiting_worker_confirmation',
      updatedAt: now,
      synced: !isOfflineSimulated,
      currentVersionIndex: job.versions.length,
      versions: [...job.versions, updatedVersion],
      timeline: [timelineEntry, ...job.timeline],
    };

    setJobs(prev => prev.map(j => (j.id === jobId ? updatedJob : j)));
    sounds.playUpdate();

    return { changedField, diffSummary, readBackText };
  };

  /**
   * Worker explicitly confirms agreement
   */
  const workerConfirmAgreement = (jobId: string) => {
    const now = new Date().toISOString();
    sounds.playSuccess();

    setJobs(prev =>
      prev.map(j => {
        if (j.id !== jobId) return j;
        const currentVer = { ...j.versions[j.currentVersionIndex], workerConfirmedAt: now };
        const updatedVersions = [...j.versions];
        updatedVersions[j.currentVersionIndex] = currentVer;

        const isBoth = !!currentVer.customerConfirmedAt;
        const newStatus = isBoth ? 'both_confirmed' : 'awaiting_customer_confirmation';

        const tl: TimelineEvent = {
          id: `tl-${Date.now()}`,
          jobId,
          timestamp: now,
          actor: 'worker',
          action: 'worker_confirmed',
          title: 'Electrician Confirmed Agreement',
          description: `Electrician Rajesh confirmed terms for v${currentVer.versionNumber}`,
          badge: 'Worker Confirmed',
          badgeColor: 'blue',
          meta: { version: currentVer.versionNumber },
        };

        return {
          ...j,
          status: newStatus,
          updatedAt: now,
          synced: !isOfflineSimulated,
          versions: updatedVersions,
          timeline: [tl, ...j.timeline],
        };
      })
    );
  };

  /**
   * Customer explicitly confirms agreement
   */
  const customerConfirmAgreement = (jobId: string) => {
    const now = new Date().toISOString();
    sounds.playSuccess();

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#E85B27', '#10271F', '#F6A84B', '#16A34A'],
      });
    } catch {}

    setJobs(prev =>
      prev.map(j => {
        if (j.id !== jobId) return j;
        const currentVer = { ...j.versions[j.currentVersionIndex], customerConfirmedAt: now };
        const updatedVersions = [...j.versions];
        updatedVersions[j.currentVersionIndex] = currentVer;

        const tl: TimelineEvent = {
          id: `tl-${Date.now()}`,
          jobId,
          timestamp: now,
          actor: 'customer',
          action: 'customer_confirmed',
          title: 'Customer Confirmed Agreement',
          description: `${j.customerName} reviewed and confirmed agreement v${currentVer.versionNumber}`,
          badge: 'Both Confirmed',
          badgeColor: 'green',
          meta: { version: currentVer.versionNumber },
        };

        return {
          ...j,
          status: 'both_confirmed',
          updatedAt: now,
          synced: !isOfflineSimulated,
          versions: updatedVersions,
          timeline: [tl, ...j.timeline],
        };
      })
    );
  };

  /**
   * Customer requests a correction via text/voice
   */
  const customerRequestCorrection = (jobId: string, message: string) => {
    const now = new Date().toISOString();
    sounds.playUpdate();

    setJobs(prev =>
      prev.map(j => {
        if (j.id !== jobId) return j;
        const newReq = {
          id: `req-${Date.now()}`,
          jobId,
          requestedAt: now,
          message,
          status: 'pending_worker_review' as const,
        };

        const tl: TimelineEvent = {
          id: `tl-${Date.now()}`,
          jobId,
          timestamp: now,
          actor: 'customer',
          action: 'correction_requested',
          title: 'Customer Requested Correction',
          description: `Customer note: "${message}"`,
          badge: 'Review Needed',
          badgeColor: 'amber',
        };

        return {
          ...j,
          updatedAt: now,
          customerRequests: [newReq, ...j.customerRequests],
          timeline: [tl, ...j.timeline],
        };
      })
    );
  };

  /**
   * Proposes additional work (change request)
   */
  const proposeAdditionalWork = (
    jobId: string,
    speechOrData: { description: string; additionalLabourPaise: number; transcript?: string }
  ) => {
    const now = new Date().toISOString();
    sounds.playUpdate();

    setJobs(prev =>
      prev.map(j => {
        if (j.id !== jobId) return j;
        const newChange: ProposedChange = {
          id: `chg-${Date.now()}`,
          jobId,
          versionId: j.versions[j.currentVersionIndex].versionNumber,
          description: speechOrData.description,
          additionalLabourPaise: speechOrData.additionalLabourPaise,
          proposedBy: 'worker',
          proposedAt: now,
          status: 'pending',
          transcript: speechOrData.transcript,
        };

        const tl: TimelineEvent = {
          id: `tl-${Date.now()}`,
          jobId,
          timestamp: now,
          actor: 'worker',
          action: 'change_proposed',
          title: 'Additional Work Proposed',
          description: `${speechOrData.description} (+${formatINR(speechOrData.additionalLabourPaise)}). Awaiting Customer Approval.`,
          badge: 'Change Pending',
          badgeColor: 'amber',
          meta: {
            changeId: newChange.id,
            labourPaise: speechOrData.additionalLabourPaise,
            transcript: speechOrData.transcript,
          },
        };

        return {
          ...j,
          status: 'change_pending_approval',
          updatedAt: now,
          synced: !isOfflineSimulated,
          proposedChanges: [newChange, ...j.proposedChanges],
          timeline: [tl, ...j.timeline],
        };
      })
    );
  };

  /**
   * Customer approves proposed additional work
   */
  const approveAdditionalWork = (jobId: string, changeId: string) => {
    const now = new Date().toISOString();
    sounds.playSuccess();

    setJobs(prev =>
      prev.map(j => {
        if (j.id !== jobId) return j;
        const targetChange = j.proposedChanges.find(c => c.id === changeId);
        if (!targetChange) return j;

        const updatedChanges = j.proposedChanges.map(c =>
          c.id === changeId ? { ...c, status: 'approved' as const, resolvedAt: now } : c
        );

        const tl: TimelineEvent = {
          id: `tl-${Date.now()}`,
          jobId,
          timestamp: now,
          actor: 'customer',
          action: 'change_approved',
          title: 'Additional Work Approved by Customer',
          description: `Customer approved: ${targetChange.description} (+${formatINR(targetChange.additionalLabourPaise)} labour added)`,
          badge: 'Approved',
          badgeColor: 'green',
          meta: {
            changeId,
            labourPaise: targetChange.additionalLabourPaise,
          },
        };

        return {
          ...j,
          status: 'both_confirmed',
          updatedAt: now,
          synced: !isOfflineSimulated,
          proposedChanges: updatedChanges,
          timeline: [tl, ...j.timeline],
        };
      })
    );
  };

  /**
   * Customer rejects proposed additional work
   */
  const rejectAdditionalWork = (jobId: string, changeId: string) => {
    const now = new Date().toISOString();
    setJobs(prev =>
      prev.map(j => {
        if (j.id !== jobId) return j;
        const targetChange = j.proposedChanges.find(c => c.id === changeId);
        if (!targetChange) return j;

        const updatedChanges = j.proposedChanges.map(c =>
          c.id === changeId ? { ...c, status: 'rejected' as const, resolvedAt: now } : c
        );

        const tl: TimelineEvent = {
          id: `tl-${Date.now()}`,
          jobId,
          timestamp: now,
          actor: 'customer',
          action: 'change_rejected',
          title: 'Proposed Change Declined',
          description: `Customer declined additional work: ${targetChange.description}`,
          badge: 'Declined',
          badgeColor: 'slate',
        };

        return {
          ...j,
          status: 'both_confirmed',
          updatedAt: now,
          proposedChanges: updatedChanges,
          timeline: [tl, ...j.timeline],
        };
      })
    );
  };

  /**
   * Records a payment
   */
  const recordPayment = (
    jobId: string,
    amountPaise: number,
    notes?: string,
    transcript?: string
  ) => {
    const now = new Date().toISOString();
    sounds.playSuccess();

    setJobs(prev =>
      prev.map(j => {
        if (j.id !== jobId) return j;
        const newPayment: Payment = {
          id: `pay-${Date.now()}`,
          jobId,
          amountPaise,
          paymentDate: now,
          reportedBy: 'worker',
          status: 'reported',
          notes: notes || 'Payment reported via voice',
          transcript,
        };

        const currentVer = j.versions[j.currentVersionIndex];
        const fin = calculateJobFinancials(currentVer, j.proposedChanges, [...j.payments, newPayment]);

        const tl: TimelineEvent = {
          id: `tl-${Date.now()}`,
          jobId,
          timestamp: now,
          actor: 'worker',
          action: 'payment_recorded',
          title: `Payment Recorded: ${formatINR(amountPaise)}`,
          description: `Reported by Electrician Rajesh. Remaining balance: ${formatINR(fin.confirmedRemainingLabourPaise)}.`,
          badge: 'Payment Recorded',
          badgeColor: 'green',
          meta: {
            paymentPaise: amountPaise,
            balancePaise: fin.confirmedRemainingLabourPaise,
            transcript,
          },
        };

        return {
          ...j,
          status: fin.confirmedRemainingLabourPaise === 0 ? 'completed' : j.status,
          updatedAt: now,
          synced: !isOfflineSimulated,
          payments: [newPayment, ...j.payments],
          timeline: [tl, ...j.timeline],
        };
      })
    );
  };

  const acknowledgePayment = (jobId: string, paymentId: string) => {
    const now = new Date().toISOString();
    setJobs(prev =>
      prev.map(j => {
        if (j.id !== jobId) return j;
        const targetPay = j.payments.find(p => p.id === paymentId);
        if (!targetPay) return j;

        const updatedPays = j.payments.map(p =>
          p.id === paymentId ? { ...p, status: 'acknowledged' as const } : p
        );

        const tl: TimelineEvent = {
          id: `tl-${Date.now()}`,
          jobId,
          timestamp: now,
          actor: 'customer',
          action: 'payment_acknowledged',
          title: 'Payment Acknowledged by Customer',
          description: `${j.customerName} verified payment of ${formatINR(targetPay.amountPaise)}`,
          badge: 'Acknowledged',
          badgeColor: 'green',
        };

        return {
          ...j,
          payments: updatedPays,
          timeline: [tl, ...j.timeline],
        };
      })
    );
  };

  const disputePayment = (jobId: string, paymentId: string) => {
    const now = new Date().toISOString();
    setJobs(prev =>
      prev.map(j => {
        if (j.id !== jobId) return j;
        const updatedPays = j.payments.map(p =>
          p.id === paymentId ? { ...p, status: 'disputed' as const } : p
        );

        const tl: TimelineEvent = {
          id: `tl-${Date.now()}`,
          jobId,
          timestamp: now,
          actor: 'customer',
          action: 'payment_disputed',
          title: 'Payment Clarification Requested',
          description: 'Customer requested clarification regarding recorded payment entry',
          badge: 'Clarification Needed',
          badgeColor: 'amber',
        };

        return {
          ...j,
          payments: updatedPays,
          timeline: [tl, ...j.timeline],
        };
      })
    );
  };

  const retrySync = (jobId: string) => {
    setJobs(prev =>
      prev.map(j => (j.id === jobId ? { ...j, synced: true, status: j.status === 'not_synced' ? 'draft' : j.status } : j))
    );
    clearOfflineDraft();
    sounds.playSuccess();
  };

  /**
   * GUIDED DEMONSTRATION RUNNER
   */
  const startGuidedDemo = () => {
    const cleanJobs = resetDemoJob();
    setJobs(cleanJobs);
    setActiveJobId('job-sharma-ji-demo');
    setIsCustomerView(false);
    setIsDemoRunning(true);
    setCurrentView('workspace');
    runDemoStep(1);
  };

  const stopGuidedDemo = () => {
    setIsDemoRunning(false);
    setCurrentDemoStep(0);
    setDemoMessage(null);
    stopSpeaking();
  };

  const resetAllDemoData = () => {
    stopGuidedDemo();
    const fresh = resetDemoJob();
    setJobs(fresh);
    setActiveJobId('job-sharma-ji-demo');
    setCurrentScreen('home');
    setIsCustomerView(false);
    sounds.playUpdate();
  };

  const runDemoStep = (step: number) => {
    setCurrentDemoStep(step);
    setCurrentView('workspace');

    switch (step) {
      case 1: {
        setActiveJobId('job-sharma-ji-demo');
        setIsCustomerView(false);
        setWorkspacePage('deed_review');
        setCurrentScreen('deed_review');
        setDemoMessage('Step 1/8: Voice Agreement Created for Sharma ji (8 lights, 3 fans, ₹2,500 labour, Sunday deadline, ₹500 advance).');
        const readBack = 'Aath lights aur teen fans lagane hain. Labour ₹2,500 hai, material alag hai. ₹500 advance mila hai, labour ke ₹2,000 baaki hain. Kaam Sunday tak complete karna hai. Kya yeh sahi hai?';
        speakText(readBack);
        break;
      }
      case 2: {
        setIsCustomerView(false);
        setWorkspacePage('deed_review');
        setCurrentScreen('deed_review');
        const speech = 'Nahi, teen nahi chaar fans.';
        setDemoMessage('Step 2/8: Spoken correction: "Nahi, teen nahi chaar fans". Notice only Fans changed from 3 to 4!');
        const { readBackText } = correctAgreementByVoice('job-sharma-ji-demo', speech);
        speakText(readBackText);
        break;
      }
      case 3: {
        setIsCustomerView(false);
        workerConfirmAgreement('job-sharma-ji-demo');
        setWorkspacePage('deed_review');
        setCurrentScreen('deed_review');
        setDemoMessage('Step 3/8: Electrician explicitly confirmed agreement. Status is now: "Awaiting Customer Confirmation". Share link created.');
        speakText('Electrician ne agreement confirm kar diya hai. Ab customer confirmation ka intezaar hai.');
        break;
      }
      case 4: {
        setIsCustomerView(true);
        setCurrentView('customer');
        setDemoMessage('Step 4/8: Switched to Customer Review. Sharma ji taps "Confirm Agreement". Status updates to "Both Confirmed"!');
        customerConfirmAgreement('job-sharma-ji-demo');
        speakText('Sharma ji ne hisaab approve kiya. Dono taraf se confirm ho gaya!');
        break;
      }
      case 5: {
        setIsCustomerView(false);
        setWorkspacePage('changes');
        setCurrentScreen('changes');
        setDemoMessage('Step 5/8: Electrician proposes extra work: "Do extra sockets, ₹400 labour extra". Confirmed total remains ₹2,500 until approved.');
        proposeAdditionalWork('job-sharma-ji-demo', {
          description: '2 Extra Sockets Installation',
          additionalLabourPaise: 40000,
          transcript: 'Do extra sockets lagane hain, chaar sau labour extra.',
        });
        speakText('Do extra sockets ka badlaav propose kiya gaya hai, ₹400 labour extra. Customer approval pending hai.');
        break;
      }
      case 6: {
        setIsCustomerView(true);
        setCurrentView('customer');
        setDemoMessage('Step 6/8: Customer approves extra sockets. Confirmed labour updates from ₹2,500 to ₹2,900. Balance becomes ₹2,400.');
        const currentJob = loadJobs().find(j => j.id === 'job-sharma-ji-demo') || activeJob;
        const pendingChg = currentJob?.proposedChanges.find(c => c.status === 'pending');
        if (pendingChg) {
          approveAdditionalWork('job-sharma-ji-demo', pendingChg.id);
        }
        speakText('Customer ne extra sockets approve kar diye hain. Total confirmed labour do hazaar nau sau ho gaya.');
        break;
      }
      case 7: {
        setIsCustomerView(false);
        setWorkspacePage('payments');
        setCurrentScreen('payments');
        setDemoMessage('Step 7/8: Electrician records payment: "Ek hazaar aur mile". Balance reduces from ₹2,400 to ₹1,400!');
        recordPayment('job-sharma-ji-demo', 100000, 'Second payment received at site', 'Ek hazaar aur mile.');
        speakText('₹1,000 payment record ho gaya. Total payment ₹1,500 ho gaya hai.');
        break;
      }
      case 8: {
        setIsCustomerView(false);
        setWorkspacePage('memory');
        setCurrentScreen('memory');
        setDemoMessage('Step 8/8: Query: "Kitna baaki hai?". System retrieves stored agreement records & answers: "₹1,400 labour balance baaki hai."');
        const finalAnswer = '₹1,400 labour balance baaki hai.';
        speakText(finalAnswer);
        break;
      }
      default:
        stopGuidedDemo();
        break;
    }
  };

  const nextDemoStep = () => {
    if (currentDemoStep < 8) {
      runDemoStep(currentDemoStep + 1);
    } else {
      stopGuidedDemo();
    }
  };

  const previousDemoStep = () => {
    if (currentDemoStep > 1) {
      runDemoStep(currentDemoStep - 1);
    }
  };

  return (
    <AppContext.Provider
      value={{
        jobs,
        activeJobId,
        activeJob,
        currentScreen,
        workspacePage,
        setWorkspacePage,
        currentView,
        isCustomerView,
        isOfflineSimulated,
        isSpeaking,
        activeUtterance,
        isDemoRunning,
        currentDemoStep,
        demoMessage,
        navigate,
        setCurrentView,
        enterWorkspace,
        exitToLanding,
        selectJob,
        setIsCustomerView,
        toggleOfflineSimulation,
        speakText,
        stopSpeaking,
        createJobFromExtraction,
        correctAgreementByVoice,
        workerConfirmAgreement,
        customerConfirmAgreement,
        customerRequestCorrection,
        proposeAdditionalWork,
        approveAdditionalWork,
        rejectAdditionalWork,
        recordPayment,
        acknowledgePayment,
        disputePayment,
        retrySync,
        startGuidedDemo,
        runDemoStep,
        nextDemoStep,
        previousDemoStep,
        stopGuidedDemo,
        resetAllDemoData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
