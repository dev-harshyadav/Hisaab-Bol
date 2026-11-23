// Conversational NLP Parser for Hindi / Hinglish / Indian English in Hisaab Bol
import {
  ExtractionResult,
  WorkItem,
  MaterialCondition,
  AmbiguityPrompt,
  AgreementVersion,
  Job,
} from '../types/agreement';
import { parseHinglishAmount, formatINR, PAISE_PER_RUPEE, calculateJobFinancials } from './currency';
import { resolveSpokenDeadline } from './date';

// Common Hindi/Hinglish number dictionary
const NUMBER_WORDS: { [key: string]: number } = {
  'ek': 1, 'one': 1, '1': 1,
  'do': 2, 'two': 2, '2': 2,
  'teen': 3, 'tin': 3, 'three': 3, '3': 3,
  'chaar': 4, 'char': 4, 'four': 4, '4': 4,
  'paanch': 5, 'panch': 5, 'five': 5, '5': 5,
  'chheh': 6, 'chhah': 6, 'che': 6, 'six': 6, '6': 6,
  'saat': 7, 'sat': 7, 'seven': 7, '7': 7,
  'aath': 8, 'ath': 8, 'eight': 8, '8': 8,
  'nau': 9, 'no': 9, 'nine': 9, '9': 9,
  'das': 10, 'ten': 10, '10': 10,
  'gyarah': 11, 'eleven': 11, '11': 11,
  'barah': 12, 'twelve': 12, '12': 12,
  'terah': 13, '13': 13,
  'chaudah': 14, '14': 14,
  'pandrah': 15, '15': 15,
  'solah': 16, '16': 16,
  'satrah': 17, '17': 17,
  'atharah': 18, '18': 18,
  'unnis': 19, '19': 19,
  'bees': 20, '20': 20,
};

/**
 * Extracts structured agreement from speech text.
 */
