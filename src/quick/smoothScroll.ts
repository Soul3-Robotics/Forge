import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// Smooth scrolling for the main site. One shared Lenis instance so the header,
// menu and in-page links can all drive it. Skipped for visitors who prefer reduced motion.
// Sections already carry a 64px scroll margin, which Lenis adds on top of this.
const OFFSET = -24; // together they keep section tops clear of the floating navbar

let lenis: Lenis | null = null;

export const startSmoothScroll = () => {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  lenis = new Lenis({
    duration: 1.15,
    easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    anchors: { offset: OFFSET },
  });
  let raf = 0;
  const loop = (time: number) => { lenis?.raf(time); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); lenis?.destroy(); lenis = null; };
};

export const pauseScroll = (paused: boolean) => {
  if (!lenis) { document.body.style.overflow = paused ? 'hidden' : ''; return; }
  if (paused) lenis.stop(); else lenis.start();
};

// Scroll to an in-page target such as "#contact", smoothly when Lenis is running.
export const scrollToTarget = (href: string) => {
  const el = href === '#top' ? document.body : document.querySelector<HTMLElement>(href);
  if (!el) return;
  if (lenis) { lenis.start(); lenis.scrollTo(href === '#top' ? 0 : el, { offset: OFFSET }); }
  else el.scrollIntoView({ behavior: 'auto', block: 'start' });
  history.replaceState(null, '', href === '#top' ? window.location.pathname : href);
};
