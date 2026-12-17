import { useState } from 'preact/hooks';
import { Icon } from '../components/Icon.jsx';
import { DayMeals } from '../components/DayMeals.jsx';
import { toast } from '../components/Toast.jsx';
import { useStore, findRecipe, copyDays } from '../lib/store.js';
import { replace, go } from '../lib/router.js';
import { SLOTS } from '../data/recipes.js';
import {
  todayKey, addDays, weekDays, monthGrid, addMonths, sameMonth, longDate, dayName, monthName, rangeLabel, fromKey
} from '../lib/dates.js';

const VIEWS = [{ id: 'day', label: 'Day' }, { id: 'week', label: 'Week' }, { id: 'month', label: 'Month' }];

export function Plan({ query }) {
  const s = useStore();
  const view = VIEWS.some((v) => v.id === query.view) ? query.view : 'week';
  const d = /^\d{4}-\d{2}-\d{2}$/.test(query.d || '') ? query.d : todayKey();
  const set = (patch) => replace('/plan', { view, d, ...patch });
  const today = todayKey();

  const step = (n) => {
    if (view === 'day') set({ d: addDays(d, n) });
    else if (view === 'week') set({ d: addDays(d, 7 * n) });
    else set({ d: addMonths(d, n) });
  };

  const dishesOn = (k) => SLOTS.flatMap((sl) => (s.plan[k]?.[sl.id] || [])).map((id) => findRecipe(s, id)).filter(Boolean);

  const week = weekDays(d);
  const title = view === 'day' ? longDate(d) : view === 'week' ? rangeLabel(week[0], week[6]) : monthName(d);

  const copyLastWeek = () => {
    const prev = weekDays(addDays(week[0], -7));
    if (!prev.some((k) => dishesOn(k).length)) { toast('Last week has no meals to copy'); return; }
    if (week.some((k) => dishesOn(k).length) && !confirm('This replaces the meals already planned this week. Continue?')) return;
    copyDays(prev, week);
    toast('Copied last week');
  };

  return (
    <div>
      <header class="page-head">
        <div class="seg grow" role="tablist" aria-label="Plan view">
          {VIEWS.map((v) => (
            <button key={v.id} role="tab" aria-selected={view === v.id} class={view === v.id ? 'on' : ''} onClick={() => set({ view: v.id })}>{v.label}</button>
          ))}
        </div>
      </header>

      <div class="pager">
        <button class="icon-btn" onClick={() => step(-1)} aria-label="Previous"><Icon name="left" /></button>
        <h1 class="pager-title">{title}</h1>
        <button class="icon-btn" onClick={() => step(1)} aria-label="Next"><Icon name="right" /></button>
      </div>
      {d !== today && !(view === 'week' && week.includes(today)) && !(view === 'month' && sameMonth(d, today)) && (
        <button class="link center" onClick={() => set({ d: today })}>Back to today</button>
      )}

      {view === 'day' && <DayMeals date={d} />}

      {view === 'week' && (
        <>
          <ul class="week">
            {week.map((k) => {
              const dishes = dishesOn(k);
              return (
                <li key={k}>
                  <button class={`week-day ${k === today ? 'is-today' : ''}`} onClick={() => set({ view: 'day', d: k })}>
                    <span class="week-dow">{dayName(k)}<span>{fromKey(k).getDate()}</span></span>
                    <span class={`week-dishes ${dishes.length ? '' : 'muted'}`}>{dishes.length ? dishes.map((r) => r.name).join(' · ') : 'Nothing planned'}</span>
                    <Icon name="right" size={18} />
                  </button>
                </li>
              );
            })}
          </ul>
          <div class="btn-row">
            <button class="btn" onClick={copyLastWeek}><Icon name="copy" size={18} /> Copy last week</button>
            <button class="btn primary" onClick={() => go('/list', { from: week[0], to: week[6] })}><Icon name="cart" size={18} /> Shopping list</button>
          </div>
        </>
      )}

      {view === 'month' && (
        <div class="month" role="grid" aria-label={monthName(d)}>
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((n) => <div key={n} class="month-head" role="columnheader">{n}</div>)}
          {monthGrid(d).map((k) => {
            const count = dishesOn(k).length;
            return (
              <button key={k} role="gridcell" class={`month-cell ${sameMonth(k, d) ? '' : 'other'} ${k === today ? 'is-today' : ''}`}
                onClick={() => set({ view: 'day', d: k })} aria-label={`${longDate(k)}, ${count} dishes`}>
                <span>{fromKey(k).getDate()}</span>
                {count > 0 && <span class="dots">{Array.from({ length: Math.min(count, 4) }, (_, i) => <i key={i} />)}</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