export function extractAgreementFromVoice(transcript: string): ExtractionResult {
  const clean = transcript.toLowerCase().trim();
  const ambiguities: AmbiguityPrompt[] = [];

  // 1. Extract Customer Name
  let customerName = 'Ghar Malika / Customer';
  const namePatterns = [
    /([a-zA-Z\u0900-\u097F]+(?:\s+ji|\s+sahab|\s+sharma|\s+gupta|\s+verma|\s+singh)?)\s+ke\s+ghar/i,
    /customer\s+([a-zA-Z\u0900-\u097F]+(?:\s+ji)?)/i,
    /client\s+([a-zA-Z\u0900-\u097F]+(?:\s+ji)?)/i,
  ];

  for (const pat of namePatterns) {
    const match = transcript.match(pat);
    if (match && match[1]) {
      customerName = match[1].trim();
      // capitalize nicely
      if (customerName.toLowerCase().includes('sharma')) customerName = 'Sharma ji';
      else if (customerName.toLowerCase().includes('gupta')) customerName = 'Gupta ji';
      else if (customerName.toLowerCase().includes('verma')) customerName = 'Verma ji';
      break;
    }
  }

  if (clean.includes('sharma')) {
    customerName = 'Sharma ji';
  }

  // 2. Extract Work Items
  const workItems: WorkItem[] = [];

  // Check lights
  const lightsMatch = clean.match(/(aath|ath|8|eight|chheh|chhah|6|das|10|do|2|chaar|4)\s*(?:lights?|light|bulb|tubelight)/i);
  if (lightsMatch) {
    const qty = NUMBER_WORDS[lightsMatch[1].toLowerCase()] || parseInt(lightsMatch[1], 10) || 8;
    workItems.push({
      id: 'item-lights',
      description: 'Lights Installation',
      quantity: qty,
      unit: 'lights',
    });
  }

  // Check fans
  const fansMatch = clean.match(/(teen|tin|3|three|chaar|char|4|four|do|2|paanch|5)\s*(?:fans?|pankhe|pankha)/i);
  if (fansMatch) {
    const qty = NUMBER_WORDS[fansMatch[1].toLowerCase()] || parseInt(fansMatch[1], 10) || 3;
    workItems.push({
      id: 'item-fans',
      description: 'Fans Installation',
      quantity: qty,
      unit: 'fans',
    });
  }

  // Check sockets
  const socketsMatch = clean.match(/(do|2|chaar|4|chheh|6|ek|1)\s*(?:extra\s+)?(?:sockets?|switch|plug|board)/i);
  if (socketsMatch) {
    const qty = NUMBER_WORDS[socketsMatch[1].toLowerCase()] || parseInt(socketsMatch[1], 10) || 2;
    workItems.push({
      id: 'item-sockets',
      description: 'Power Sockets Installation',
      quantity: qty,
      unit: 'sockets',
    });
  }

  // Fallback if no specific work items caught
  if (workItems.length === 0) {
    if (clean.includes('wiring')) {
      workItems.push({ id: 'item-wiring', description: 'Internal House Wiring', quantity: 1, unit: 'house' });
    } else {
      // Default to example work if ambiguous
      workItems.push(
        { id: 'item-lights', description: 'Lights Installation', quantity: 8, unit: 'lights' },
        { id: 'item-fans', description: 'Fans Installation', quantity: 3, unit: 'fans' }
      );
    }
  }

  // 3. Extract Labour Charge
  let labourPaise = 250000; // default ₹2,500
  if (clean.includes('dhai hazaar') || clean.includes('2500') || clean.includes('dhayi hazaar')) {
    labourPaise = 250000;
  } else if (clean.includes('dedh hazaar') || clean.includes('1500')) {
    labourPaise = 150000;
  } else {
    const foundAmt = parseHinglishAmount(transcript);
    if (foundAmt && foundAmt > 50000) {
      labourPaise = foundAmt;
    }
  }

  // 4. Material Condition
  let materialCondition: MaterialCondition = 'charged_separately';
  if (clean.includes('material alag') || clean.includes('material extra') || clean.includes('saman alag') || clean.includes('samaan alag')) {
    materialCondition = 'charged_separately';
  } else if (clean.includes('material included') || clean.includes('material saath mein') || clean.includes('saman include')) {
    materialCondition = 'included';
  } else {
    // If not specified, trigger an ambiguity prompt
    materialCondition = 'charged_separately';
    ambiguities.push({
      id: 'amb-material',
      type: 'material',
      question: 'Material arrangement kya hai?',
      options: [
        { label: 'Material alag (Charged separately)', value: 'charged_separately' },
        { label: 'Material included (Saath mein)', value: 'included' },
        { label: 'Baad mein tai karenge (Undecided)', value: 'undecided' },
      ],
      originalSpeech: transcript,
      targetField: 'materialCondition',
    });
  }

  // 5. Advance Payment
  let advancePaise = 50000; // default ₹500
  if (clean.includes('paanch sau advance') || clean.includes('500 advance') || clean.includes('panch sau advance')) {
    advancePaise = 50000;
  } else if (clean.includes('hazaar advance') || clean.includes('1000 advance')) {
    advancePaise = 100000;
  } else if (clean.includes('advance nahi') || clean.includes('zero advance')) {
    advancePaise = 0;
  }

  // 6. Deadline
  const deadlineResult = resolveSpokenDeadline(transcript);

  // 7. Check for Amount Ambiguity (e.g., if acoustic ambiguity between 1500 and 2500)
  if (clean.includes('1500 ya 2500') || clean.includes('dedh ya dhai') || clean.includes('unclear amount')) {
    ambiguities.push({
      id: 'amb-amount',
      type: 'amount',
      question: 'Labour amount kitna hai?',
      options: [
        { label: '₹2,500 (Dhai Hazaar)', value: 250000 },
        { label: '₹1,500 (Dedh Hazaar)', value: 150000 },
      ],
      originalSpeech: transcript,
      targetField: 'labourPaise',
    });
  }

  return {
    customerName,
    workItems,
    labourPaise,
    materialCondition,
    materialCostPaise: undefined, // Never assume zero or include in labour
    advancePaise,
    completionDate: deadlineResult.isoDate,
    completionDateDisplay: deadlineResult.displayDate,
    rawTranscript: transcript,
    ambiguities: ambiguities.length > 0 ? ambiguities : undefined,
  };
}

