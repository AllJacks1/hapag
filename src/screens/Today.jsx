import { useEffect, useRef, useState } from 'preact/hooks';
import { Header } from '../components/ui.jsx';
import { Icon } from '../components/Icon.jsx';
import { DayMeals } from '../components/DayMeals.jsx';
import { toast } from '../components/Toast.jsx';
import { todayKey, longDate, addDays } from '../lib/dates.js';
import { useStore, findRecipe, exportData, importData } from '../lib/store.js';
import { go } from '../lib/router.js';

let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; });

export function Today() {
  const s = useStore();
  const today = todayKey();
  const tomorrow = addDays(today, 1);
  const [canInstall, setCanInstall] = useState(!!deferredPrompt);
  const fileRef = useRef();

  useEffect(() => {
    const on = (e) => { e.preventDefault(); deferredPrompt = e; setCanInstall(true); };
    window.addEventListener('beforeinstallprompt', on);
    return () => window.removeEventListener('beforeinstallprompt', on);
  }, []);

  const install = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null; setCanInstall(false);
  };

  const tomorrowDishes = Object.values(s.plan[tomorrow] || {}).flat().map((id) => findRecipe(s, id)).filter(Boolean);

  const backup = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `hapag-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const restore = async (e) => {
    const file = e.currentTarget.files[0];
    e.currentTarget.value = '';
    if (!file) return;
    if (!confirm('Restoring replaces your current plans, favorites, recipes and shopping list on this device. Continue?')) return;
    try { importData(await file.text()); toast('Backup restored'); }
    catch (err) { alert(err.message || 'That file could not be read.'); }
  };

  return (
    <div>
      <Header sub={longDate(today)} title="Today's meals" />

      <button class="pick-cta" onClick={() => go('/pick')}>
        <span class="ico"><Icon name="dice" size={22} /></span>
        <span><strong>Ano'ng ulam?</strong><span>Can't decide? Get a random dish.</span></span>
        <Icon name="right" />
      </button>

      <DayMeals date={today} />

      <section class="card">
        <h2 class="card-title">Tomorrow</h2>
        {tomorrowDishes.length
          ? <p class="muted">{tomorrowDishes.map((r) => r.name).join(', ')}</p>
          : <p class="muted">Nothing planned yet.</p>}
        <a class="link" href={`#/plan?view=day&d=${tomorrow}`}>Plan tomorrow</a>
      </section>

      <section class="card">
        <h2 class="card-title">Your data</h2>
        <p class="muted small">Everything is saved on this device only. Download a backup to move it to another phone or keep it safe.</p>
        <div class="btn-row">
          <button class="btn" onClick={backup}><Icon name="download" size={18} /> Back up</button>
          <button class="btn" onClick={() => fileRef.current.click()}><Icon name="upload" size={18} /> Restore</button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden onChange={restore} />
        </div>
        {canInstall && <button class="btn primary block mt" onClick={install}><Icon name="install" size={18} /> Install Hapag on this device</button>}
      </section>

      <p class="credit">Dish ideas inspired by <a href="https://panlasangpinoy.com/" target="_blank" rel="noopener">Panlasang Pinoy</a>. Each Filipino recipe links to the original.</p>
    </div>
  );
}
