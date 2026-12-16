const pad = (n) => String(n).padStart(2, '0');

export const toKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
export const todayKey = () => toKey(new Date());
export const addDays = (k, n) => { const d = fromKey(k); d.setDate(d.getDate() + n); return toKey(d); };

// Weeks start on Monday
export const weekStart = (k) => { const d = fromKey(k); const dow = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dow); return toKey(d); };
export const weekDays = (k) => { const s = weekStart(k); return Array.from({ length: 7 }, (_, i) => addDays(s, i)); };

export const monthGrid = (k) => {
  const d = fromKey(k);
  const first = toKey(new Date(d.getFullYear(), d.getMonth(), 1));
  const start = weekStart(first);
  return Array.from({ length: 42 }, (_, i) => addDays(start, i));
};
export const addMonths = (k, n) => { const d = fromKey(k); return toKey(new Date(d.getFullYear(), d.getMonth() + n, 1)); };
export const sameMonth = (a, b) => a.slice(0, 7) === b.slice(0, 7);

const fmt = (k, opts) => fromKey(k).toLocaleDateString('en-US', opts);
export const longDate = (k) => fmt(k, { weekday: 'long', month: 'short', day: 'numeric' });
export const shortDate = (k) => fmt(k, { month: 'short', day: 'numeric' });
export const dayName = (k) => fmt(k, { weekday: 'short' });
export const monthName = (k) => fmt(k, { month: 'long', year: 'numeric' });
export const rangeLabel = (a, b) => `${shortDate(a)} – ${shortDate(b)}`;
