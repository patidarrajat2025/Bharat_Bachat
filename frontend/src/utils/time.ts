export const APP_TIME_ZONE = 'Asia/Kolkata';

function asISTSafeDate(value: string | number | Date): Date {
  if (value instanceof Date) return value;
  // Date-only business values must remain the same calendar day in India.
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return new Date(`${value}T00:00:00+05:30`);
  }
  return new Date(value);
}

export function formatISTDateTime(value: string | number | Date, locale = 'en-IN'): string {
  const date = asISTSafeDate(value);
  if (Number.isNaN(date.getTime())) return String(value ?? '—');
  return new Intl.DateTimeFormat(locale, {
    timeZone: APP_TIME_ZONE,
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: true,
  }).format(date);
}

export function formatISTDate(value: string | number | Date, locale = 'en-IN'): string {
  const date = asISTSafeDate(value);
  if (Number.isNaN(date.getTime())) return String(value ?? '—');
  return new Intl.DateTimeFormat(locale, {
    timeZone: APP_TIME_ZONE, day: '2-digit', month: 'short', year: 'numeric',
  }).format(date).replace(/,/g, '');
}

export function formatISTMonthYear(value: string | number | Date, locale = 'en-IN'): string {
  const date = asISTSafeDate(value);
  if (Number.isNaN(date.getTime())) return String(value ?? '—');
  return new Intl.DateTimeFormat(locale, {
    timeZone: APP_TIME_ZONE, month: 'long', year: 'numeric',
  }).format(date);
}
