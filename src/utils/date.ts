// Date & Timezone utilities for Hisaab Bol (Asia/Kolkata)

export const TIMEZONE = 'Asia/Kolkata';

/**
 * Returns current Date in Asia/Kolkata
 */
export function getNowInKolkata(): Date {
  return new Date();
}

/**
 * Resolves relative date phrases spoken in Delhi-NCR Hindi/Hinglish to exact dates.
 * Example: "Sunday tak" from Monday 23 Nov 2026 -> Sunday 29 Nov 2026
 */
export function resolveSpokenDeadline(phrase: string, baseDate: Date = getNowInKolkata()): {
  isoDate: string;
  displayDate: string;
  spokenConfirmation: string;
  isAmbiguous?: boolean;
} {
  const clean = phrase.toLowerCase().trim();
  const target = new Date(baseDate.getTime());
  
  const currentDayOfWeek = target.getDay(); // 0 is Sunday, 1 is Monday, ...
  
  if (clean.includes('sunday') || clean.includes('itwar') || clean.includes('ravivar') || clean.includes('itwaar')) {
    // Distance to next Sunday
    const daysUntilSunday = (7 - currentDayOfWeek) % 7 || 7;
    target.setDate(target.getDate() + daysUntilSunday);
  } else if (clean.includes('monday') || clean.includes('somwar') || clean.includes('somvaar')) {
    const days = (1 - currentDayOfWeek + 7) % 7 || 7;
    target.setDate(target.getDate() + days);
  } else if (clean.includes('tuesday') || clean.includes('mangalwar') || clean.includes('mangalvaar')) {
    const days = (2 - currentDayOfWeek + 7) % 7 || 7;
    target.setDate(target.getDate() + days);
  } else if (clean.includes('wednesday') || clean.includes('budhwar') || clean.includes('budhvaar')) {
    const days = (3 - currentDayOfWeek + 7) % 7 || 7;
    target.setDate(target.getDate() + days);
  } else if (clean.includes('thursday') || clean.includes('guruwar') || clean.includes('veervaar')) {
    const days = (4 - currentDayOfWeek + 7) % 7 || 7;
    target.setDate(target.getDate() + days);
  } else if (clean.includes('friday') || clean.includes('shukrawar') || clean.includes('shukravaar')) {
    const days = (5 - currentDayOfWeek + 7) % 7 || 7;
    target.setDate(target.getDate() + days);
  } else if (clean.includes('saturday') || clean.includes('shaniwar') || clean.includes('shanivaar')) {
    const days = (6 - currentDayOfWeek + 7) % 7 || 7;
    target.setDate(target.getDate() + days);
  } else if (clean.includes('kal tak') || clean.includes('kal shaam') || clean.includes('tomorrow')) {
    target.setDate(target.getDate() + 1);
  } else if (clean.includes('parso') || clean.includes('parson')) {
    target.setDate(target.getDate() + 2);
  } else if (clean.includes('aaj') || clean.includes('today')) {
    // same day
  } else {
    // Default to coming Sunday if unspecified or default 5 days
    const daysUntilSunday = (7 - currentDayOfWeek) % 7 || 7;
    target.setDate(target.getDate() + daysUntilSunday);
  }

  const year = target.getFullYear();
  const month = String(target.getMonth() + 1).padStart(2, '0');
  const day = String(target.getDate()).padStart(2, '0');
  const isoDate = `${year}-${month}-${day}`;

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthFullNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const dayName = dayNames[target.getDay()];
  const monthName = monthNames[target.getMonth()];
  const displayDate = `${dayName}, ${target.getDate()} ${monthName} ${year}`;
  const spokenConfirmation = `${dayName}, ${target.getDate()} ${monthFullNames[target.getMonth()]}`;

  return {
    isoDate,
    displayDate,
    spokenConfirmation,
    isAmbiguous: clean.includes('sunday') || clean.includes('itwar') // can trigger verification
  };
}

/**
 * Format timestamp into IST readable format
 * e.g. "23 Nov 2026, 10:45 PM IST"
 */
export function formatISTDateTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleString('en-IN', {
      timeZone: TIMEZONE,
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }) + ' IST';
  } catch {
    return isoString;
  }
}

/**
 * Relative time from now (e.g. "2 hours ago", "Just now", "Yesterday")
 */
export function formatRelativeTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    const now = new Date();
    const diffSec = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffSec < 60) return 'Just now';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    if (diffSec < 172800) return 'Yesterday';
    return date.toLocaleDateString('en-IN', { timeZone: TIMEZONE, day: 'numeric', month: 'short' });
  } catch {
    return isoString;
  }
}

