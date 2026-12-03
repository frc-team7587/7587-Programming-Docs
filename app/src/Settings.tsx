import { useLayoutEffect, useState } from 'react';
import PixelArrow from './PixelArrow';

function usePreference(name: string) {
  const key = '7587.' + name;
  const [enabled, setEnabled] = useState(() => {
    try { return localStorage.getItem(key) === 'true'; }
    catch { return false; }
  });
  useLayoutEffect(() => {
    document.documentElement.classList.toggle(name, enabled);
    try { localStorage.setItem(key, String(enabled)); }
    catch { /* The setting still works when storage is disabled. */ }
  }, [enabled, key, name]);
  return [enabled, setEnabled] as const;
}

export default function Settings() {
  const [dark, setDark] = usePreference('dark-mode');
  const [readable, setReadable] = usePreference('readable-font');
  return (
    <details className="settings" onKeyDown={event => {
      if (event.key === 'Escape') {
        event.currentTarget.open = false;
        event.currentTarget.querySelector('summary')?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    }}>
      <summary className="header-link"><PixelArrow direction="down" /> Settings</summary>
      <div className="settings-panel">
        <label><input type="checkbox" checked={dark} onChange={e => setDark(e.target.checked)} />Dark mode</label>
        <label><input type="checkbox" checked={readable} onChange={e => setReadable(e.target.checked)} />Readable font</label>
      </div>
    </details>
  );
}
