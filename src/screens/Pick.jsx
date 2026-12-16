import { useMemo, useRef, useState } from 'preact/hooks';
import { Header, Chip, Tile, TagList } from '../components/ui.jsx';
import { Icon } from '../components/Icon.jsx';
import { AddToPlanSheet } from '../components/AddToPlan.jsx';
import { useStore, allRecipes } from '../lib/store.js';
import { weekDays, todayKey } from '../lib/dates.js';
import { formatTime } from '../lib/format.js';
import { go } from '../lib/router.js';

const MEAL_FILTERS = [
  { id: 'any', label: 'Any meal' }, { id: 'breakfast', label: 'Breakfast' }, { id: 'main', label: 'Ulam' }, { id: 'merienda', label: 'Merienda' }
];
const TAG_FILTERS = [
  { id: 'easy', label: 'Easy' }, { id: 'lazy', label: 'Lazy' }, { id: 'quick', label: 'Under 30 min' }, { id: 'budget', label: 'Budget' }, { id: 'veggie', label: 'Veggie' }
];
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Pick() {
  const s = useStore();
  const [meal, setMeal] = useState('main');
  const [tags, setTags] = useState([]);
  const [skipWeek, setSkipWeek] = useState(true);
  const [favOnly, setFavOnly] = useState(false);
  const [current, setCurrent] = useState(null);
  const [spinning, setSpinning] = useState(null);
  const [adding, setAdding] = useState(false);
  const timer = useRef();

  const plannedThisWeek = useMemo(() => {
    const ids = new Set();
    weekDays(todayKey()).forEach((k) => Object.values(s.plan[k] || {}).flat().forEach((id) => ids.add(id)));
    return ids;
  }, [s.plan]);

  const pool = useMemo(() => allRecipes(s).filter((r) => {
    if (meal !== 'any' && !(r.meal.includes(meal) || (meal === 'merienda' && r.meal.includes('dessert')))) return false;
    if (!tags.every((t) => r.tags.includes(t))) return false;
    if (favOnly && !s.favs.includes(r.id)) return false;
    if (skipWeek && plannedThisWeek.has(r.id)) return false;
    return true;
  }), [meal, tags, favOnly, skipWeek, s.custom, s.favs, plannedThisWeek]);

  const roll = () => {
    if (!pool.length) return;
    const options = pool.length > 1 && current ? pool.filter((r) => r.id !== current.id) : pool;
    const pick = options[Math.floor(Math.random() * options.length)];
    clearInterval(timer.current);
    if (reduceMotion() || pool.length < 3) { setCurrent(pick); return; }
    let n = 0;
    timer.current = setInterval(() => {
      n++;
      if (n >= 9) { clearInterval(timer.current); setSpinning(null); setCurrent(pick); return; }
      setSpinning(pool[Math.floor(Math.random() * pool.length)]);
    }, 70);
  };

  const toggleTag = (t) => setTags(tags.includes(t) ? tags.filter((x) => x !== t) : [...tags, t]);
  const shown = spinning || current;

  return (
    <div>
      <Header title="Ano'ng ulam?" sub="Let Hapag decide" />

      <div class="chips" aria-label="Meal type">
        {MEAL_FILTERS.map((m) => <Chip key={m.id} active={meal === m.id} onClick={() => setMeal(m.id)}>{m.label}</Chip>)}
      </div>
      <div class="chips" aria-label="Filters">
        {TAG_FILTERS.map((t) => <Chip key={t.id} active={tags.includes(t.id)} onClick={() => toggleTag(t.id)}>{t.label}</Chip>)}
        <Chip active={skipWeek} onClick={() => setSkipWeek(!skipWeek)}>Not planned this week</Chip>
        <Chip active={favOnly} onClick={() => setFavOnly(!favOnly)}>Favorites</Chip>
      </div>
      <p class="muted small">{pool.length} {pool.length === 1 ? 'dish matches' : 'dishes match'}</p>

      <div class={`pick-card ${spinning ? 'spinning' : ''}`} aria-live="polite">
        {shown ? (
          <>
            <Tile recipe={shown} size={96} />
            <h2 class="pick-name">{shown.name}</h2>
            <p class="pick-desc">{shown.desc}</p>
            <p class="pick-meta"><Icon name="clock" size={16} /> {formatTime(shown.total)} · serves {shown.serves}</p>
            <TagList tags={shown.tags} />
          </>
        ) : pool.length ? (
          <>
            <Icon name="dice" size={56} />
            <p class="pick-desc">Set your filters, then tap the button.</p>
          </>
        ) : (
          <p class="pick-desc">No dishes match these filters. Try turning a few off.</p>
        )}
      </div>

      <div class="btn-row">
        <button class="btn primary grow" onClick={roll} disabled={!pool.length}>
          <Icon name="refresh" size={18} /> {current ? 'Pick again' : 'Pick a dish'}
        </button>
      </div>
      {current && !spinning && (
        <div class="btn-row">
          <button class="btn grow" onClick={() => go('/recipe/' + encodeURIComponent(current.id))}>View recipe</button>
          <button class="btn grow" onClick={() => setAdding(true)}><Icon name="plus" size={18} /> Add to plan</button>
        </div>
      )}
      {adding && current && <AddToPlanSheet recipe={current} onClose={() => setAdding(false)} />}
    </div>
  );
}
