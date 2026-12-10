export const pad2 = (n: number) => String(n).padStart(2, '0');

export function toISO(d: Date) {
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

export function fromISO(s: string) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function addDays(d: Date, n: number) {
  const c = new Date(d);
  c.setDate(c.getDate() + n);
  return c;
}

export function todayISO() {
  return toISO(new Date());
}

export const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const WEEKDAYS_LONG = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];
export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function weekdayShort(dateISO: string) {
  return WEEKDAYS[fromISO(dateISO).getDay()];
}

export function dateLabel(dateISO: string) {
  const d = fromISO(dateISO);
  return `${WEEKDAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;
}

export function monthLabel(dateISO: string) {
  const d = fromISO(dateISO);
  return `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function minutesOf(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function timeLabel(minutes: number) {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  return `${pad2(Math.floor(m / 60))}:${pad2(m % 60)}`;
}

const moneyCache = new Map<string, Intl.NumberFormat>();
export function money(n: number, currency = 'EUR') {
  let nf = moneyCache.get(currency);
  if (!nf) {
    nf = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
    moneyCache.set(currency, nf);
  }
  return nf.format(Number.isFinite(n) ? n : 0);
}

export function compactMoney(n: number, currency = 'EUR') {
  const abs = Math.abs(n);
  const sym = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  })
    .formatToParts(0)
    .find((p) => p.type === 'currency')?.value;
  if (abs >= 1000) return `${sym}${(n / 1000).toFixed(abs >= 10000 ? 0 : 1)}k`;
  return `${sym}${Math.round(n)}`;
}

export const sum = (arr: number[]) => arr.reduce((a, b) => a + b, 0);

export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function percent(part: number, whole: number) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

export function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

const AVATAR_TONES = [
  ['#f2e2d0', '#7a4d22'],
  ['#dfe8f7', '#2b4d7e'],
  ['#e5e2f7', '#4a3a8a'],
  ['#ddeee3', '#245c3f'],
  ['#f7e0e4', '#8a2c3d'],
  ['#efe8d2', '#6b5620'],
  ['#e0eef1', '#215a66'],
];

export function avatarTone(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 997;
  return AVATAR_TONES[h % AVATAR_TONES.length];
}

export function relativeDay(dateISO: string) {
  const today = fromISO(todayISO()).getTime();
  const target = fromISO(dateISO).getTime();
  const diff = Math.round((target - today) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  if (diff > 1) return `In ${diff} days`;
  return `${Math.abs(diff)} days ago`;
}
