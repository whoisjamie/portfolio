import { useCallback, useSyncExternalStore } from 'react';

const KEY = 'jamie10x.muted';
let memoryMuted = false;
function snapshot() {
  try { return localStorage.getItem(KEY) === 'true'; } catch { return memoryMuted; }
}
function subscribe(listener: () => void) {
  // Storage events synchronize tabs; the custom event synchronizes controls
  // within this tab. SSR deliberately starts with the same unmuted snapshot.
  window.addEventListener('storage', listener);
  window.addEventListener('portfolio-sound', listener);
  return () => { window.removeEventListener('storage', listener); window.removeEventListener('portfolio-sound', listener); };
}
export function useSound() {
  const muted = useSyncExternalStore(subscribe, snapshot, () => false);
  const toggle = useCallback(() => {
    memoryMuted = !snapshot();
    try { localStorage.setItem(KEY, String(memoryMuted)); } catch { /* Fall back to in-memory preference. */ }
    window.dispatchEvent(new Event('portfolio-sound'));
  }, []);
  const play = useCallback((path: string, volume = 0.18) => {
    if (snapshot()) return;
    try { const audio = new Audio(path); audio.volume = volume; audio.play().catch(() => {}); } catch { /* Audio is optional. */ }
  }, []);
  return { play, muted, toggle };
}
