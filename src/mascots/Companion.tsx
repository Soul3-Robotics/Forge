import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Mascot, Particles } from './Mascots';
import { MASCOTS, type Emotion, type MascotId } from './crew';
import { useBurst, useMascotBrain } from './brain';
import { scrollToTarget } from '../quick/smoothScroll';
import './companion.css';

// The visitor's companion: a mascot docked in the corner of the main site.
// Visitors pick which one they like (kept in localStorage). It reacts to the
// section on screen, the contact form, scrolling, clicks and being ignored.

const STORE = 'soul3-companion';
const HIDDEN = 'soul3-companion-hidden';

type Section = { key: string; sel: string; rest: Emotion; enter?: Emotion; line?: string };
const SECTIONS: Section[] = [
  { key: 'hero', sel: '#top > section:first-of-type', rest: 'happy' },
  { key: 'care', sel: '#care', rest: 'happy', enter: 'excited', line: 'Rehab that feels like a game? Count me in.' },
  { key: 'vision', sel: '#vision', rest: 'calm', enter: 'love', line: 'Body, brain and mind on one plan. I love that.' },
  { key: 'problem', sel: '#problem', rest: 'sad', enter: 'surprised', line: 'So many people still waiting for care. That is why we exist.' },
  { key: 'how', sel: '#how', rest: 'calm', enter: 'happy', line: 'One step at a time. That is how recovery works.' },
  { key: 'team', sel: '#team', rest: 'happy', enter: 'love', line: 'These are the people behind SOUL3.' },
  { key: 'faq', sel: '#faq', rest: 'calm', line: 'Got a question? Tap one to open it.' },
  { key: 'contact', sel: '#contact', rest: 'happy', enter: 'excited', line: 'Say hello! The team usually replies within a day.' },
  { key: 'footer', sel: '#top > footer', rest: 'love', line: 'Thanks for visiting. See you soon!' },
];

type Bubble = { text: string; kind: 'line' | 'menu' | 'intro' };

const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string | null) => {
  try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch { /* storage unavailable */ }
};
const isMascot = (v: string | null): v is MascotId => MASCOTS.some(m => m.id === v);

