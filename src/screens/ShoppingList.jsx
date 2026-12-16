import { useMemo, useState } from 'preact/hooks';
import { Header, Empty } from '../components/ui.jsx';
import { Icon } from '../components/Icon.jsx';
import { useStore, findRecipe, update } from '../lib/store.js';
import { replace } from '../lib/router.js';
import { CATEGORIES } from '../data/recipes.js';
import { todayKey, weekStart, addDays, rangeLabel, fromKey } from '../lib/dates.js';
import { formatQty } from '../lib/format.js';

const isKey = (k) => /^\d{4}-\d{2}-\d{2}$/.test(k || '');
const CAT_ORDER = ['p', 'm', 's', 'd', 'k', 'o'];

export function ShoppingList({ query }) {
  const s = useStore();
  const thisWeek = weekStart(todayKey());
  const from = isKey(query.from) ? query.from : thisWeek;
  let to = isKey(query.to) ? query.to : addDays(from, 6);
  if (to < from) to = from;
  if (to > addDays(from, 92)) to = addDays(from, 92); // keep the range sensible
  const rangeId = `${from}_${to}`;
  const [extra, setExtra] = useState('');

  const presets = [
    { label: 'This week', from: thisWeek, to: addDays(thisWeek, 6) },
    { label: 'Next week', from: addDays(thisWeek, 7), to: addDays(thisWeek, 13) },
    { label: 'Next 3 days', from: todayKey(), to: addDays(todayKey(), 2) }
  ];

  const { groups, dishCount } = useMemo(() => {
    const items = new Map();
    let dishCount = 0;
    for (let k = from; k <= to; k = addDays(k, 1)) {
      Object.values(s.plan[k] || {}).flat().forEach((id) => {
        const r = findRecipe(s, id);
        if (!r) return;
        dishCount++;
        r.ingredients.forEach(([q, u, n, c]) => {
          // Merge "garlic, minced" and "garlic, crushed"; tap water is not shopping
          const name = String(n).split(',')[0].trim();
          if (/^(water|hot water|cold water)$/i.test(name)) return;
          const key = `${name.toLowerCase()}|${u}`;
          const it = items.get(key) || { key, name, unit: u, qty: 0, hasQty: false, cat: c || 'o', dishes: new Set() };
          if (typeof q === 'number') { it.qty += q; it.hasQty = true; }
          it.dishes.add(r.name);
          items.set(key, it);
        });
      });
    }
    const groups = CAT_ORDER.map((c) => ({ cat: c, items: [...items.values()].filter((i) => i.cat === c).sort((a, b) => a.name.localeCompare(b.name)) }))
      .filter((g) => g.items.length);
    return { groups, dishCount };
  }, [s.plan, s.custom, from, to]);

  const checked = s.shop.checked?.[rangeId] || {};
  const toggle = (key) => update('shop', (sh) => {
    const cur = { ...(sh.checked?.[rangeId] || {}) };
    if (cur[key]) delete cur[key]; else cur[key] = true;
    return { ...sh, checked: { ...sh.checked, [rangeId]: cur } };
  });
  const clearChecks = () => update('shop', (sh) => ({ ...sh, checked: { ...sh.checked, [rangeId]: {} } }));

  const addExtra = (e) => {
    e.preventDefault();
    const text = extra.trim();
    if (!text) return;
    update('shop', (sh) => ({ ...sh, extras: [...(sh.extras || []), { id: Date.now().toString(36), text }] }));
    setExtra('');
  };
  const removeExtra = (id) => update('shop', (sh) => ({ ...sh, extras: sh.extras.filter((x) => x.id !== id) }));

  const total = groups.reduce((n, g) => n + g.items.length, 0);
  const done = groups.reduce((n, g) => n + g.items.filter((i) => checked[i.key]).length, 0);

  const Item = ({ k, label, sub, onRemove }) => (
    <li class={`check ${checked[k] ? 'done' : ''}`}>
      <label>
        <input type="checkbox" checked={!!checked[k]} onChange={() => toggle(k)} />
        <span class="check-text"><span>{label}</span>{sub && <span class="check-sub">{sub}</span>}</span>
      </label>
      {onRemove && <button class="icon-btn sm" onClick={onRemove} aria-label={`Remove ${label}`}><Icon name="x" size={16} /></button>}
    </li>
  );

  return (
    <div>
      <Header title="Shopping list" sub={rangeLabel(from, to)} />

      <div class="chips">
        {presets.map((p) => (
          <button key={p.label} class={`chip ${p.from === from && p.to === to ? 'on' : ''}`} onClick={() => replace('/list', { from: p.from, to: p.to })}>{p.label}</button>
        ))}
      </div>
      <div class="grid2">
        <label class="field"><span>From</span><input type="date" value={from} onChange={(e) => isKey(e.currentTarget.value) && replace('/list', { from: e.currentTarget.value, to: e.currentTarget.value > to ? e.currentTarget.value : to })} /></label>
        <label class="field"><span>To</span><input type="date" value={to} min={from} onChange={(e) => isKey(e.currentTarget.value) && replace('/list', { from, to: e.currentTarget.value })} /></label>
      </div>

      {total > 0 && (
        <div class="list-summary">
          <span>{done} of {total} items · from {dishCount} planned {dishCount === 1 ? 'dish' : 'dishes'}</span>
          {done > 0 && <button class="link" onClick={clearChecks}>Uncheck all</button>}
        </div>
      )}

      {groups.map((g) => (
        <section key={g.cat} class="shop-group">
          <h2 class="slot-title">{CATEGORIES[g.cat]}</h2>
          <ul>
            {g.items.map((i) => (
              <Item key={i.key} k={i.key}
                label={[i.hasQty ? formatQty(i.qty) : '', i.hasQty ? i.unit : '', i.name].filter(Boolean).join(' ')}
                sub={[...i.dishes].join(', ')} />
            ))}
          </ul>
        </section>
      ))}

      {!total && (
        <Empty title="No meals planned in these dates">
          <p class="muted">Plan some meals and their ingredients show up here, added up and grouped by aisle.</p>
          <a class="btn primary" href={`#/plan?view=week&d=${from}`}>Open planner</a>
        </Empty>
      )}

      <section class="shop-group">
        <h2 class="slot-title">Also buy</h2>
        <ul>
          {(s.shop.extras || []).map((x) => <Item key={x.id} k={'x:' + x.id} label={x.text} onRemove={() => removeExtra(x.id)} />)}
        </ul>
        <form class="add-extra" onSubmit={addExtra}>
          <input value={extra} onInput={(e) => setExtra(e.currentTarget.value)} placeholder="Rice, dish soap, softdrinks" aria-label="Add an item" />
          <button class="btn" type="submit"><Icon name="plus" size={18} /> Add</button>
        </form>
      </section>
    </div>
  );
}
