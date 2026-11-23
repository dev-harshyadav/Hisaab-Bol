// Types for Hisaab Bol

export type AgreementStatus =
  | 'draft'
  | 'awaiting_worker_confirmation'
  | 'awaiting_customer_confirmation'
  | 'both_confirmed'
  | 'change_pending_approval'
  | 'payment_recorded'
  | 'completed'
  | 'not_synced';

export type MaterialCondition = 'charged_separately' | 'included' | 'undecided' | 'not_specified';

export interface WorkItem {
  id: string;
  description: string;
  quantity: number;
  unit?: string; // 'lights', 'fans', 'sockets', 'points', etc.
  wasCorrected?: boolean;
}

export interface AgreementVersion {
  versionNumber: number;
  timestamp: string; // ISO string
  workItems: WorkItem[];
  labourPaise: number; // Stored in integer paise (e.g. 250000 = ₹2,500)
  materialCondition: MaterialCondition;
  materialCostPaise?: number; // Optional; never mixed with labour
  materialNotes?: string;
  advancePaise: number; // e.g. 50000 = ₹500
  completionDate: string; // YYYY-MM-DD
  completionDateDisplay: string; // e.g. "Sunday, 29 Nov 2026"
  workerConfirmedAt?: string;
  customerConfirmedAt?: string;
  originalTranscript?: string;
  correctionNote?: string;
}

export interface ProposedChange {
  id: string;
  jobId: string;
  versionId: number;
  description: string;
  additionalLabourPaise: number; // e.g. 40000 = ₹400
  proposedBy: 'worker' | 'customer';
  proposedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  resolvedAt?: string;
  transcript?: string;
}

export interface Payment {
  id: string;
  jobId: string;
  amountPaise: number; // e.g. 100000 = ₹1,000
  paymentDate: string; // ISO
  reportedBy: 'worker' | 'customer';
  status: 'reported' | 'acknowledged' | 'disputed';
  notes?: string;
  transcript?: string;
}

export type TimelineActor = 'worker' | 'customer' | 'system';

export interface TimelineEvent {
  id: string;
  jobId: string;
  timestamp: string;
  actor: TimelineActor;
  action: string;
  title: string;
  description: string;
  badge?: string;
  badgeColor?: 'orange' | 'green' | 'blue' | 'purple' | 'amber' | 'slate';
  meta?: {
    version?: number;
    labourPaise?: number;
    paymentPaise?: number;
    balancePaise?: number;
    changeId?: string;
    transcript?: string;
    correctionDiff?: string;
  };
}

export interface CustomerCorrectionRequest {
  id: string;
  jobId: string;
  requestedAt: string;
  message: string;
  status: 'pending_worker_review' | 'resolved' | 'dismissed';
}

export interface Job {
  id: string;
  customerName: string;
  customerPhone?: string;
  workerName: string;
  workerTrade: string; // 'Electrician'
  workerLocation: string; // 'Delhi-NCR'
  status: AgreementStatus;
  createdAt: string;
  updatedAt: string;
  synced: boolean;
  
  // Versions history
  currentVersionIndex: number;
  versions: AgreementVersion[];
  
  // Payments
  payments: Payment[];
  
  // Proposed Changes (Additional Work)
  proposedChanges: ProposedChange[];
  
  // Customer correction requests
  customerRequests: CustomerCorrectionRequest[];
  
  // Timeline
  timeline: TimelineEvent[];
  
  // Share token / URL ID
  shareToken: string;
}

export interface AmbiguityPrompt {
  id: string;
  type: 'amount' | 'date' | 'material' | 'customer_name';
  question: string;
  options: {
    label: string;
    value: any;
  }[];
  originalSpeech: string;
  targetField: string;
}

export interface ExtractionResult {
  customerName: string;
  workItems: WorkItem[];
  labourPaise: number;
  materialCondition: MaterialCondition;
  materialCostPaise?: number;
  advancePaise: number;
  completionDate: string;
  completionDateDisplay: string;
  rawTranscript: string;
  ambiguities?: AmbiguityPrompt[];
}

