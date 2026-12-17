import { recipesA } from './recipes-a.js';
import { recipesB } from './recipes-b.js';
import { recipesC } from './recipes-c.js';
import { recipesD } from './recipes-d.js';
import { recipesE } from './recipes-e.js';
import { recipesF } from './recipes-f.js';
import { recipesG } from './recipes-g.js';
import { recipesH } from './recipes-h.js';
import { recipesI } from './recipes-i.js';
import { recipesJ } from './recipes-j.js';
import { recipesK } from './recipes-k.js';
import { recipesL } from './recipes-l.js';

const PINOY_SOURCE = 'https://panlasangpinoy.com/?s=';
const WORLD_SOURCE = 'https://www.google.com/search?q=';
export const HOME_ORIGIN = 'Philippines';

function normalize(r) {
  const total = r.prep + r.cook;
  const tags = r.tags.filter((t) => t !== 'quick');
  if (total <= 30) tags.push('quick');
  const origin = r.origin || HOME_ORIGIN;
  const name = r.name.replace(/[^\w\s-]/g, ' ').trim();
  const pinoy = origin === HOME_ORIGIN;
  return {
    ...r,
    origin,
    tags,
    total,
    builtIn: true,
    source: pinoy ? PINOY_SOURCE + encodeURIComponent(name) : WORLD_SOURCE + encodeURIComponent(name + ' recipe'),
    sourceName: pinoy ? 'Panlasang Pinoy' : null
  };
}

export const builtInRecipes = [
  ...recipesA, ...recipesB, ...recipesC, ...recipesD,
  ...recipesE, ...recipesF, ...recipesG, ...recipesH,
  ...recipesI, ...recipesJ, ...recipesK, ...recipesL
].map(normalize);

export const MEALS = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'main', label: 'Ulam (main dish)' },
  { id: 'merienda', label: 'Merienda (snack)' },
  { id: 'dessert', label: 'Dessert' }
];

export const TAGS = [
  { id: 'easy', label: 'Easy' },
  { id: 'lazy', label: 'Lazy' },
  { id: 'quick', label: 'Under 30 min' },
  { id: 'budget', label: 'Budget' },
  { id: 'onepot', label: 'One pot' },
  { id: 'veggie', label: 'Veggie-forward' }
];

export const SLOTS = [
  { id: 'breakfast', label: 'Breakfast' },
  { id: 'lunch', label: 'Lunch' },
  { id: 'merienda', label: 'Merienda' },
  { id: 'dinner', label: 'Dinner' }
];

export const CATEGORIES = {
  m: 'Meat', s: 'Seafood', p: 'Produce', d: 'Eggs and dairy', k: 'Pantry', o: 'Other'
};

// True for built-in dishes from outside the Philippines
export const isWorld = (r) => !!r.origin && r.origin !== HOME_ORIGIN;
