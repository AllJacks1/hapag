import { useEffect, useState } from 'preact/hooks';

let push = () => {};
export function toast(msg) { push(msg); }

export function ToastHost() {
  const [msg, setMsg] = useState(null);
  useEffect(() => {
    let t;
    push = (m) => { setMsg(m); clearTimeout(t); t = setTimeout(() => setMsg(null), 2600); };
    return () => clearTimeout(t);
  }, []);
  return <div class={`toast ${msg ? 'show' : ''}`} role="status" aria-live="polite">{msg}</div>;
}
