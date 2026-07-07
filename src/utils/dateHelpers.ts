/**
 * Helper functions to determine week and month bounds
 */

export function parseDate(dateStr: string): Date {
  // Ensure we parse dates as local dates, not UTC dates that shift timezone
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

export function isWithinCurrentWeek(dateStr: string, referenceDate: Date = new Date()): boolean {
  const targetDate = parseDate(dateStr);
  
  // Set reference to noon
  const ref = new Date(referenceDate);
  ref.setHours(12, 0, 0, 0);
  
  const currentDay = ref.getDay(); // 0 is Sunday, 1 is Monday...
  // Calculate distance to Monday
  const distanceToMonday = currentDay === 0 ? 6 : currentDay - 1;
  
  const monday = new Date(ref);
  monday.setDate(ref.getDate() - distanceToMonday);
  monday.setHours(0, 0, 0, 0);
  
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  sunday.setHours(23, 59, 59, 999);
  
  return targetDate >= monday && targetDate <= sunday;
}

export function isWithinCurrentMonth(dateStr: string, referenceDate: Date = new Date()): boolean {
  const targetDate = parseDate(dateStr);
  return targetDate.getFullYear() === referenceDate.getFullYear() && 
         targetDate.getMonth() === referenceDate.getMonth();
}

/**
 * Returns the Monday and Sunday of the current week for visual display
 */
export function getCurrentWeekRange(referenceDate: Date = new Date()): { start: string, end: string } {
  const ref = new Date(referenceDate);
  ref.setHours(12, 0, 0, 0);
  
  const currentDay = ref.getDay();
  const distanceToMonday = currentDay === 0 ? 6 : currentDay - 1;
  
  const monday = new Date(ref);
  monday.setDate(ref.getDate() - distanceToMonday);
  
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  
  const formatDate = (d: Date) => {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  
  return {
    start: formatDate(monday),
    end: formatDate(sunday)
  };
}

/**
 * Returns current month name for display
 */
export function getCurrentMonthName(referenceDate: Date = new Date()): string {
  return referenceDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}

/**
 * Returns the Monday of the week for a given date string as "YYYY-MM-DD"
 */
export function getWeekStartString(dateStr: string): string {
  const d = parseDate(dateStr);
  const currentDay = d.getDay();
  // Monday based
  const distanceToMonday = currentDay === 0 ? 6 : currentDay - 1;
  
  const monday = new Date(d);
  monday.setDate(d.getDate() - distanceToMonday);
  
  const year = monday.getFullYear();
  const month = String(monday.getMonth() + 1).padStart(2, '0');
  const day = String(monday.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Formats a week start string "YYYY-MM-DD" to a human readable format e.g. "Jul 6"
 */
export function formatWeekStart(weekStartStr: string): string {
  const [year, month, day] = weekStartStr.split('-').map(Number);
  const d = new Date(year, month - 1, day);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

