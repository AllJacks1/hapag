import { recipesA } from './recipes-a.js';
import { recipesB } from './recipes-b.js';
import { recipesC } from './recipes-c.js';
import { recipesD } from './recipes-d.js';

const SOURCE = 'https://panlasangpinoy.com/?s=';

function normalize(r) {
  const total = r.prep + r.cook;
  const tags = r.tags.filter((t) => t !== 'quick');
  if (total <= 30) tags.push('quick');
  return {
    ...r,
    tags,
    total,
    builtIn: true,
    source: SOURCE + encodeURIComponent(r.name.replace(/[^\w\s-]/g, ' ').trim())
  };
}

export const builtInRecipes = [...recipesA, ...recipesB, ...recipesC, ...recipesD].map(normalize);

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