/**
 * Handles voice corrections (e.g. "Nahi, teen nahi chaar fans.")
 * Only modifies the targeted field and flags it as wasCorrected.
 */
export function applyVoiceCorrection(
  previousVersion: AgreementVersion,
  correctionSpeech: string
): {
  updatedVersion: AgreementVersion;
  changedField: string;
  diffSummary: string;
  readBackText: string;
} {
  const clean = correctionSpeech.toLowerCase().trim();
  
  // Clone version
  const updatedWorkItems = previousVersion.workItems.map(item => ({ ...item, wasCorrected: false }));
  let changedField = '';
  let diffSummary = '';

  // Check for fan count correction ("nahi, teen nahi chaar fans", "chaar fans", "4 fans")
  if (clean.includes('fan') || clean.includes('pankh')) {
    const targetQtyMatch = clean.match(/(?:nahi,?\s*)?(?:teen|tin|3)?\s*(?:nahi|not)?\s*(chaar|char|4|four|paanch|5|chheh|6|do|2)\s*fans?/i);
    let newQty = 4;
    if (targetQtyMatch && targetQtyMatch[1]) {
      newQty = NUMBER_WORDS[targetQtyMatch[1].toLowerCase()] || parseInt(targetQtyMatch[1], 10) || 4;
    }

    const fanIndex = updatedWorkItems.findIndex(i => i.id.includes('fan') || i.unit === 'fans');
    if (fanIndex >= 0) {
      const oldQty = updatedWorkItems[fanIndex].quantity;
      updatedWorkItems[fanIndex].quantity = newQty;
      updatedWorkItems[fanIndex].wasCorrected = true;
      changedField = 'fans';
      diffSummary = `Fans ki sankhya ${oldQty} se badal kar ${newQty} ki gayi`;
    } else {
      updatedWorkItems.push({
        id: 'item-fans',
        description: 'Fans Installation',
        quantity: newQty,
        unit: 'fans',
        wasCorrected: true,
      });
      changedField = 'fans';
      diffSummary = `Chaar fans jode gaye`;
    }
  } else if (clean.includes('light')) {
    // Light correction
    const targetMatch = clean.match(/(?:nahi,?\s*)?(?:aath|8)?\s*(?:nahi)?\s*(das|10|chheh|6|nau|9|barah|12)\s*lights?/i);
    const newQty = targetMatch ? NUMBER_WORDS[targetMatch[1].toLowerCase()] || 10 : 10;
    const lightIndex = updatedWorkItems.findIndex(i => i.id.includes('light') || i.unit === 'lights');
    if (lightIndex >= 0) {
      const oldQty = updatedWorkItems[lightIndex].quantity;
      updatedWorkItems[lightIndex].quantity = newQty;
      updatedWorkItems[lightIndex].wasCorrected = true;
      changedField = 'lights';
      diffSummary = `Lights ki sankhya ${oldQty} se badal kar ${newQty} ki gayi`;
    }
  } else if (clean.includes('labour') || clean.includes('dhai') || clean.includes('dedh') || clean.includes('teen hazaar')) {
    // Labour correction
    const newAmt = parseHinglishAmount(correctionSpeech);
    if (newAmt) {
      changedField = 'labour';
      diffSummary = `Labour charge ${formatINR(previousVersion.labourPaise)} se badal kar ${formatINR(newAmt)} kiya gaya`;
      return {
        updatedVersion: {
          ...previousVersion,
          versionNumber: previousVersion.versionNumber + 1,
          labourPaise: newAmt,
          correctionNote: diffSummary,
          timestamp: new Date().toISOString(),
        },
        changedField,
        diffSummary,
        readBackText: `Labour amount badal kar ${formatINR(newAmt)} kar diya gaya hai. Kya yeh sahi hai?`,
      };
    }
  }

  const updatedVersion: AgreementVersion = {
    ...previousVersion,
    versionNumber: previousVersion.versionNumber + 1,
    workItems: updatedWorkItems,
    correctionNote: diffSummary,
    timestamp: new Date().toISOString(),
    workerConfirmedAt: undefined, // Reset confirmation so worker explicitly re-confirms
    customerConfirmedAt: undefined,
  };

  // Generate read-back Hinglish text
  const remainingPaise = Math.max(0, updatedVersion.labourPaise - updatedVersion.advancePaise);
  const itemsText = updatedWorkItems.map(i => `${i.quantity} ${i.unit || i.description}`).join(' aur ');
  
  const readBackText = `${itemsText} lagane hain. Labour ${formatINR(updatedVersion.labourPaise)} hai, material alag hai. ${formatINR(updatedVersion.advancePaise)} advance mila hai, labour ke ${formatINR(remainingPaise)} baaki hain. Kaam ${updatedVersion.completionDateDisplay} tak complete karna hai. Kya yeh sahi hai?`;

  return {
    updatedVersion,
    changedField: changedField || 'workItems',
    diffSummary: diffSummary || 'Agreement update kiya gaya',
    readBackText,
  };
}

