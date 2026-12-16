const FRACTIONS = [[0.25, '¼'], [0.33, '⅓'], [0.5, '½'], [0.66, '⅔'], [0.67, '⅔'], [0.75, '¾']];

export function formatQty(q) {
  if (q == null || q === '') return '';
  if (typeof q !== 'number') return String(q);
  const whole = Math.floor(q);
  const frac = Math.round((q - whole) * 100) / 100;
  const sym = FRACTIONS.find(([v]) => Math.abs(v - frac) < 0.02);
  if (frac === 0) return String(whole);
  if (sym) return whole ? `${whole} ${sym[1]}` : sym[1];
  return String(Math.round(q * 100) / 100);
}

export function formatTime(min) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60), m = min % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}

export function initials(name) {
  const words = name.replace(/[^\p{L}\s'-]/gu, '').split(/[\s-]+/).filter((w) => w.length > 2 || /^[A-Z]/.test(w));
  return ((words[0]?.[0] || name[0] || '?') + (words[1]?.[0] || '')).toUpperCase();
}

const TONES = ['clay', 'leaf', 'sun', 'plum', 'sea'];
export function tone(id) {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return TONES[h % TONES.length];
}

// Parse a free-text ingredient line like "1 1/2 cups rice" into [qty, unit, name, category]
const UNITS = ['kg', 'g', 'cup', 'cups', 'tbsp', 'tsp', 'ml', 'l', 'pc', 'pcs', 'can', 'cans', 'pack', 'packs', 'head', 'heads', 'clove', 'cloves', 'bunch', 'bunches', 'thumb', 'stalk', 'stalks', 'lb', 'oz', 'slices'];
export function parseIngredient(line) {
  let rest = line.trim();
  let qty = null;
  const m = rest.match(/^(\d+(?:\.\d+)?)(?:\s+(\d+)\/(\d+))?|^(\d+)\/(\d+)/);
  if (m) {
    if (m[4]) qty = Number(m[4]) / Number(m[5]);
    else qty = Number(m[1]) + (m[2] ? Number(m[2]) / Number(m[3]) : 0);
    rest = rest.slice(m[0].length).trim();
  }
  let unit = '';
  const u = rest.split(/\s+/)[0]?.toLowerCase().replace(/\.$/, '');
  if (qty != null && UNITS.includes(u)) { unit = u; rest = rest.slice(rest.indexOf(' ') + 1 || rest.length).trim(); }
  return [qty, unit, rest || line.trim(), 'o'];
}

export function ingredientText([q, u, n]) {
  return [formatQty(q), u, n].filter(Boolean).join(' ');
}
