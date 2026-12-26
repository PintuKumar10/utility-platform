const KEY = 'utilityhub-recents';
const FAV_KEY = 'utilityhub-favorites';
const MAX = 8;

function read(key: string): string[] {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}

export function getRecents(): string[] { return read(KEY); }
export function pushRecent(id: string) {
  try {
    const next = [id, ...read(KEY).filter(x => x !== id)].slice(0, MAX);
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {}
}
export function getFavorites(): string[] { return read(FAV_KEY); }
export function toggleFavorite(id: string): string[] {
  const cur = read(FAV_KEY);
  const next = cur.includes(id) ? cur.filter(x => x !== id) : [...cur, id];
  try { localStorage.setItem(FAV_KEY, JSON.stringify(next)); } catch {}
  return next;
}
export function isFavorite(id: string): boolean { return read(FAV_KEY).includes(id); }
