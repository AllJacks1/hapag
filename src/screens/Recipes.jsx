import { useMemo, useState } from 'preact/hooks';
import { Header, Chip, RecipeRow, Empty } from '../components/ui.jsx';
import { Icon } from '../components/Icon.jsx';
import { useStore, allRecipes, toggleFav } from '../lib/store.js';
import { go } from '../lib/router.js';
import { MEALS, TAGS, isWorld } from '../data/recipes.js';

// Filters persist while the app is open
let saved = { q: '', meal: null, tags: [], favOnly: false, mine: false, world: false };

export function Recipes() {
  const s = useStore();
  const [f, setF] = useState(saved);
  const set = (patch) => { saved = { ...f, ...patch }; setF(saved); };

  const list = useMemo(() => {
    const term = f.q.trim().toLowerCase();
    return allRecipes(s).filter((r) => {
      if (term && !(r.name.toLowerCase().includes(term) || r.desc.toLowerCase().includes(term) || (r.origin || '').toLowerCase().includes(term) || r.ingredients.some((i) => String(i[2]).toLowerCase().includes(term)))) return false;
      if (f.meal && !r.meal.includes(f.meal)) return false;
      if (!f.tags.every((t) => r.tags.includes(t))) return false;
      if (f.favOnly && !s.favs.includes(r.id)) return false;
      if (f.mine && r.builtIn) return false;
      if (f.world && !isWorld(r)) return false;
      return true;
    }).sort((a, b) => a.name.localeCompare(b.name));
  }, [f, s.custom, s.favs]);

  const toggleTag = (t) => set({ tags: f.tags.includes(t) ? f.tags.filter((x) => x !== t) : [...f.tags, t] });
  const filtered = f.q || f.meal || f.tags.length || f.favOnly || f.mine || f.world;

  return (
    <div>
      <Header title="Recipes" sub={`${allRecipes(s).length} dishes`}
        actions={<button class="btn primary sm" onClick={() => go('/new')}><Icon name="plus" size={18} /> Add yours</button>} />

      <div class="search-wrap">
        <Icon name="search" size={18} />
        <input class="search" type="search" placeholder="Search dishes, ingredients or countries" value={f.q} onInput={(e) => set({ q: e.currentTarget.value })} aria-label="Search recipes" />
      </div>
      <div class="chips">
        {MEALS.map((m) => <Chip key={m.id} active={f.meal === m.id} onClick={() => set({ meal: f.meal === m.id ? null : m.id })}>{m.label.split(' (')[0]}</Chip>)}
      </div>
      <div class="chips">
        {TAGS.map((t) => <Chip key={t.id} active={f.tags.includes(t.id)} onClick={() => toggleTag(t.id)}>{t.label}</Chip>)}
        <Chip active={f.world} onClick={() => set({ world: !f.world })}>World dishes</Chip>
        <Chip active={f.favOnly} onClick={() => set({ favOnly: !f.favOnly })}>Favorites</Chip>
        <Chip active={f.mine} onClick={() => set({ mine: !f.mine })}>Your recipes</Chip>
      </div>
      {filtered && <button class="link" onClick={() => set({ q: '', meal: null, tags: [], favOnly: false, mine: false, world: false })}>Clear filters</button>}

      <div class="list">
        {list.map((r) => (
          <RecipeRow key={r.id} recipe={r} onClick={() => go('/recipe/' + encodeURIComponent(r.id))}
            right={
              <button class={`icon-btn fav ${s.favs.includes(r.id) ? 'on' : ''}`} onClick={() => toggleFav(r.id)}
                aria-label={s.favs.includes(r.id) ? `Remove ${r.name} from favorites` : `Add ${r.name} to favorites`} aria-pressed={s.favs.includes(r.id)}>
                <Icon name="heart" size={20} filled={s.favs.includes(r.id)} />
              </button>
            } />
        ))}
      </div>
      {!list.length && (
        <Empty title={f.mine ? 'Add your first family recipe' : 'No dishes match'}>
          {f.mine ? <button class="btn primary" onClick={() => go('/new')}>Add a recipe</button> : <p class="muted">Try a different search or fewer filters.</p>}
        </Empty>
      )}
    </div>
  );
}
