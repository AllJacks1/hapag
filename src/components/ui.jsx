import { useEffect } from 'preact/hooks';
import { Icon } from './Icon.jsx';
import { initials, tone, formatTime } from '../lib/format.js';
import { TAGS, isWorld } from '../data/recipes.js';

export function Tile({ recipe, size = 44 }) {
  if (recipe.photo) {
    return <img class="tile" src={recipe.photo} alt="" style={{ width: `${size}px`, height: `${size}px` }} />;
  }
  return (
    <div class={`tile tone-${tone(recipe.id)}`} style={{ width: `${size}px`, height: `${size}px`, fontSize: `${Math.round(size * 0.34)}px` }} aria-hidden="true">
      {initials(recipe.name)}
    </div>
  );
}

const TAG_LABEL = Object.fromEntries(TAGS.map((t) => [t.id, t.label]));
export function TagList({ tags, limit = 99 }) {
  return (
    <span class="tags">
      {tags.slice(0, limit).map((t) => <span key={t} class="tag">{TAG_LABEL[t] || t}</span>)}
    </span>
  );
}

export function RecipeRow({ recipe, onClick, right }) {
  return (
    <div class="row">
      <button class="row-main" onClick={onClick}>
        <Tile recipe={recipe} />
        <span class="row-text">
          <span class="row-title">{recipe.name}</span>
          <span class="row-sub">{formatTime(recipe.total)} · {isWorld(recipe) ? `${recipe.origin} · ` : ''}{recipe.desc}</span>
        </span>
      </button>
      {right}
    </div>
  );
}

export function Chip({ active, onClick, children }) {
  return <button class={`chip ${active ? 'on' : ''}`} aria-pressed={active} onClick={onClick}>{children}</button>;
}

export function Sheet({ title, onClose, children }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.classList.add('no-scroll');
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('no-scroll'); };
  }, []);
  return (
    <div class="sheet-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div class="sheet" role="dialog" aria-modal="true" aria-label={title}>
        <div class="sheet-head">
          <h2>{title}</h2>
          <button class="icon-btn" onClick={onClose} aria-label="Close"><Icon name="x" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Header({ title, sub, back, actions }) {
  return (
    <header class="page-head">
      {back && <button class="icon-btn" onClick={() => history.back()} aria-label="Back"><Icon name="back" /></button>}
      <div class="page-head-text">
        <h1>{title}</h1>
        {sub && <p class="page-sub">{sub}</p>}
      </div>
      {actions}
    </header>
  );
}

export function Empty({ title, children }) {
  return <div class="empty"><p class="empty-title">{title}</p>{children}</div>;
}
