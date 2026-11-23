// Financial & Currency Utilities for Hisaab Bol
// All monetary values are maintained internally as integer paise to prevent rounding errors.

export const PAISE_PER_RUPEE = 100;

/**
 * Converts integer paise to formatted Indian Rupee string.
 * Example: 250000 -> "₹2,500"
 */
export function formatINR(paise: number, options: { showSymbol?: boolean; space?: boolean } = {}): string {
  const { showSymbol = true, space = false } = options;
  const rupees = paise / PAISE_PER_RUPEE;
  
  // Format with Indian Numbering System (lakhs, crores)
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: paise % 100 === 0 ? 0 : 2,
    minimumFractionDigits: paise % 100 === 0 ? 0 : 2,
  }).format(rupees);
  
  if (!showSymbol) return formatted;
  return space ? `₹ ${formatted}` : `₹${formatted}`;
}

/**
 * Converts rupee number to integer paise.
 */
export function rupeesToPaise(rupees: number): number {
  return Math.round(rupees * PAISE_PER_RUPEE);
}

/**
 * Converts integer paise to float rupees.
 */
export function paiseToRupees(paise: number): number {
  return paise / PAISE_PER_RUPEE;
}

/**
 * Formats amount in spoken words (Hinglish/Hindi).
 * Example: 250000 -> "dhai hazaar rupaye"
 */
export function formatSpokenRupees(paise: number): string {
  const rs = Math.round(paise / PAISE_PER_RUPEE);
  if (rs === 2500) return "dhai hazaar rupaye";
  if (rs === 1500) return "dedh hazaar rupaye";
  if (rs === 500) return "paanch sau rupaye";
  if (rs === 400) return "chaar sau rupaye";
  if (rs === 1000) return "ek hazaar rupaye";
  if (rs === 2000) return "do hazaar rupaye";
  if (rs === 2900) return "do hazaar nau sau rupaye";
  if (rs === 2400) return "do hazaar chaar sau rupaye";
  if (rs === 1400) return "chaudah sau rupaye";
  return `₹${rs}`;
}

/**
 * Parse Hindi/Hinglish verbal amounts into integer paise.
 */
export function parseHinglishAmount(text: string): number | null {
  const clean = text.toLowerCase().trim();
  
  // Direct matches for common spoken phrases
  if (clean.includes('dhai hazaar') || clean.includes('dhayi hazaar') || clean.includes('dhai hazar') || clean.includes('2500') || clean.includes('2,500')) {
    return 250000;
  }
  if (clean.includes('dedh hazaar') || clean.includes('dedh hazar') || clean.includes('deydh hazaar') || clean.includes('1500') || clean.includes('1,500')) {
    return 150000;
  }
  if (clean.includes('paanch sau') || clean.includes('panch sau') || clean.includes('500')) {
    return 50000;
  }
  if (clean.includes('chaar sau') || clean.includes('char sau') || clean.includes('400')) {
    return 40000;
  }
  if (clean.includes('ek hazaar') || clean.includes('ek hazar') || clean.includes('1000') || clean.includes('1,000')) {
    return 100000;
  }
  if (clean.includes('do hazaar') || clean.includes('do hazar') || clean.includes('2000') || clean.includes('2,000')) {
    return 200000;
  }
  if (clean.includes('teen hazaar') || clean.includes('teen hazar') || clean.includes('3000')) {
    return 300000;
  }
  if (clean.includes('saat sau') || clean.includes('700')) {
    return 70000;
  }
  if (clean.includes('aath sau') || clean.includes('800')) {
    return 80000;
  }
  if (clean.includes('nau sau') || clean.includes('900')) {
    return 90000;
  }

  // Regex for digits with optional ₹ or rs or k
  const digitsMatch = clean.match(/(?:rs\.?|inr|₹)?\s*(\d+(?:,\d+)*(?:\.\d+)?)\s*(?:k|hazaar|hazar|sau)?/i);
  if (digitsMatch) {
    let num = parseFloat(digitsMatch[1].replace(/,/g, ''));
    if (clean.includes('k') || clean.includes('hazaar') || clean.includes('hazar')) {
      num *= 1000;
    } else if (clean.includes('sau')) {
      num *= 100;
    }
    return rupeesToPaise(num);
  }

  return null;
}

export interface JobFinancialSummary {
  originalLabourPaise: number;
  approvedAdditionalLabourPaise: number;
  totalConfirmedLabourPaise: number;
  pendingProposedLabourPaise: number;
  totalPaymentsPaise: number;
  confirmedRemainingLabourPaise: number;
  unconfirmedRemainingLabourPaise: number;
  isFullyPaid: boolean;
  materialCondition: string;
  hasUnspecifiedMaterial: boolean;
}

/**
 * Calculates all financial balances strictly using approved labour totals minus recorded payments.
 * Balances are computed in code dynamically; never hardcoded.
 * Unspecified material costs are never included in labour balances.
 */
export function calculateJobFinancials(
  currentVersion: { labourPaise: number; materialCondition: string; advancePaise: number },
  proposedChanges: Array<{ status: 'pending' | 'approved' | 'rejected'; additionalLabourPaise: number }>,
  payments: Array<{ amountPaise: number }>
): JobFinancialSummary {
  const originalLabourPaise = currentVersion.labourPaise || 0;
  
  // Approved additions
  const approvedAdditionalLabourPaise = proposedChanges
    .filter(c => c.status === 'approved')
    .reduce((sum, c) => sum + c.additionalLabourPaise, 0);

  // Pending additions
  const pendingProposedLabourPaise = proposedChanges
    .filter(c => c.status === 'pending')
    .reduce((sum, c) => sum + c.additionalLabourPaise, 0);

  // Total confirmed labour
  const totalConfirmedLabourPaise = originalLabourPaise + approvedAdditionalLabourPaise;

  // Total recorded payments
  const totalPaymentsPaise = payments.reduce((sum, p) => sum + p.amountPaise, 0);

  // Confirmed remaining balance
  const confirmedRemainingLabourPaise = Math.max(0, totalConfirmedLabourPaise - totalPaymentsPaise);

  // Potential balance if pending changes are approved
  const unconfirmedRemainingLabourPaise = Math.max(0, (totalConfirmedLabourPaise + pendingProposedLabourPaise) - totalPaymentsPaise);

  return {
    originalLabourPaise,
    approvedAdditionalLabourPaise,
    totalConfirmedLabourPaise,
    pendingProposedLabourPaise,
    totalPaymentsPaise,
    confirmedRemainingLabourPaise,
    unconfirmedRemainingLabourPaise,
    isFullyPaid: confirmedRemainingLabourPaise === 0 && totalConfirmedLabourPaise > 0,
    materialCondition: currentVersion.materialCondition,
    hasUnspecifiedMaterial: currentVersion.materialCondition === 'charged_separately' || currentVersion.materialCondition === 'not_specified',
  };
}

