// Persistent Storage & Seed Data Management for Hisaab Bol
import { Job, AgreementVersion } from '../types/agreement';

const STORAGE_KEY = 'hisaab_bol_jobs_v1';
const OFFLINE_DRAFT_KEY = 'hisaab_bol_offline_draft_v1';

/**
 * Creates the initial demo job for Sharma ji
 */
export function createInitialDemoJob(): Job {
  const baseTime = new Date('2026-11-23T10:30:00+05:30').toISOString();

  const v1: AgreementVersion = {
    versionNumber: 1,
    timestamp: baseTime,
    workItems: [
      { id: 'item-1', description: 'Lights Installation', quantity: 8, unit: 'lights' },
      { id: 'item-2', description: 'Fans Installation', quantity: 3, unit: 'fans' },
    ],
    labourPaise: 250000, // ₹2,500
    materialCondition: 'charged_separately',
    advancePaise: 50000, // ₹500
    completionDate: '2026-11-29',
    completionDateDisplay: 'Sunday, 29 Nov 2026',
    originalTranscript: 'Sharma ji ke ghar aath lights aur teen fans lagane hain. Labour dhai hazaar. Material alag. Sunday tak. Paanch sau advance mila.',
  };

  return {
    id: 'job-sharma-ji-demo',
    customerName: 'Sharma ji',
    customerPhone: '+91 98101 23456',
    workerName: 'Rajesh Kumar (Mistri Ji)',
    workerTrade: 'Independent Residential Electrician',
    workerLocation: 'Delhi-NCR',
    status: 'draft',
    createdAt: baseTime,
    updatedAt: baseTime,
    synced: true,
    currentVersionIndex: 0,
    versions: [v1],
    payments: [
      {
        id: 'pay-advance-1',
        jobId: 'job-sharma-ji-demo',
        amountPaise: 50000, // ₹500
        paymentDate: baseTime,
        reportedBy: 'worker',
        status: 'reported',
        notes: 'Token Advance received at site inspection',
      },
    ],
    proposedChanges: [],
    customerRequests: [],
    timeline: [
      {
        id: 'tl-1',
        jobId: 'job-sharma-ji-demo',
        timestamp: baseTime,
        actor: 'worker',
        action: 'job_created',
        title: 'Voice Agreement Captured',
        description: 'Spoken note transcribed: "Sharma ji ke ghar aath lights aur teen fans..."',
        badge: 'Voice Input',
        badgeColor: 'blue',
        meta: {
          transcript: 'Sharma ji ke ghar aath lights aur teen fans lagane hain. Labour dhai hazaar. Material alag. Sunday tak. Paanch sau advance mila.',
        },
      },
    ],
    shareToken: 'hb_demo_sharma_98101',
  };
}

/**
 * Creates other sample jobs to demonstrate realistic Delhi-NCR electrician workload
 */
