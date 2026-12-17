import { useState } from 'preact/hooks';
import { Header, Tile, TagList, Empty } from '../components/ui.jsx';
import { Icon } from '../components/Icon.jsx';
import { AddToPlanSheet } from '../components/AddToPlan.jsx';
import { toast } from '../components/Toast.jsx';
import { useStore, findRecipe, toggleFav, deleteCustom } from '../lib/store.js';
import { go } from '../lib/router.js';
import { formatTime, formatQty } from '../lib/format.js';
import { MEALS, isWorld } from '../data/recipes.js';

export function RecipeDetail({ id }) {
  const s = useStore();
  const r = findRecipe(s, id);
  const [serves, setServes] = useState(r?.serves || 1);
  const [adding, setAdding] = useState(false);

  if (!r) return <div><Header title="Recipe" back /><Empty title="This recipe isn't here">It may have been deleted. <a href="#/recipes">Browse recipes</a></Empty></div>;

  const factor = serves / r.serves;
  const fav = s.favs.includes(r.id);
  const mealLabels = r.meal.map((m) => MEALS.find((x) => x.id === m)?.label.split(' (')[0]).filter(Boolean).join(', ');

  const remove = () => {
    if (!confirm(`Delete "${r.name}"? It will also be removed from your plans. This can't be undone.`)) return;
    deleteCustom(r.id);
    toast('Recipe deleted');
    go('/recipes');
  };

  return (
    <article>
      <Header title="" back actions={
        <div class="head-actions">
          {!r.builtIn && <button class="icon-btn" onClick={() => go(`/recipe/${encodeURIComponent(r.id)}/edit`)} aria-label="Edit recipe"><Icon name="edit" /></button>}
          {!r.builtIn && <button class="icon-btn" onClick={remove} aria-label="Delete recipe"><Icon name="trash" /></button>}
          <button class={`icon-btn fav ${fav ? 'on' : ''}`} onClick={() => toggleFav(r.id)} aria-pressed={fav} aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}>
            <Icon name="heart" filled={fav} />
          </button>
        </div>
      } />

      <div class="hero">
        {r.photo ? <img class="hero-photo" src={r.photo} alt={r.name} /> : <Tile recipe={r} size={88} />}
        <div>
          <h1 class="hero-title">{r.name}</h1>
          <p class="muted">{r.desc}</p>
          {isWorld(r) && <p class="origin">{r.origin}</p>}
        </div>
      </div>

      <div class="facts">
        <div><span>Prep</span><strong>{formatTime(r.prep)}</strong></div>
        <div><span>Cook</span><strong>{formatTime(r.cook)}</strong></div>
        <div><span>Meal</span><strong>{mealLabels || '—'}</strong></div>
      </div>
      <TagList tags={r.tags} />

      <button class="btn primary block mt" onClick={() => setAdding(true)}><Icon name="plus" size={18} /> Add to plan</button>

      <section class="section">
        <div class="section-head">
          <h2>Ingredients</h2>
          <div class="stepper" aria-label="Servings">
            <button class="icon-btn sm" onClick={() => setServes(Math.max(1, serves - 1))} aria-label="Fewer servings">−</button>
            <span><Icon name="users" size={16} /> {serves}</span>
            <button class="icon-btn sm" onClick={() => setServes(Math.min(30, serves + 1))} aria-label="More servings">+</button>
          </div>
        </div>
        <ul class="ingredients">
          {r.ingredients.map(([q, u, n], i) => (
            <li key={i}><span class="qty">{q != null ? `${formatQty(q * factor)} ${u}`.trim() : ''}</span><span>{n}</span></li>
          ))}
        </ul>
      </section>

      <section class="section">
        <h2>How to cook</h2>
        <ol class="steps">
          {r.steps.map((st, i) => <li key={i}>{st}</li>)}
        </ol>
      </section>

      {r.builtIn && (
        <a class="source" href={r.source} target="_blank" rel="noopener">
          {r.sourceName
            ? <span><strong>See the full recipe on {r.sourceName}</strong><span>Photos, tips and the original method. Needs internet.</span></span>
            : <span><strong>Find more versions online</strong><span>Search the web for photos and other takes on this dish. Needs internet.</span></span>}
          <Icon name="external" />
        </a>
      )}
      {r.notes && <section class="section"><h2>Notes</h2><p class="pre">{r.notes}</p></section>}

      {adding && <AddToPlanSheet recipe={r} onClose={() => setAdding(false)} />}
    </article>
  );
}
