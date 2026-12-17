import { useEffect, useState } from 'preact/hooks';
import { useRoute } from './lib/router.js';
import { useStore } from './lib/store.js';
import { Icon } from './components/Icon.jsx';
import { ToastHost } from './components/Toast.jsx';
import { Today } from './screens/Today.jsx';
import { Plan } from './screens/Plan.jsx';
import { Pick } from './screens/Pick.jsx';
import { Recipes } from './screens/Recipes.jsx';
import { RecipeDetail } from './screens/RecipeDetail.jsx';
import { RecipeForm } from './screens/RecipeForm.jsx';
import { ShoppingList } from './screens/ShoppingList.jsx';

const NAV = [
  { path: '/', label: 'Today', icon: 'home' },
  { path: '/plan', label: 'Plan', icon: 'calendar' },
  { path: '/pick', label: 'Pick for me', icon: 'dice' },
  { path: '/recipes', label: 'Recipes', icon: 'book' },
  { path: '/list', label: 'List', icon: 'cart' }
];

function useOnline() {
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener('online', on); window.addEventListener('offline', off);
    return () => { window.removeEventListener('online', on); window.removeEventListener('offline', off); };
  }, []);
  return online;
}

function screenFor({ path, query }) {
  if (path === '/') return <Today />;
  if (path === '/plan') return <Plan query={query} />;
  if (path === '/pick') return <Pick />;
  if (path === '/recipes') return <Recipes query={query} />;
  if (path === '/list') return <ShoppingList query={query} />;
  if (path === '/new') return <RecipeForm />;
  let m = path.match(/^\/recipe\/([^/]+)\/edit$/);
  if (m) return <RecipeForm id={decodeURIComponent(m[1])} />;
  m = path.match(/^\/recipe\/([^/]+)$/);
  if (m) return <RecipeDetail id={decodeURIComponent(m[1])} />;
  return <Today />;
}

export function App() {
  const route = useRoute();
  const store = useStore();
  const online = useOnline();
  const section = '/' + (route.path.split('/')[1] || '');
  const activeNav = section === '/recipe' || section === '/new' ? '/recipes' : section;

  return (
    <div class="app">
      {!online && (
        <div class="offline" role="status"><Icon name="wifiOff" size={16} /> You're offline. Your plans and recipes still work.</div>
      )}
      <main class="content">{store.ready ? screenFor(route) : <p class="loading">Loading…</p>}</main>
      <nav class="tabbar" aria-label="Main">
        {NAV.map((n) => n.path === '/pick' ? (
          <a key={n.path} href={'#' + n.path} class={`fab-tab ${activeNav === n.path ? 'on' : ''}`} aria-label={n.label} aria-current={activeNav === n.path ? 'page' : undefined}>
            <span class="fab"><Icon name={n.icon} size={24} /></span>
          </a>
        ) : (
          <a key={n.path} href={'#' + n.path} class={activeNav === n.path ? 'on' : ''} aria-current={activeNav === n.path ? 'page' : undefined}>
            <Icon name={n.icon} size={22} />
            <span>{n.label}</span>
          </a>
        ))}
      </nav>
      <ToastHost />
    </div>
  );
}