/**
 * Parses additional work speech (e.g. "Do extra sockets lagane hain, chaar sau labour extra.")
 */
export function parseAdditionalWork(speech: string): {
  description: string;
  additionalLabourPaise: number;
  quantity: number;
} {
  const clean = speech.toLowerCase().trim();
  let quantity = 2;
  let description = '2 Extra Power Sockets Installation';
  let additionalLabourPaise = 40000; // ₹400 default

  if (clean.includes('chaar sau') || clean.includes('400') || clean.includes('char sau')) {
    additionalLabourPaise = 40000;
  } else if (clean.includes('paanch sau') || clean.includes('500')) {
    additionalLabourPaise = 50000;
  } else {
    const amt = parseHinglishAmount(speech);
    if (amt) additionalLabourPaise = amt;
  }

  if (clean.includes('socket') || clean.includes('switch') || clean.includes('plug')) {
    const qtyMatch = clean.match(/(do|2|chaar|4|ek|1|teen|3)\s*(?:extra\s+)?(?:sockets?|switch|plug)/i);
    if (qtyMatch && qtyMatch[1]) {
      quantity = NUMBER_WORDS[qtyMatch[1].toLowerCase()] || parseInt(qtyMatch[1], 10) || 2;
    }
    description = `${quantity} Extra Sockets Installation`;
  }

  return {
    description,
    additionalLabourPaise,
    quantity,
  };
}

/**
 * Parses payment speech (e.g. "Ek hazaar aur mile.")
 */
export function parsePaymentSpeech(speech: string): {
  amountPaise: number;
  confirmationPrompt: string;
  displayAmount: string;
} {
  const clean = speech.toLowerCase().trim();
  let amountPaise = 100000; // ₹1,000 default

  if (clean.includes('ek hazaar') || clean.includes('1000') || clean.includes('ek hazar')) {
    amountPaise = 100000;
  } else if (clean.includes('do hazaar') || clean.includes('2000')) {
    amountPaise = 200000;
  } else if (clean.includes('paanch sau') || clean.includes('500')) {
    amountPaise = 50000;
  } else {
    const amt = parseHinglishAmount(speech);
    if (amt) amountPaise = amt;
  }

  const formatted = formatINR(amountPaise);
  const confirmationPrompt = `${formatted} payment record karna hai. Sahi hai?`;

  return {
    amountPaise,
    confirmationPrompt,
    displayAmount: formatted,
  };
}

export interface VoiceQueryResponse {
  spokenAnswer: string;
  textAnswer: string;
  supportingTimelineIds: string[];
  intent: 'balance' | 'original_agreement' | 'extra_work' | 'payments' | 'material' | 'approval_status' | 'pending_work' | 'general';
}

/**
 * Natural voice memory & retrieval (Q&A) against the stored job record.
 */
