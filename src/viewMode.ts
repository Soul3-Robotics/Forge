// The SOUL3 site is the home page for everyone. The cinematic story is opt-in at /experience.
// Until it launches, /experience shows the coming soon page. Set EXPERIENCE_LIVE to true to open it.
// The team can still see the real thing at /experience?preview
const EXPERIENCE_LIVE = false;
export const HOME_URL = '/';
export const CINEMATIC_PATH = '/experience';
export const CINEMATIC_URL = CINEMATIC_PATH;

export const MASCOTS_PATH = '/mascots';

type View = 'quick' | 'cinematic' | 'soon' | 'mascots';

export const resolveView = (): View => {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === CINEMATIC_PATH) {
    const preview = new URLSearchParams(window.location.search).has('preview');
    return EXPERIENCE_LIVE || preview ? 'cinematic' : 'soon';
  }
  if (path === MASCOTS_PATH) return 'mascots';
  // Old links (/quick, ?view=...) all land on the home page.
  if (path !== '/' || window.location.search.includes('view=')) {
    window.history.replaceState(null, '', HOME_URL + window.location.hash);
  }
  try { localStorage.removeItem('soul3-view'); } catch { /* storage unavailable */ }
  return 'quick';
};
