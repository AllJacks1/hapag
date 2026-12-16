import { useState } from 'preact/hooks';
import { Sheet } from './ui.jsx';
import { SLOTS } from '../data/recipes.js';
import { addToPlan } from '../lib/store.js';
import { todayKey, longDate } from '../lib/dates.js';
import { toast } from './Toast.jsx';

export function defaultSlot(recipe) {
  if (recipe.meal.includes('breakfast') && recipe.meal.length === 1) return 'breakfast';
  if (!recipe.meal.includes('main') && (recipe.meal.includes('merienda') || recipe.meal.includes('dessert'))) return 'merienda';
  return new Date().getHours() < 14 ? 'lunch' : 'dinner';
}

export function AddToPlanSheet({ recipe, date, slot, onClose }) {
  const [d, setD] = useState(date || todayKey());
  const [s, setS] = useState(slot || defaultSlot(recipe));
  const save = () => {
    if (!d) return;
    addToPlan(d, s, recipe.id);
    toast(`Added to ${SLOTS.find((x) => x.id === s).label.toLowerCase()}, ${longDate(d)}`);
    onClose(true);
  };
  return (
    <Sheet title={`Add ${recipe.name} to plan`} onClose={() => onClose(false)}>
      <label class="field">
        <span>Date</span>
        <input type="date" value={d} onInput={(e) => setD(e.currentTarget.value)} required />
      </label>
      <fieldset class="field">
        <legend>Meal</legend>
        <div class="seg">
          {SLOTS.map((x) => (
            <button key={x.id} type="button" class={s === x.id ? 'on' : ''} aria-pressed={s === x.id} onClick={() => setS(x.id)}>{x.label}</button>
          ))}
        </div>
      </fieldset>
      <button class="btn primary block" onClick={save}>Add to plan</button>
    </Sheet>
  );
}