export function Companion() {
  const [stored] = useState(() => read(STORE));
  const [id, setId] = useState<MascotId>(isMascot(stored) ? stored : 'sevi');
  const [hidden, setHidden] = useState(() => read(HIDDEN) === '1');
  const [ready, setReady] = useState(false);
  const [tray, setTray] = useState(false);
  const [bubble, setBubble] = useState<Bubble | null>(null);
  const m = MASCOTS.find(x => x.id === id)!;

  const brain = useMascotBrain({ idleMs: 14000, sadOnLeave: false });
  const { particles, burst, done } = useBurst(m, 6);
  const { setRest, show, wake, act } = brain;

  const root = useRef<HTMLDivElement>(null);
  const bubbleTimer = useRef(0);
  const seen = useRef(new Set<string>());
  const busy = useRef(false); // menu, intro or tray open: no automatic lines
  useEffect(() => { busy.current = tray || bubble?.kind === 'menu' || bubble?.kind === 'intro'; }, [tray, bubble]);

  const say = useCallback((text: string, kind: Bubble['kind'] = 'line', ms = 5200) => {
    window.clearTimeout(bubbleTimer.current);
    setBubble({ text, kind });
    if (kind === 'line') bubbleTimer.current = window.setTimeout(() => setBubble(null), ms);
  }, []);
  const hush = () => { window.clearTimeout(bubbleTimer.current); setBubble(null); };

  const cheer = useCallback(() => { show('excited', 1800); act(); burst(); }, [show, act, burst]);

  // Arrive a moment after the page, then greet.
  useEffect(() => {
    const t1 = window.setTimeout(() => setReady(true), 1200);
    const t2 = window.setTimeout(() => {
      if (read(HIDDEN) === '1') return;
      if (!isMascot(stored)) say("Hi! I'm Sevi. Want to pick a companion to explore SOUL3 with you?", 'intro');
      else say('Welcome back! Good to see you again.', 'line', 3800);
    }, 2000);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, [stored, say]);

  // Follow the page: section moods, fast scrolling, staying awake while the visitor is active.
  // Sections are tracked with an IntersectionObserver on a thin line across the viewport,
  // so scrolling never forces a layout read.
  useEffect(() => {
    let current = '', lastY = window.scrollY, lastT = performance.now(), lastWhoa = 0, lastPoke = 0;
    const enter = (s: Section) => {
      if (s.key === current) return;
      current = s.key;
      const first = !seen.current.has(current);
      seen.current.add(current);
      setRest(s.rest, first ? s.enter : undefined);
      if (first && s.line && !busy.current) say(s.line);
    };
    const bySection = new Map<Element, Section>();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { const s = bySection.get(e.target); if (s) enter(s); } });
    }, { rootMargin: '-45% 0px -54% 0px' });
    SECTIONS.forEach(s => {
      const el = document.querySelector(s.sel);
      if (el) { bySection.set(el, s); io.observe(el); }
    });
    const poke = (now: number) => { if (now - lastPoke > 1000) { lastPoke = now; wake(); } };
    // Hold still while the page moves, so the companion adds no drawing work to scrolling.
    let still = 0;
    const onScroll = () => {
      const el = root.current;
      if (el && !el.classList.contains('is-scrolling')) el.classList.add('is-scrolling');
      window.clearTimeout(still);
      still = window.setTimeout(() => root.current?.classList.remove('is-scrolling'), 220);
      const now = performance.now(), y = window.scrollY;
      const speed = Math.abs(y - lastY) / Math.max(16, now - lastT); // px per ms
      lastY = y; lastT = now;
      if (speed > 9 && now - lastWhoa > 5000) { lastWhoa = now; show('surprised', 900); }
      poke(now);
    };
    const onActive = () => poke(performance.now());
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onActive, { passive: true });
    window.addEventListener('keydown', onActive);
    return () => {
      io.disconnect();
      window.clearTimeout(still);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onActive);
      window.removeEventListener('keydown', onActive);
    };
  }, [setRest, show, wake, say]);

  // The contact form: listen while they type, celebrate when they send.
  useEffect(() => {
    const inContact = (t: EventTarget | null) => t instanceof HTMLElement && !!t.closest('#contact form');
    let greeted = false;
    const onFocus = (e: FocusEvent) => {
      if (!inContact(e.target)) return;
      show('happy');
      if (!greeted && !busy.current) { greeted = true; say("I'm all ears. Take your time."); }
    };
    const onSubmit = (e: SubmitEvent) => {
      if (!inContact(e.target)) return;
      cheer();
      say('Yay! Your email app should open now. We will write back soon.', 'line', 6000);
    };
    document.addEventListener('focusin', onFocus);
    document.addEventListener('submit', onSubmit);
    return () => { document.removeEventListener('focusin', onFocus); document.removeEventListener('submit', onSubmit); };
  }, [show, say, cheer]);

  useEffect(() => {
    if (!tray) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setTray(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tray]);

  const choose = (next: MascotId) => {
    const meta = MASCOTS.find(x => x.id === next)!;
    setId(next);
    write(STORE, next);
    setTray(false);
    cheer();
    say(meta.hello, 'line', 5500);
  };

  const openTray = () => { hush(); setTray(true); };
  const hide = () => { hush(); setTray(false); setHidden(true); write(HIDDEN, '1'); };
  const unhide = () => {
    setHidden(false); write(HIDDEN, null);
    if (!isMascot(read(STORE))) write(STORE, id);
    window.setTimeout(() => { cheer(); say("I'm back!", 'line', 2500); }, 350);
  };

  const tap = () => {
    if (brain.release()) burst();
    if (bubble?.kind === 'menu') hush();
    else { setTray(false); say(`${m.name} here! What can I do for you?`, 'menu'); }
  };

  if (hidden) {
    return (
      <button type="button" className={`cmp-tab q-ui ${ready ? 'is-in' : ''}`} onClick={unhide} aria-label={`Bring back ${m.name}`}>
        <Mascot id={id} emotion="sleepy" className="cmp-tab-figure" />
        <span>{m.name}</span>
      </button>
    );
  }

  return (
    <div ref={root} className={`cmp ${ready ? 'is-in' : ''}`}>
      {bubble && !tray && (
        <div className="cmp-bubble q-ui" role="status" aria-live="polite">
          <button type="button" className="cmp-x" onClick={hush} aria-label="Close message"><X className="w-3.5 h-3.5" /></button>
          <p>{bubble.text}</p>
          {bubble.kind === 'intro' && (
            <div className="cmp-actions">
              <button type="button" className="cmp-btn cmp-btn-main" onClick={openTray}>Choose one</button>
              <button type="button" className="cmp-btn" onClick={() => { write(STORE, 'sevi'); say("Great, let's go!", 'line', 2500); }}>Sevi is fine</button>
            </div>
          )}
          {bubble.kind === 'menu' && (
            <div className="cmp-actions">
              <button type="button" className="cmp-btn cmp-btn-main" onClick={() => { hush(); scrollToTarget('#contact'); }}>Talk to our team</button>
              <button type="button" className="cmp-btn" onClick={openTray}>Change companion</button>
              <button type="button" className="cmp-btn" onClick={hide}>Hide me</button>
            </div>
          )}
        </div>
      )}

      {tray && (
        <div className="cmp-tray" role="dialog" aria-label="Choose your companion">
          <div className="cmp-tray-head">
            <div>
              <p className="q-kicker">The SOUL3 crew</p>
              <h3 className="cmp-tray-title">Choose your companion</h3>
            </div>
            <button type="button" className="cmp-x cmp-x-tray" onClick={() => setTray(false)} aria-label="Close"><X className="w-4 h-4" /></button>
          </div>
          <p className="q-ui cmp-tray-sub">They keep you company and react as you explore. You can switch any time.</p>
          <div className="cmp-grid">
            {MASCOTS.map(x => <TrayPick key={x.id} id={x.id} current={x.id === id} onPick={() => choose(x.id)} />)}
          </div>
          <a href="/mascots" className="q-ui cmp-crew-link">Meet the whole crew</a>
        </div>
      )}

      <button
        type="button"
        className="cmp-dock"
        aria-label={`${m.name}, your SOUL3 companion. Open menu`}
        aria-expanded={bubble?.kind === 'menu'}
        {...brain.handlers}
        onPointerUp={tap}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(); } }}
        onContextMenu={e => e.preventDefault()}
      >
        <Mascot id={id} emotion={brain.emo} acting={brain.acting} className="cmp-figure" docked />
        <Particles list={particles} done={done} />
      </button>
    </div>
  );
}

function TrayPick({ id, current, onPick }: { id: MascotId; current: boolean; onPick: () => void }) {
  const [hover, setHover] = useState(false);
  const m = MASCOTS.find(x => x.id === id)!;
  const emo: Emotion = hover ? 'excited' : current ? 'love' : 'calm';
  return (
    <button
      type="button"
      className={`cmp-pick ${current ? 'is-on' : ''}`}
      style={{ ['--stage' as string]: m.stage }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onClick={onPick}
      aria-pressed={current}
    >
      <span className="cmp-pick-stage"><Mascot id={id} emotion={emo} className="cmp-pick-figure" /></span>
      <span className="cmp-pick-name">{m.name}</span>
      <span className="q-ui cmp-pick-role">{m.role}</span>
    </button>
  );
}

export default Companion;
