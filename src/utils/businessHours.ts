export interface LiveHoursStatus {
  isOpen: boolean;
  label: string;
  detail: string;
  currentDayIndex: number;
  currentTimeLabel: string;
}

/**
 * Evaluates live opening status in Africa/Lagos (WAT, UTC+1)
 * Schedule: Daily 00:00–06:00 and 08:00–24:00 (closed 06:00–08:00).
 */
export function getPortHarcourtHoursStatus(now = new Date()): LiveHoursStatus {
  const formatter = new Intl.DateTimeFormat('en-NG', {
    timeZone: 'Africa/Lagos',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  const hour24Formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos',
    hour: '2-digit',
    hour12: false,
  });

  const weekdayFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Lagos',
    weekday: 'long',
  });

  const currentHour = Number(hour24Formatter.format(now)) % 24;
  const weekdayName = weekdayFormatter.format(now);
  const weekdayMap: Record<string, number> = {
    Sunday: 0,
    Monday: 1,
    Tuesday: 2,
    Wednesday: 3,
    Thursday: 4,
    Friday: 5,
    Saturday: 6,
  };
  const currentDayIndex = weekdayMap[weekdayName] ?? now.getDay();

  // Closed window is 06:00 <= hour < 08:00 WAT
  const isOpen = currentHour < 6 || currentHour >= 8;

  const currentTimeLabel = formatter.format(now);

  if (isOpen) {
    const detail = currentHour < 6 ? 'Open until 6 am · Reopens 8 am' : 'Open until 12 am · 7 days';
    return {
      isOpen: true,
      label: 'Open now',
      detail,
      currentDayIndex,
      currentTimeLabel,
    };
  }

  return {
    isOpen: false,
    label: 'Brief morning break',
    detail: 'Reopens at 8 am WAT today',
    currentDayIndex,
    currentTimeLabel,
  };
}
