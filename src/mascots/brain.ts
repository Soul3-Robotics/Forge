import { useCallback, useEffect, useRef, useState } from 'react';
import type { Emotion, MascotMeta } from './crew';

// One shared channel so the page can set the whole crew's mood at once.
const crewBus = new EventTarget();
export const setCrewMood = (emo: Emotion | 'auto') => crewBus.dispatchEvent(new CustomEvent('mood', { detail: emo }));

type BrainOptions = {
  idleMs?: number;      // how long without attention before dozing off
  sadOnLeave?: boolean; // look sad for a moment when the pointer leaves
};

// Decides how a mascot feels from what the visitor does:
// hover = happy, click = excited (+ signature move), 5 fast clicks = surprised,
// press and hold = love, leave = sad for a moment, ignore it = sleepy, wake it = surprised.
// `rest` is the mood it falls back to; the site companion changes it per section.
export function useMascotBrain({ idleMs = 9000, sadOnLeave = true }: BrainOptions = {}) {
  const [emo, setEmo] = useState<Emotion>('calm');
  const [acting, setActing] = useState(false);
  const [pinned, setPinned] = useState(false);
  const emoRef = useRef<Emotion>('calm');
  const restRef = useRef<Emotion>('calm');
  const pinnedRef = useRef(false);
  const hovered = useRef(false);
  const held = useRef(false);
  const clicks = useRef<number[]>([]);
  const timers = useRef<Record<string, number>>({});

  const later = (k: string, ms: number, fn: () => void) => {
    window.clearTimeout(timers.current[k]);
    timers.current[k] = window.setTimeout(fn, ms);
  };
  const stop = useCallback((k: string) => window.clearTimeout(timers.current[k]), []);
  const put = (e: Emotion) => { emoRef.current = e; setEmo(e); };
  const pin = (on: boolean) => { pinnedRef.current = on; setPinned(on); };
  const resting = () => (hovered.current ? 'happy' : restRef.current);

  const armIdle = useCallback(() => {
    later('idle', idleMs + Math.random() * 5000, () => {
      if (!pinnedRef.current && !hovered.current) put('sleepy');
    });
  }, [idleMs]);

  const show = useCallback((e: Emotion, ms?: number) => {
    pin(false);
    stop('back');
    put(e);
    if (ms) later('back', ms, () => put(resting()));
    armIdle();
  }, [armIdle, stop]);

  // Change the resting mood; switch now unless a short reaction is still playing.
  const setRest = useCallback((e: Emotion, enter?: Emotion) => {
    restRef.current = e;
    if (pinnedRef.current || held.current) return;
    if (enter) show(enter, 1400);
    else show(resting());
  }, [show]);

  // Something happened on the page: stay awake, and wake with a start if dozing.
  const wake = useCallback(() => {
    if (emoRef.current === 'sleepy' && !pinnedRef.current) show('surprised', 900);
    else armIdle();
  }, [show, armIdle]);

  const hold = useCallback((e: Emotion | 'auto') => {
    stop('back'); stop('idle');
    if (e === 'auto') { show(resting()); return; }
    pin(true);
    put(e);
  }, [show, stop]);

  const act = useCallback(() => {
    setActing(false);
    requestAnimationFrame(() => setActing(true));
    later('act', 1200, () => setActing(false));
  }, []);

  useEffect(() => {
    const t = timers.current;
    armIdle();
    return () => Object.values(t).forEach(id => window.clearTimeout(id));
  }, [armIdle]);

  useEffect(() => {
    const on = (e: Event) => hold((e as CustomEvent<Emotion | 'auto'>).detail);
    crewBus.addEventListener('mood', on);
    return () => crewBus.removeEventListener('mood', on);
  }, [hold]);

  const onTap = (): boolean => {
    const now = performance.now();
    clicks.current = [...clicks.current.filter(t => now - t < 1600), now];
    if (clicks.current.length >= 5) { clicks.current = []; show('surprised', 1500); return false; }
    show('excited', 1700);
    act();
    return true;
  };

  const handlers = {
    onPointerEnter: () => {
      hovered.current = true;
      if (pinnedRef.current) return;
      if (emoRef.current === 'sleepy') show('surprised', 900);
      else if (emoRef.current === 'calm' || emoRef.current === 'sad') show('happy');
    },
    onPointerLeave: () => {
      hovered.current = false;
      stop('press');
      if (pinnedRef.current) return;
      if (sadOnLeave) show('sad', 1800);
      else show(resting());
    },
    onPointerDown: () => {
      held.current = false;
      later('press', 550, () => { held.current = true; show('love'); stop('back'); });
    },
  };

  // Call on pointer up: a long press ends in love, a short one is a tap.
  const release = (): boolean => {
    stop('press');
    if (held.current) { held.current = false; show('love', 2200); return false; }
    return onTap();
  };

  return { emo, acting, pinned, hold, show, setRest, wake, act, onTap, release, held, stop, handlers };
}

export type Particle = { id: number; text: string; color: string; x: number; dx: number; rot: number; size: number };
let pid = 0;

// Little bursts of each mascot's own particles (sparks, +1, petals...).
export function useBurst(m: MascotMeta, count = 7) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const burst = useCallback(() => {
    const batch = Array.from({ length: count }, (_, i) => ({
      id: ++pid,
      text: m.particles[i % m.particles.length],
      color: m.particleColors[i % m.particleColors.length],
      x: 30 + Math.random() * 40,
      dx: (Math.random() - 0.5) * 140,
      rot: (Math.random() - 0.5) * 60,
      size: 14 + Math.random() * 12,
    }));
    setParticles(p => [...p, ...batch]);
  }, [m, count]);
  const done = useCallback((id: number) => setParticles(list => list.filter(x => x.id !== id)), []);
  return { particles, burst, done };
}
