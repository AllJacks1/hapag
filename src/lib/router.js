import { useEffect, useState } from 'preact/hooks';

// Hash routes: #/path?query
function parse() {
  const raw = location.hash.slice(1) || '/';
  const [path, qs] = raw.split('?');
  return { path, query: Object.fromEntries(new URLSearchParams(qs || '')) };
}

export function useRoute() {
  const [route, setRoute] = useState(parse());
  useEffect(() => {
    const on = () => { setRoute(parse()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function go(path, query) {
  const qs = query ? '?' + new URLSearchParams(query).toString() : '';
  location.hash = path + qs;
}

export function replace(path, query) {
  const qs = query ? '?' + new URLSearchParams(query).toString() : '';
  history.replaceState(null, '', '#' + path + qs);
  window.dispatchEvent(new HashChangeEvent('hashchange'));
}
