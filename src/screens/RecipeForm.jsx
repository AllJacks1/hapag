import { useState } from 'preact/hooks';
import { Header, Chip, Empty } from '../components/ui.jsx';
import { Icon } from '../components/Icon.jsx';
import { toast } from '../components/Toast.jsx';
import { useStore, findRecipe, saveCustom } from '../lib/store.js';
import { go, replace } from '../lib/router.js';
import { MEALS, TAGS } from '../data/recipes.js';
import { parseIngredient, ingredientText } from '../lib/format.js';
import { guessCategory } from '../lib/categorize.js';

// Shrink a photo so it fits comfortably in on-device storage
function resizeImage(file, max = 900) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(img.src);
      resolve(c.toDataURL('image/jpeg', 0.8));
    };
    img.onerror = () => reject(new Error('That image could not be opened.'));
    img.src = URL.createObjectURL(file);
  });
}

export function RecipeForm({ id }) {
  const s = useStore();
  const existing = id ? findRecipe(s, id) : null;
  const [f, setF] = useState(() => existing ? {
    name: existing.name, desc: existing.desc, meal: existing.meal, tags: existing.tags.filter((t) => t !== 'quick'),
    prep: String(existing.prep), cook: String(existing.cook), serves: String(existing.serves),
    ingredients: existing.ingredients.map(ingredientText).join('\n'), steps: existing.steps.join('\n'),
    notes: existing.notes || '', photo: existing.photo || null
  } : { name: '', desc: '', meal: ['main'], tags: [], prep: '10', cook: '30', serves: '4', ingredients: '', steps: '', notes: '', photo: null });
  const [errors, setErrors] = useState({});
  const set = (patch) => { setF({ ...f, ...patch }); setErrors({}); };
  const toggle = (key, v) => set({ [key]: f[key].includes(v) ? f[key].filter((x) => x !== v) : [...f[key], v] });

  const onPhoto = async (e) => {
    const file = e.currentTarget.files[0];
    if (!file) return;
    try { set({ photo: await resizeImage(file) }); } catch (err) { alert(err.message); }
  };

  const save = (e) => {
    e.preventDefault();
    const err = {};
    const lines = (t) => t.split('\n').map((l) => l.trim()).filter(Boolean);
    const num = (v) => Number.parseInt(v, 10);
    if (!f.name.trim()) err.name = 'Enter a dish name.';
    if (!f.meal.length) err.meal = 'Choose at least one meal type.';
    if (!lines(f.ingredients).length) err.ingredients = 'Add at least one ingredient.';
    if (!lines(f.steps).length) err.steps = 'Add at least one step.';
    if (!(num(f.serves) > 0)) err.serves = 'Enter servings.';
    if (!(num(f.prep) >= 0) || !(num(f.cook) >= 0)) err.time = 'Enter prep and cook time in minutes.';
    if (Object.keys(err).length) { setErrors(err); return; }

    const prep = num(f.prep), cook = num(f.cook), total = prep + cook;
    const tags = [...f.tags]; if (total <= 30) tags.push('quick');
    const recipe = {
      id: existing?.id || 'u-' + Date.now().toString(36),
      name: f.name.trim(), desc: f.desc.trim() || 'Your recipe', meal: f.meal, tags,
      prep, cook, total, serves: num(f.serves),
      ingredients: lines(f.ingredients).map((l) => { const p = parseIngredient(l); p[3] = guessCategory(p[2]); return p; }),
      steps: lines(f.steps), notes: f.notes.trim(), photo: f.photo, builtIn: false
    };
    saveCustom(recipe);
    toast(existing ? 'Recipe updated' : 'Recipe added');
    if (existing) history.back(); else replace('/recipe/' + encodeURIComponent(recipe.id));
  };

  if (id && (!existing || existing.builtIn)) {
    return <div><Header title="Edit recipe" back /><Empty title="Only your own recipes can be edited"><a href="#/recipes">Back to recipes</a></Empty></div>;
  }

  const Err = ({ k }) => errors[k] ? <span class="error">{errors[k]}</span> : null;

  return (
    <form onSubmit={save} noValidate>
      <Header title={existing ? 'Edit recipe' : 'Add your recipe'} back />

      <label class="photo-pick">
        {f.photo ? <img src={f.photo} alt="Dish photo" /> : <span><Icon name="camera" size={28} /> Add a photo (optional)</span>}
        <input type="file" accept="image/*" onChange={onPhoto} hidden />
      </label>
      {f.photo && <button type="button" class="link" onClick={() => set({ photo: null })}>Remove photo</button>}

      <label class="field"><span>Dish name</span>
        <input value={f.name} onInput={(e) => set({ name: e.currentTarget.value })} placeholder="Lola's chicken adobo" aria-invalid={!!errors.name} />
        <Err k="name" />
      </label>
      <label class="field"><span>Short description</span>
        <input value={f.desc} onInput={(e) => set({ desc: e.currentTarget.value })} placeholder="Extra garlicky, a bit sweet" />
      </label>

      <fieldset class="field"><legend>Meal type</legend>
        <div class="chips">{MEALS.map((m) => <Chip key={m.id} active={f.meal.includes(m.id)} onClick={() => toggle('meal', m.id)}>{m.label.split(' (')[0]}</Chip>)}</div>
        <Err k="meal" />
      </fieldset>
      <fieldset class="field"><legend>Tags</legend>
        <div class="chips">{TAGS.filter((t) => t.id !== 'quick').map((t) => <Chip key={t.id} active={f.tags.includes(t.id)} onClick={() => toggle('tags', t.id)}>{t.label}</Chip>)}</div>
        <span class="hint">"Under 30 min" is added automatically from the times.</span>
      </fieldset>

      <div class="grid3">
        <label class="field"><span>Prep (min)</span><input type="number" min="0" inputMode="numeric" value={f.prep} onInput={(e) => set({ prep: e.currentTarget.value })} /></label>
        <label class="field"><span>Cook (min)</span><input type="number" min="0" inputMode="numeric" value={f.cook} onInput={(e) => set({ cook: e.currentTarget.value })} /></label>
        <label class="field"><span>Serves</span><input type="number" min="1" inputMode="numeric" value={f.serves} onInput={(e) => set({ serves: e.currentTarget.value })} aria-invalid={!!errors.serves} /></label>
      </div>
      <Err k="time" /><Err k="serves" />

      <label class="field"><span>Ingredients</span>
        <textarea rows="7" value={f.ingredients} onInput={(e) => set({ ingredients: e.currentTarget.value })} placeholder={'1 kg chicken, cut up\n1/2 cup soy sauce\n1 head garlic, crushed'} aria-invalid={!!errors.ingredients} />
        <span class="hint">One per line. Start with the amount and unit so the shopping list can add them up.</span>
        <Err k="ingredients" />
      </label>
      <label class="field"><span>Steps</span>
        <textarea rows="7" value={f.steps} onInput={(e) => set({ steps: e.currentTarget.value })} placeholder={'Marinate the chicken for 30 minutes.\nSimmer until tender.'} aria-invalid={!!errors.steps} />
        <span class="hint">One step per line.</span>
        <Err k="steps" />
      </label>
      <label class="field"><span>Notes (optional)</span>
        <textarea rows="3" value={f.notes} onInput={(e) => set({ notes: e.currentTarget.value })} placeholder="Tita's tip: add a splash of pineapple juice." />
      </label>

      <button class="btn primary block" type="submit">{existing ? 'Save changes' : 'Save recipe'}</button>
      <button class="btn block mt" type="button" onClick={() => history.back()}>Cancel</button>
    </form>
  );
}
