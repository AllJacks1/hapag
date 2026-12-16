import { get, set } from 'idb-keyval';
import { useEffect, useState } from 'preact/hooks';
import { builtInRecipes } from '../data/recipes.js';

// All user data lives on this device in IndexedDB.
// plan:   { 'YYYY-MM-DD': { breakfast: [recipeId], lunch: [], merienda: [], dinner: [] } }
// favs:   [recipeId]
// custom: [recipe]  (same shape as built-in recipes, builtIn: false)
// shop:   { checked: { [itemKey]: true }, extras: [{ id, text }] }
const KEYS = ['plan', 'favs', 'custom', 'shop'];
const DEFAULTS = { plan: {}, favs: [], custom: [], shop: { checked: {}, extras: [] } };

let state = { ...DEFAULTS, ready: false };
const listeners = new Set();

function emit() { listeners.forEach((fn) => fn(state)); }

export async function loadStore() {
  const values = await Promise.all(KEYS.map((k) => get(k).catch(() => undefined)));
  KEYS.forEach((k, i) => { if (values[i] !== undefined) state[k] = values[i]; });
  state = { ...state, ready: true };
  emit();
}

export function update(key, fn) {
  const next = fn(state[key]);
  state = { ...state, [key]: next };
  emit();
  set(key, next).catch((e) => console.error('Could not save', key, e));
}

export function useStore() {
  const [s, setS] = useState(state);
  useEffect(() => { listeners.add(setS); setS(state); return () => listeners.delete(setS); }, []);
  return s;
}

export function allRecipes(s) { return [...s.custom, ...builtInRecipes]; }

export function findRecipe(s, id) { return s.custom.find((r) => r.id === id) || builtInRecipes.find((r) => r.id === id); }

// Plan helpers
export function addToPlan(date, slot, id) {
  update('plan', (plan) => {
    const day = { ...(plan[date] || {}) };
    const list = day[slot] || [];
    if (!list.includes(id)) day[slot] = [...list, id];
    return { ...plan, [date]: day };
  });
}

export function removeFromPlan(date, slot, id) {
  update('plan', (plan) => {
    const day = { ...(plan[date] || {}) };
    day[slot] = (day[slot] || []).filter((x) => x !== id);
    return { ...plan, [date]: day };
  });
}

export function copyDays(fromDates, toDates) {
  update('plan', (plan) => {
    const next = { ...plan };
    fromDates.forEach((d, i) => { next[toDates[i]] = JSON.parse(JSON.stringify(plan[d] || {})); });
    return next;
  });
}

export function toggleFav(id) {
  update('favs', (f) => (f.includes(id) ? f.filter((x) => x !== id) : [id, ...f]));
}

export function saveCustom(recipe) {
  update('custom', (list) => {
    const i = list.findIndex((r) => r.id === recipe.id);
    if (i === -1) return [recipe, ...list];
    const copy = [...list]; copy[i] = recipe; return copy;
  });
}

export function deleteCustom(id) {
  update('custom', (list) => list.filter((r) => r.id !== id));
  update('favs', (f) => f.filter((x) => x !== id));
  update('plan', (plan) => {
    const next = {};
    for (const [d, day] of Object.entries(plan)) {
      next[d] = Object.fromEntries(Object.entries(day).map(([s, ids]) => [s, ids.filter((x) => x !== id)]));
    }
    return next;
  });
}

// Backup
export function exportData() {
  const data = Object.fromEntries(KEYS.map((k) => [k, state[k]]));
  return JSON.stringify({ app: 'hapag', version: 1, exportedAt: new Date().toISOString(), data }, null, 2);
}

export function importData(text) {
  const parsed = JSON.parse(text);
  if (parsed?.app !== 'hapag' || typeof parsed.data !== 'object') throw new Error('This is not a Hapag backup file.');
  const d = parsed.data;
  if (d.plan && typeof d.plan === 'object') update('plan', () => d.plan);
  if (Array.isArray(d.favs)) update('favs', () => d.favs);
  if (Array.isArray(d.custom)) update('custom', () => d.custom);
  if (d.shop && typeof d.shop === 'object') update('shop', () => ({ checked: {}, extras: [], ...d.shop }));
}
