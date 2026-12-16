import { useMemo, useState } from 'preact/hooks';
import { Sheet, Tile, Chip } from './ui.jsx';
import { useStore, allRecipes } from '../lib/store.js';
import { formatTime } from '../lib/format.js';

// Choose a dish for a given plan slot
export function DishPicker({ title, slot, onPick, onClose }) {
  const s = useStore();
  const [q, setQ] = useState('');
  const [favOnly, setFavOnly] = useState(false);
  const preferred = slot === 'breakfast' ? 'breakfast' : slot === 'merienda' ? 'merienda' : 'main';
  const [suggested, setSuggested] = useState(true);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return allRecipes(s).filter((r) => {
      if (favOnly && !s.favs.includes(r.id)) return false;
      if (term) return r.name.toLowerCase().includes(term) || r.desc.toLowerCase().includes(term);
      if (suggested) return r.meal.includes(preferred) || (preferred === 'merienda' && r.meal.includes('dessert'));
      return true;
    });
  }, [q, favOnly, suggested, s.custom, s.favs]);

  return (
    <Sheet title={title} onClose={onClose}>
      <input class="search" type="search" placeholder="Search dishes" value={q} onInput={(e) => setQ(e.currentTarget.value)} autoFocus />
      <div class="chips">
        <Chip active={suggested} onClick={() => setSuggested(!suggested)}>Suits this meal</Chip>
        <Chip active={favOnly} onClick={() => setFavOnly(!favOnly)}>Favorites</Chip>
      </div>
      <ul class="pick-list">
        {list.map((r) => (
          <li key={r.id}>
            <button class="row-main" onClick={() => onPick(r)}>
              <Tile recipe={r} size={38} />
              <span class="row-text"><span class="row-title">{r.name}</span><span class="row-sub">{formatTime(r.total)}</span></span>
            </button>
          </li>
        ))}
        {!list.length && <li class="muted pad">No dishes match.</li>}
      </ul>
    </Sheet>
  );
}
