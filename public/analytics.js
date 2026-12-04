// Privacy-friendly usage counts for the maker, sent to GoatCounter (https://www.goatcounter.com).
// Off unless the server has GOATCOUNTER_CODE set. No cookies, no third-party script, no names or
// room codes are sent: only page views and a handful of anonymous event names.
// Failures are silent and never affect the game.

let code = null;
let off = false; // true once we know analytics is disabled for this page
const queue = [];

const optedOut = () => {
  try {
    const q = new URLSearchParams(location.search);
    // The maker can exclude their own browser by visiting the site once with ?notrack=1 (undo with ?notrack=0).
    if (q.has('notrack')) localStorage.setItem('sheep:notrack', q.get('notrack') === '0' ? '' : '1');
    return localStorage.getItem('sheep:notrack') === '1';
  } catch { return false; }
};

function send({ path, title, event }) {
  if (off) return;
  if (!code) return queue.length < 20 && queue.push({ path, title, event });
  const q = new URLSearchParams({ p: path, t: title, s: `${screen.width},${screen.height},${devicePixelRatio || 1}`, rnd: Math.random().toString(36).slice(2) });
  if (event) q.set('e', 'true');
  else if (document.referrer && !document.referrer.startsWith(location.origin)) q.set('r', document.referrer);
  const img = new Image();
  img.referrerPolicy = 'no-referrer';
  img.src = `https://${code}.goatcounter.com/count?${q}`;
}

/** Count a page view. Room links are grouped as one page so no room codes are sent. */
export function trackPage() {
  const invite = location.pathname.startsWith('/r/');
  send({ path: invite ? '/r/(room link)' : '/', title: invite ? 'Opened a room link' : 'Home' });
}

/** Count an anonymous event, e.g. trackEvent('game-started-3p', 'Game started (3 players)'). */
export function trackEvent(name, title = name) { send({ path: name, title, event: true }); }

export async function initAnalytics() {
  const disable = () => { off = true; queue.length = 0; };
  if (optedOut() || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) return disable();
  try {
    const cfg = await fetch('/config.json', { cache: 'no-store' }).then((r) => r.json());
    if (!/^[a-z0-9-]{1,50}$/.test(cfg.goatcounter ?? '')) return disable();
    code = cfg.goatcounter;
    queue.splice(0).forEach(send);
  } catch { disable(); }
}
