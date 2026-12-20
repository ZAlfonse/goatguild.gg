// Starred goats: names saved in this browser only (localStorage), in the order they were starred.
// A goat page's star button adds and removes its goat; the home page hero shows each one as a star
// in the sky (StarredSky.astro). Other tabs hear about changes through the `storage` event, and this
// tab through `gg:starred`.

const KEY = 'goatguild.starred.v1';

export function starredNames(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(v) ? v.filter((n): n is string => typeof n === 'string') : [];
  } catch {
    return [];
  }
}

export function setStarred(name: string, on: boolean) {
  const names = starredNames().filter(n => n !== name);
  if (on) names.push(name);
  try {
    localStorage.setItem(KEY, JSON.stringify(names));
  } catch {
    // Private mode or storage full: the star just doesn't stick.
  }
  window.dispatchEvent(new CustomEvent('gg:starred'));
}

/** Runs `fn` now and whenever the starred list changes, here or in another tab. */
export function onStarredChange(fn: () => void) {
  fn();
  window.addEventListener('gg:starred', fn);
  window.addEventListener('storage', e => { if (e.key === KEY || e.key === null) fn(); });
}