export function createAuxiliaryJobs(): Job[] {
  const time1 = new Date('2026-11-22T14:15:00+05:30').toISOString();
  const time2 = new Date('2026-11-21T11:00:00+05:30').toISOString();

  return [
    {
      id: 'job-gupta-ji',
      customerName: 'Gupta ji (Sector 45 Gurgaon)',
      customerPhone: '+91 98711 54321',
      workerName: 'Rajesh Kumar',
      workerTrade: 'Electrician',
      workerLocation: 'Delhi-NCR',
      status: 'awaiting_customer_confirmation',
      createdAt: time1,
      updatedAt: time1,
      synced: true,
      currentVersionIndex: 0,
      versions: [
        {
          versionNumber: 1,
          timestamp: time1,
          workItems: [
            { id: 'g-1', description: 'MCB Tripping repair & 16A AC socket', quantity: 2, unit: 'points' },
            { id: 'g-2', description: 'Chandelier fitting in living room', quantity: 1, unit: 'unit' },
          ],
          labourPaise: 180000, // ₹1,800
          materialCondition: 'charged_separately',
          advancePaise: 0,
          completionDate: '2026-11-25',
          completionDateDisplay: 'Wednesday, 25 Nov 2026',
          workerConfirmedAt: time1,
        },
      ],
      payments: [],
      proposedChanges: [],
      customerRequests: [],
      timeline: [
        {
          id: 'tl-g1',
          jobId: 'job-gupta-ji',
          timestamp: time1,
          actor: 'worker',
          action: 'worker_confirmed',
          title: 'Electrician Confirmed & Shared',
          description: 'Link shared with Gupta ji for confirmation',
          badge: 'Awaiting Customer',
          badgeColor: 'amber',
        },
      ],
      shareToken: 'hb_gupta_sec45',
    },
    {
      id: 'job-verma-sahab',
      customerName: 'Verma Sahab (Mayur Vihar)',
      customerPhone: '+91 99100 87654',
      workerName: 'Rajesh Kumar',
      workerTrade: 'Electrician',
      workerLocation: 'Delhi-NCR',
      status: 'both_confirmed',
      createdAt: time2,
      updatedAt: time2,
      synced: true,
      currentVersionIndex: 0,
      versions: [
        {
          versionNumber: 1,
          timestamp: time2,
          workItems: [
            { id: 'v-1', description: 'Complete 2BHK LED panel light replacement', quantity: 14, unit: 'lights' },
          ],
          labourPaise: 320000, // ₹3,200
          materialCondition: 'included',
          advancePaise: 100000, // ₹1,000
          completionDate: '2026-11-28',
          completionDateDisplay: 'Saturday, 28 Nov 2026',
          workerConfirmedAt: time2,
          customerConfirmedAt: new Date('2026-11-21T16:30:00+05:30').toISOString(),
        },
      ],
      payments: [
        {
          id: 'pay-v1',
          jobId: 'job-verma-sahab',
          amountPaise: 100000,
          paymentDate: time2,
          reportedBy: 'worker',
          status: 'acknowledged',
        },
      ],
      proposedChanges: [],
      customerRequests: [],
      timeline: [
        {
          id: 'tl-v1',
          jobId: 'job-verma-sahab',
          timestamp: time2,
          actor: 'customer',
          action: 'customer_confirmed',
          title: 'Both Confirmed',
          description: 'Customer approved terms and paid ₹1,000 advance',
          badge: 'Both Confirmed',
          badgeColor: 'green',
        },
      ],
      shareToken: 'hb_verma_mv',
    },
  ];
}

/**
 * Loads all jobs from localStorage or initializes with demo seeds
 */
export function loadJobs(): Job[] {
  if (typeof window === 'undefined') return [createInitialDemoJob(), ...createAuxiliaryJobs()];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = [createInitialDemoJob(), ...createAuxiliaryJobs()];
      saveJobs(initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      const initial = [createInitialDemoJob(), ...createAuxiliaryJobs()];
      saveJobs(initial);
      return initial;
    }
    return parsed;
  } catch (e) {
    console.error('Failed to load jobs from localStorage', e);
    return [createInitialDemoJob(), ...createAuxiliaryJobs()];
  }
}

/**
 * Saves all jobs to localStorage
 */
export function saveJobs(jobs: Job[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  } catch (e) {
    console.error('Failed to save jobs to localStorage', e);
  }
}

/**
 * Reset Demo Data: restores Sharma ji to the clean initial demo state while keeping any custom jobs
 */
export function resetDemoJob(): Job[] {
  const currentJobs = loadJobs();
  const filtered = currentJobs.filter(j => j.id !== 'job-sharma-ji-demo');
  const freshDemo = createInitialDemoJob();
  const updated = [freshDemo, ...filtered];
  saveJobs(updated);
  return updated;
}

/**
 * Offline Draft handling
 */
export function saveOfflineDraft(draft: any) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(OFFLINE_DRAFT_KEY, JSON.stringify(draft));
  } catch {}
}

export function loadOfflineDraft(): any | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(OFFLINE_DRAFT_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearOfflineDraft() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(OFFLINE_DRAFT_KEY);
  } catch {}
}

