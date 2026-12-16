import { useState } from 'preact/hooks';
import { Icon } from './Icon.jsx';
import { Tile } from './ui.jsx';
import { DishPicker } from './DishPicker.jsx';
import { SLOTS } from '../data/recipes.js';
import { useStore, findRecipe, addToPlan, removeFromPlan } from '../lib/store.js';
import { go } from '../lib/router.js';
import { formatTime } from '../lib/format.js';

// The four meal slots of one day, with add and remove
export function DayMeals({ date }) {
  const s = useStore();
  const [picking, setPicking] = useState(null);
  const day = s.plan[date] || {};

  return (
    <div class="day-meals">
      {SLOTS.map((slot) => {
        const ids = (day[slot.id] || []).filter((id) => findRecipe(s, id));
        return (
          <section key={slot.id} class="slot">
            <h3 class="slot-title">{slot.label}</h3>
            {ids.map((id) => {
              const r = findRecipe(s, id);
              return (
                <div class="row" key={id}>
                  <button class="row-main" onClick={() => go('/recipe/' + encodeURIComponent(id))}>
                    <Tile recipe={r} />
                    <span class="row-text"><span class="row-title">{r.name}</span><span class="row-sub">{formatTime(r.total)} · serves {r.serves}</span></span>
                  </button>
                  <button class="icon-btn" aria-label={`Remove ${r.name} from ${slot.label}`} onClick={() => removeFromPlan(date, slot.id, id)}><Icon name="x" size={18} /></button>
                </div>
              );
            })}
            <button class="add-row" onClick={() => setPicking(slot)}>
              <Icon name="plus" size={18} /> {ids.length ? 'Add another dish' : `Add ${slot.label.toLowerCase()}`}
            </button>
          </section>
        );
      })}
      {picking && (
        <DishPicker title={`Choose ${picking.label.toLowerCase()}`} slot={picking.id}
          onPick={(r) => { addToPlan(date, picking.id, r.id); setPicking(null); }}
          onClose={() => setPicking(null)} />
      )}
    </div>
  );
}