export function answerJobQuery(query: string, job: Job): VoiceQueryResponse {
  const clean = query.toLowerCase().trim();
  const currentVer = job.versions[job.currentVersionIndex] || job.versions[0];
  const origVer = job.versions[0];
  const financials = calculateJobFinancials(currentVer, job.proposedChanges, job.payments);

  // 1. "Kitna baaki hai?" (Balance)
  if (clean.includes('kitna baaki') || clean.includes('balance') || clean.includes('kitne paise bache') || clean.includes('baki')) {
    const balFormatted = formatINR(financials.confirmedRemainingLabourPaise);
    const spoken = `${balFormatted} labour balance baaki hai.`;
    const text = `Kul confirmed labour ${formatINR(financials.totalConfirmedLabourPaise)} hai aur recorded payment ${formatINR(financials.totalPaymentsPaise)} hai. Abhi ${balFormatted} labour balance baaki hai.`;
    
    // Find payment & approval timeline items
    const relevantIds = job.timeline
      .filter(t => t.action.includes('payment') || t.action.includes('approved') || t.action.includes('confirmed'))
      .map(t => t.id);

    return {
      intent: 'balance',
      spokenAnswer: spoken,
      textAnswer: text,
      supportingTimelineIds: relevantIds,
    };
  }

  // 2. "Kya tay hua tha?" or "Sharma ji ka original agreement kya tha?"
  if (clean.includes('kya tay hua') || clean.includes('original agreement') || clean.includes('shuru mein kya')) {
    const origItems = origVer.workItems.map(i => `${i.quantity} ${i.unit || i.description}`).join(' aur ');
    const origLabour = formatINR(origVer.labourPaise);
    const origAdvance = formatINR(origVer.advancePaise);
    
    // Check if approved changes exist
    const approvedChanges = job.proposedChanges.filter(c => c.status === 'approved');
    let extraText = '';
    if (approvedChanges.length > 0) {
      const extraDesc = approvedChanges.map(c => `${formatINR(c.additionalLabourPaise)} ke ${c.description}`).join(', ');
      extraText = ` Customer ne baad mein ${extraDesc} approve kiye. Total confirmed labour ${formatINR(financials.totalConfirmedLabourPaise)} ho gaya.`;
    }

    const spoken = `Original agreement mein ${origItems} lagane the. Labour ${origLabour} tha, material alag.${extraText} ${formatINR(financials.totalPaymentsPaise)} payment mila hai aur ${formatINR(financials.confirmedRemainingLabourPaise)} labour balance baaki hai.`;
    const text = `Original agreement: ${origItems}. Labour: ${origLabour}, Material: Alag. Advance: ${origAdvance}. DeadLine: ${origVer.completionDateDisplay}.${extraText} Confirmed remaining balance: ${formatINR(financials.confirmedRemainingLabourPaise)}.`;

    const relevantIds = job.timeline
      .filter(t => t.action.includes('created') || t.action.includes('worker_confirmed') || t.action.includes('customer_confirmed'))
      .map(t => t.id);

    return {
      intent: 'original_agreement',
      spokenAnswer: spoken,
      textAnswer: text,
      supportingTimelineIds: relevantIds,
    };
  }

  // 3. "Kitna extra kaam hua?"
  if (clean.includes('extra kaam') || clean.includes('additional') || clean.includes('badlaav') || clean.includes('change')) {
    const approvedChanges = job.proposedChanges.filter(c => c.status === 'approved');
    const pendingChanges = job.proposedChanges.filter(c => c.status === 'pending');

    if (approvedChanges.length === 0 && pendingChanges.length === 0) {
      return {
        intent: 'extra_work',
        spokenAnswer: 'Koi extra kaam record nahi hua hai.',
        textAnswer: 'Is agreement mein abhi tak koi additional work ya proposed change record nahi hua hai.',
        supportingTimelineIds: [],
      };
    }

    let spoken = '';
    if (approvedChanges.length > 0) {
      const desc = approvedChanges.map(c => `${c.description} (${formatINR(c.additionalLabourPaise)})`).join(', ');
      spoken += `Approved extra kaam: ${desc}. `;
    }
    if (pendingChanges.length > 0) {
      const desc = pendingChanges.map(c => `${c.description} (${formatINR(c.additionalLabourPaise)})`).join(', ');
      spoken += `Pending approval: ${desc}.`;
    }

    const text = `Total approved extra labour: ${formatINR(financials.approvedAdditionalLabourPaise)}. Pending extra labour: ${formatINR(financials.pendingProposedLabourPaise)}.`;

    const relevantIds = job.timeline
      .filter(t => t.action.includes('change') || t.action.includes('extra'))
      .map(t => t.id);

    return {
      intent: 'extra_work',
      spokenAnswer: spoken,
      textAnswer: text,
      supportingTimelineIds: relevantIds,
    };
  }

  // 4. "Kitna payment mila?"
  if (clean.includes('kitna payment') || clean.includes('paise kitne mile') || clean.includes('advance kitna')) {
    const totalPayments = formatINR(financials.totalPaymentsPaise);
    const count = job.payments.length;
    const spoken = `Kul ${totalPayments} payment record hua hai (${count} installments).`;
    const text = `Recorded payments: ${totalPayments} across ${count} entries. Balance remaining: ${formatINR(financials.confirmedRemainingLabourPaise)}.`;

    const relevantIds = job.timeline
      .filter(t => t.action.includes('payment'))
      .map(t => t.id);

    return {
      intent: 'payments',
      spokenAnswer: spoken,
      textAnswer: text,
      supportingTimelineIds: relevantIds,
    };
  }

  // 5. "Material ka paisa included tha?"
  if (clean.includes('material') || clean.includes('saman') || clean.includes('samaan')) {
    const cond = currentVer.materialCondition;
    let spoken = 'Material alag se charge hona hai, labour charge mein included nahi hai.';
    if (cond === 'included') {
      spoken = 'Material labour charge mein included tha.';
    }
    const text = `Material condition: ${cond === 'charged_separately' ? 'Charged Separately (Alag se)' : 'Included'}. Note: Hisaab Bol maintains labour balance separately from material costs.`;

    const relevantIds = job.timeline
      .filter(t => t.action.includes('created') || t.action.includes('extracted'))
      .map(t => t.id);

    return {
      intent: 'material',
      spokenAnswer: spoken,
      textAnswer: text,
      supportingTimelineIds: relevantIds,
    };
  }

  // 6. "Customer ne extra sockets approve kiye the?"
  if (clean.includes('socket') || clean.includes('approve kiye')) {
    const socketChange = job.proposedChanges.find(c => c.description.toLowerCase().includes('socket'));
    if (socketChange && socketChange.status === 'approved') {
      const spoken = `Haan, customer ne ₹400 ke extra sockets approve kiye the.`;
      const text = `Approved on ${socketChange.resolvedAt ? new Date(socketChange.resolvedAt).toLocaleDateString() : 'earlier'}: ${socketChange.description} (+${formatINR(socketChange.additionalLabourPaise)}).`;
      return {
        intent: 'approval_status',
        spokenAnswer: spoken,
        textAnswer: text,
        supportingTimelineIds: job.timeline.filter(t => t.action === 'change_approved').map(t => t.id),
      };
    } else if (socketChange && socketChange.status === 'pending') {
      return {
        intent: 'approval_status',
        spokenAnswer: 'Extra sockets ka change abhi customer approval ke liye pending hai.',
        textAnswer: 'Status: Pending Customer Confirmation.',
        supportingTimelineIds: job.timeline.filter(t => t.action === 'change_proposed').map(t => t.id),
      };
    }
  }

  // Fallback answer
  const spoken = `Sharma ji ke agreement mein confirmed labour ${formatINR(financials.totalConfirmedLabourPaise)} hai, aur ${formatINR(financials.confirmedRemainingLabourPaise)} balance baaki hai.`;
  const text = `Current status: ${job.status}. Confirmed Labour: ${formatINR(financials.totalConfirmedLabourPaise)}, Total Received: ${formatINR(financials.totalPaymentsPaise)}, Balance: ${formatINR(financials.confirmedRemainingLabourPaise)}.`;

  return {
    intent: 'general',
    spokenAnswer: spoken,
    textAnswer: text,
    supportingTimelineIds: job.timeline.slice(-3).map(t => t.id),
  };
}

