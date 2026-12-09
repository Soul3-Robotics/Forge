import { useEffect, useRef, useState, type ReactNode } from 'react';
import './mascots.css';

// The SOUL3 crew: six brand mascots drawn in SVG.
// Every mascot shares one face and one set of seven emotions, so the family reads as one system.
// Eyes follow the pointer; emotions are driven by useMascotBrain (hover, click, hold, leave, idle).

import { MASCOTS, PAL, type Emotion, type MascotId } from './crew';
import type { Particle } from './brain';

const { INK, TEAL, TEAL_D, TEAL_M, MINT, MINT_2, GOLD, GOLD_D, PAPER, CORAL } = PAL;

/* ---------------------------------------------------------------- face */

const heart = (x: number, y: number, s = 1) =>
  `M${x} ${y + 5 * s} C${x - 9 * s} ${y - 2 * s} ${x - 6 * s} ${y - 10 * s} ${x} ${y - 4 * s} C${x + 6 * s} ${y - 10 * s} ${x + 9 * s} ${y - 2 * s} ${x} ${y + 5 * s} Z`;

function Eye({ emo, side, gap, ink }: { emo: Emotion; side: -1 | 1; gap: number; ink: string }) {
  const x = side * gap;
  const stroke = { fill: 'none', stroke: ink, strokeWidth: 3.2, strokeLinecap: 'round' as const };
  switch (emo) {
    case 'happy':
      return <path d={`M${x - 6} 1 Q${x} -7 ${x + 6} 1`} {...stroke} />;
    case 'sleepy':
      return <path d={`M${x - 6} -1 Q${x} 4 ${x + 6} -1`} {...stroke} />;
    case 'love':
      return <path className="mz-heart-eye" d={heart(x, 0, 1.05)} fill={CORAL} />;
    case 'surprised':
      return (
        <g className="mz-blink">
          <circle cx={x} cy={0} r={8} fill={PAPER} stroke={ink} strokeWidth={2.2} />
          <g className="mz-pupil"><circle cx={x} cy={0} r={3.4} fill={ink} /></g>
        </g>
      );
    case 'excited':
      return (
        <g className="mz-blink">
          <ellipse cx={x} cy={0} rx={6.6} ry={8.6} fill={ink} />
          <circle cx={x + 2.2} cy={-3.2} r={2.6} fill={PAPER} />
          <circle cx={x - 2} cy={3.2} r={1.3} fill={PAPER} />
        </g>
      );
    case 'sad':
      return (
        <g className="mz-blink">
          <ellipse cx={x} cy={1.5} rx={5.4} ry={6.2} fill={ink} />
          <circle cx={x + 1.6} cy={-1} r={1.7} fill={PAPER} />
        </g>
      );
    default:
      return (
        <g className="mz-blink">
          <ellipse cx={x} cy={0} rx={5.6} ry={7.2} fill={ink} />
          <circle cx={x + 1.8} cy={-2.6} r={1.9} fill={PAPER} />
        </g>
      );
  }
}

function Brows({ emo, gap, ink }: { emo: Emotion; gap: number; ink: string }) {
  const p = { fill: 'none', stroke: ink, strokeWidth: 2.6, strokeLinecap: 'round' as const };
  if (emo === 'sad') {
    return (
      <g>
        <path d={`M${-gap - 6} -11 L${-gap + 5} -15.5`} {...p} />
        <path d={`M${gap + 6} -11 L${gap - 5} -15.5`} {...p} />
      </g>
    );
  }
  if (emo === 'surprised') {
    return (
      <g>
        <path d={`M${-gap - 6} -15 Q${-gap} -20 ${-gap + 6} -15`} {...p} />
        <path d={`M${gap - 6} -15 Q${gap} -20 ${gap + 6} -15`} {...p} />
      </g>
    );
  }
  return null;
}

function Mouth({ emo, ink }: { emo: Emotion; ink: string }) {
  const line = { fill: 'none', stroke: ink, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (emo) {
    case 'happy':
      return (
        <g>
          <path d="M-8 -1 Q0 10 8 -1 Z" fill={ink} stroke={ink} strokeWidth={1.5} strokeLinejoin="round" />
          <ellipse cx={0} cy={3.2} rx={3.4} ry={1.5} fill={CORAL} />
        </g>
      );
    case 'excited':
      return (
        <g className="mz-mouth-chatter">
          <path d="M-10 -2 Q0 14 10 -2 Z" fill={ink} stroke={ink} strokeWidth={1.5} strokeLinejoin="round" />
          <ellipse cx={0} cy={4.4} rx={4.4} ry={2} fill={CORAL} />
        </g>
      );
    case 'surprised':
      return <ellipse cx={0} cy={2} rx={4} ry={5.4} fill={ink} />;
    case 'sad':
      return <path d="M-6 4 Q0 -2 6 4" {...line} />;
    case 'sleepy':
      return <ellipse className="mz-snore" cx={0} cy={2} rx={2.6} ry={2} fill={ink} />;
    case 'love':
      return <path d="M-7 0 Q-3.5 5 0 0.5 Q3.5 5 7 0" {...line} />;
    default:
      return <path d="M-5 0 Q0 4.5 5 0" {...line} />;
  }
}

const BLUSH: Record<Emotion, number> = { calm: 0.25, happy: 0.55, excited: 0.65, surprised: 0.2, sad: 0, sleepy: 0.3, love: 0.8 };

function Face({ emo, ink = INK, gap = 17 }: { emo: Emotion; ink?: string; gap?: number }) {
  return (
    <g className="mz-look">
      <g key={emo} className="mz-face-pop">
        <g className="mz-cheeks" opacity={BLUSH[emo]}>
          <ellipse cx={-gap - 6} cy={8} rx={5} ry={3} fill={CORAL} />
          <ellipse cx={gap + 6} cy={8} rx={5} ry={3} fill={CORAL} />
        </g>
        <g className="mz-eyes">
          <Eye emo={emo} side={-1} gap={gap} ink={ink} />
          <Eye emo={emo} side={1} gap={gap} ink={ink} />
        </g>
        <Brows emo={emo} gap={gap} ink={ink} />
        <g transform="translate(0 11)"><Mouth emo={emo} ink={ink} /></g>
        {emo === 'sad' && (
          <path className="mz-tear" d={`M${-gap - 3} 7 C${-gap - 0.5} 11 ${-gap} 13 ${-gap - 3} 14.5 C${-gap - 6} 13 ${-gap - 5.5} 11 ${-gap - 3} 7 Z`} fill="#5fb7da" />
        )}
      </g>
    </g>
  );
}

/* Floating emotion effects (Zzz, hearts, sparkles...) placed near each mascot's head. */
const STAR = 'M0 -6 L1.6 -1.6 L6 0 L1.6 1.6 L0 6 L-1.6 1.6 L-6 0 L-1.6 -1.6 Z';

function Fx({ emo, x, y, color }: { emo: Emotion; x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`} className="mz-fx" fill={color}>
      {emo === 'sleepy' && [0, 1, 2].map(i => (
        <text key={i} className="fx-z" x={i * 9} y={-i * 11} fontSize={15 + i * 4} style={{ animationDelay: `${i * 0.7}s` }}>z</text>
      ))}
      {emo === 'love' && [0, 1, 2].map(i => (
        <path key={i} className="fx-heart" d={heart(i * 9 - 6, 0, 0.8 + i * 0.15)} fill={CORAL} style={{ animationDelay: `${i * 0.5}s` }} />
      ))}
      {emo === 'surprised' && <text className="fx-bang" x={0} y={0} fontSize={26}>!</text>}
      {emo === 'excited' && [[0, 0, 1], [16, 12, 0.7], [-8, 20, 0.6]].map(([sx, sy, s], i) => (
        <path key={i} className="fx-spark" d={STAR} fill={GOLD} transform={`translate(${sx} ${sy}) scale(${s})`} style={{ animationDelay: `${i * 0.2}s` }} />
      ))}
      {emo === 'happy' && [0, 1].map(i => (
        <text key={i} className="fx-note" x={i * 12} y={i * 6} fontSize={16} style={{ animationDelay: `${i * 0.9}s` }}>{i ? '♫' : '♪'}</text>
      ))}
      {emo === 'sad' && (
        <path className="fx-gloom" d="M-6 0 q4 -6 8 0 t8 0 t8 0" fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
      )}
    </g>
  );
}

/* --------------------------------------------------------------- bodies */

type BodyProps = { emo: Emotion };

// Two arm pivots, the right one mirrored, so one CSS animation drives both.
function Arms({ lx, rx, y, children }: { lx: number; rx: number; y: number; children: ReactNode }) {
  return (
    <>
      <g transform={`translate(${lx} ${y})`}><g className="mz-arm">{children}</g></g>
      <g transform={`translate(${rx} ${y}) scale(-1 1)`}><g className="mz-arm">{children}</g></g>
    </>
  );
}

// Sevi: the spark of seva. A living flame.
function Sevi({ emo }: BodyProps) {
  return (
    <>
      {[0, 1, 2, 3].map(i => (
        <circle key={i} className="sevi-ember" cx={78 + i * 15} cy={150} r={2.4 - (i % 2) * 0.8} fill={GOLD} style={{ animationDelay: `${i * 0.55}s` }} />
      ))}
      <g className="sevi-flame">
        <path className="sevi-outer" fill={TEAL} d="M100 20 C120 50 152 72 152 118 C152 151 128 174 100 174 C72 174 48 151 48 118 C48 92 64 80 72 60 C77 77 84 86 92 88 C87 64 91 40 100 20 Z" />
        <path className="sevi-inner" fill={MINT_2} d="M100 66 C113 90 132 104 132 128 C132 149 117 162 100 162 C83 162 68 149 68 128 C68 107 89 96 100 66 Z" />
        <path className="sevi-core" fill={GOLD} d="M100 82 C106 94 114 102 112 110 C110 117 90 117 88 110 C86 102 94 94 100 82 Z" opacity={0.9} />
      </g>
      <g transform="translate(100 134)"><Face emo={emo} ink={INK} gap={15} /></g>
    </>
  );
}

// Bodhi: neuro-rehab. Every rep lights a new connection.
function Bodhi({ emo }: BodyProps) {
  const lobes: [number, number, number][] = [[70, 98, 30], [100, 82, 34], [130, 98, 30], [62, 128, 26], [138, 128, 26], [100, 132, 38]];
  const nodes: [number, number][] = [[66, 82], [86, 62], [112, 60], [134, 80], [148, 112], [52, 112]];
  return (
    <>
      <ellipse cx={84} cy={176} rx={12} ry={6} fill={TEAL} />
      <ellipse cx={116} cy={176} rx={12} ry={6} fill={TEAL} />
      <rect x={80} y={160} width={8} height={14} rx={4} fill={TEAL} />
      <rect x={112} y={160} width={8} height={14} rx={4} fill={TEAL} />
      <Arms lx={50} rx={150} y={140}>
        <path d="M0 0 L0 18" stroke={TEAL} strokeWidth={6} strokeLinecap="round" />
        <circle cx={0} cy={20} r={5} fill={TEAL} />
      </Arms>
      <g className="bodhi-head">
        {lobes.map(([cx, cy, r], i) => <circle key={`o${i}`} cx={cx} cy={cy} r={r} fill={TEAL} stroke={TEAL} strokeWidth={8} />)}
        {lobes.map(([cx, cy, r], i) => <circle key={`f${i}`} className="bodhi-fill" cx={cx} cy={cy} r={r} fill={MINT} />)}
        <g className="bodhi-folds" fill="none" stroke={TEAL} strokeWidth={3} strokeLinecap="round" opacity={0.55}>
          <path d="M100 52 Q93 68 100 86" />
          <path d="M60 92 q10 -10 20 0" />
          <path d="M120 88 q10 -10 20 0" />
          <path d="M44 124 q7 -7 14 0" />
          <path d="M142 124 q7 -7 14 0" />
        </g>
        <path className="bodhi-net" d="M52 112 L66 82 L86 62 L112 60 L134 80 L148 112" fill="none" stroke={GOLD_D} strokeWidth={1.8} strokeDasharray="4 5" />
        {nodes.map(([cx, cy], i) => (
          <circle key={i} className="bodhi-node" cx={cx} cy={cy} r={4} fill={GOLD} stroke={GOLD_D} strokeWidth={1.2} style={{ animationDelay: `${i * 0.25}s` }} />
        ))}
      </g>
      <g className="bodhi-zap" fill="none" stroke={GOLD} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
        <path d="M58 40 L66 52 L58 54 L68 68" />
        <path d="M142 40 L134 52 L142 54 L132 68" />
        <path d="M100 18 L96 32 L104 32 L98 46" />
      </g>
      <g transform="translate(100 130)"><Face emo={emo} ink={INK} gap={17} /></g>
    </>
  );
}

// Flexi: physiotherapy. Never skips stretch day.
function Flexi({ emo }: BodyProps) {
  return (
    <>
      <g className="flexi-legs" stroke={GOLD_D} strokeWidth={7} strokeLinecap="round">
        <path d="M84 160 L82 178" />
        <path d="M116 160 L118 178" />
      </g>
      <ellipse cx={78} cy={181} rx={11} ry={6} fill={TEAL} />
      <ellipse cx={122} cy={181} rx={11} ry={6} fill={TEAL} />
      <g className="flexi-tails">
        <path className="flexi-tail" d="M144 96 L166 88 L160 102 Z" fill={TEAL} />
        <path className="flexi-tail flexi-tail-2" d="M146 100 L168 108 L156 114 Z" fill={TEAL_M} />
      </g>
      <circle cx={100} cy={116} r={50} fill={GOLD} />
      <path d="M56 92 Q100 80 144 92 L148.5 104 Q100 92 51.5 104 Z" fill={TEAL} />
      <path d="M68 90 Q100 83 132 90" fill="none" stroke={MINT} strokeWidth={2} strokeLinecap="round" opacity={0.7} />
      <Arms lx={56} rx={144} y={126}>
        <path d="M0 0 L0 30" stroke={GOLD_D} strokeWidth={7} strokeLinecap="round" />
        <circle cx={0} cy={33} r={7.5} fill={GOLD_D} />
      </Arms>
      <g transform="translate(100 124)"><Face emo={emo} ink={INK} gap={17} /></g>
    </>
  );
}

// Calma: mental health. Breathes in for four, out for four.
function Calma({ emo }: BodyProps) {
  const puffs: [number, number, number][] = [[62, 120, 28], [96, 98, 36], [134, 110, 30], [152, 136, 20], [48, 138, 18]];
  return (
    <>
      <g className="calma-rainbow" fill="none" strokeWidth={8} strokeLinecap="round">
        <path d="M8 150 A92 92 0 0 1 192 150" stroke={GOLD} />
        <path d="M16 150 A84 84 0 0 1 184 150" stroke={MINT_2} />
        <path d="M24 150 A76 76 0 0 1 176 150" stroke={TEAL} />
      </g>
      <g className="calma-rain" stroke="#5fb7da" strokeWidth={3} strokeLinecap="round">
        {[64, 84, 104, 124, 144].map((x, i) => (
          <path key={x} className="calma-drop" d={`M${x} 166 l-3 9`} style={{ animationDelay: `${i * 0.17}s` }} />
        ))}
      </g>
      <g className="calma-cloud">
        {puffs.map(([cx, cy, r], i) => <circle key={`o${i}`} cx={cx} cy={cy} r={r} fill={TEAL} stroke={TEAL} strokeWidth={8} />)}
        <rect x={46} y={120} width={110} height={36} rx={18} fill={TEAL} stroke={TEAL} strokeWidth={8} />
        {puffs.map(([cx, cy, r], i) => <circle key={`f${i}`} className="calma-fill" cx={cx} cy={cy} r={r} fill={PAPER} />)}
        <rect className="calma-fill" x={46} y={120} width={110} height={36} rx={18} fill={PAPER} />
        <path d="M80 82 q12 -10 26 -4" fill="none" stroke={MINT} strokeWidth={4} strokeLinecap="round" />
        <g transform="translate(100 128)"><Face emo={emo} ink={INK} gap={17} /></g>
      </g>
    </>
  );
}

// Exo: the exoskeleton. Does the heavy lifting and counts every rep.
function Exo({ emo }: BodyProps) {
  return (
    <>
      <g transform="translate(100 46)">
        <g className="exo-antenna">
          <path d="M0 0 L0 -16" stroke={TEAL_M} strokeWidth={3.5} strokeLinecap="round" />
          <circle className="exo-bulb" cx={0} cy={-21} r={6} fill={GOLD} />
        </g>
      </g>
      <rect x={74} y={166} width={22} height={12} rx={5} fill={TEAL_M} />
      <rect x={104} y={166} width={22} height={12} rx={5} fill={TEAL_M} />
      <rect x={92} y={116} width={16} height={10} fill={TEAL_M} />
      <rect x={68} y={124} width={64} height={44} rx={14} fill={TEAL} />
      <rect x={80} y={143} width={40} height={9} rx={4.5} fill={TEAL_D} />
      <rect className="exo-bar" x={80} y={143} width={40} height={9} rx={4.5} fill={GOLD} />
      <circle cx={88} cy={134} r={2.5} fill={MINT} />
      <circle cx={96} cy={134} r={2.5} fill={GOLD} />
      <Arms lx={68} rx={132} y={134}>
        <path d="M0 0 L0 18" stroke={TEAL_M} strokeWidth={7} strokeLinecap="round" />
        <g transform="translate(0 18)">
          <g className="exo-fore">
            <path d="M0 0 L0 15" stroke={TEAL_M} strokeWidth={6} strokeLinecap="round" />
            <circle cx={0} cy={19} r={6.5} fill={TEAL} stroke={TEAL_M} strokeWidth={2} />
          </g>
          <circle cx={0} cy={0} r={4.5} fill={GOLD} />
        </g>
        <circle cx={0} cy={0} r={5.5} fill={GOLD} />
      </Arms>
      <g className="exo-head">
        <rect x={54} y={44} width={92} height={74} rx={22} fill={TEAL} />
        <circle cx={54} cy={81} r={7} fill={GOLD} />
        <circle cx={146} cy={81} r={7} fill={GOLD} />
        <rect className="exo-screen" x={64} y={54} width={72} height={54} rx={14} fill={TEAL_D} />
        <g className="exo-face" transform="translate(100 80) scale(0.86)"><Face emo={emo} ink={MINT} gap={17} /></g>
        <path d="M70 60 q6 -3 12 -2" fill="none" stroke={MINT} strokeWidth={2.5} strokeLinecap="round" opacity={0.35} />
      </g>
    </>
  );
}

// Ankur (Hindi for sprout): recovery. Grows a little every day.
function Ankur({ emo }: BodyProps) {
  return (
    <>
      <g className="ankur-plant">
        <path d="M100 116 C97 100 104 84 100 64" fill="none" stroke={TEAL} strokeWidth={5} strokeLinecap="round" />
        <g transform="translate(100 84)">
          <g className="ankur-leaf-l">
            <path d="M0 0 C-16 -14 -34 -10 -42 0 C-32 12 -12 12 0 0 Z" fill={MINT} stroke={TEAL} strokeWidth={2.5} strokeLinejoin="round" />
            <path d="M-4 0 L-32 0" stroke={TEAL} strokeWidth={1.6} strokeLinecap="round" opacity={0.6} />
          </g>
        </g>
        <g transform="translate(101 74)">
          <g className="ankur-leaf-r">
            <path d="M0 0 C16 -16 36 -12 44 -2 C34 12 12 12 0 0 Z" fill={MINT_2} stroke={TEAL} strokeWidth={2.5} strokeLinejoin="round" />
            <path d="M4 -1 L34 -2" stroke={TEAL} strokeWidth={1.6} strokeLinecap="round" opacity={0.6} />
          </g>
        </g>
        <g transform="translate(100 60)">
          <g className="ankur-flower">
            {[0, 72, 144, 216, 288].map(a => (
              <circle key={a} cx={Math.sin((a * Math.PI) / 180) * 9} cy={-Math.cos((a * Math.PI) / 180) * 9} r={7} fill={GOLD} stroke={GOLD_D} strokeWidth={1.5} />
            ))}
            <circle cx={0} cy={0} r={5.5} fill={CORAL} />
          </g>
          <circle className="ankur-bud" cx={0} cy={2} r={5} fill={MINT_2} stroke={TEAL} strokeWidth={2} />
        </g>
      </g>
      <ellipse cx={100} cy={116} rx={42} ry={6} fill="#5a4022" />
      <path d="M60 124 L140 124 L131 178 Q129 184 123 184 L77 184 Q71 184 69 178 Z" fill={GOLD} />
      <rect x={52} y={112} width={96} height={16} rx={6} fill={GOLD_D} />
      <path d="M64 136 L136 136" stroke={TEAL} strokeWidth={4} opacity={0.85} />
      <g transform="translate(100 155)"><Face emo={emo} ink={INK} gap={16} /></g>
    </>
  );
}

const BODIES: Record<MascotId, (p: BodyProps) => ReactNode> = { sevi: Sevi, bodhi: Bodhi, flexi: Flexi, calma: Calma, exo: Exo, ankur: Ankur };

/* --------------------------------------------------------------- figure */

// Writes --gx / --gy (-1..1) on the svg so eyes look at the pointer without re-rendering React.
// Kept cheap: the svg's position is measured only after a scroll or resize, values are rounded
// so tiny pointer moves cost nothing, and mascots that are off screen pause (data-off).
function useGaze(ref: React.RefObject<SVGSVGElement | null>, pinnedToScreen: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0, px = 0, py = 0, gx = '', gy = '', visible = true;
    let rect: DOMRect | null = null;
    const apply = () => {
      raf = 0;
      if (!visible) return;
      const r = rect ?? (rect = el.getBoundingClientRect());
      const dx = px - (r.left + r.width / 2);
      const dy = py - (r.top + r.height * 0.55);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / (r.width * 0.8));
      const nx = (Math.round((dx / d) * k * 20) / 20).toFixed(2);
      const ny = (Math.round((dy / d) * k * 20) / 20).toFixed(2);
      if (nx !== gx) { gx = nx; el.style.setProperty('--gx', nx); }
      if (ny !== gy) { gy = ny; el.style.setProperty('--gy', ny); }
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const onMove = (e: PointerEvent) => { px = e.clientX; py = e.clientY; if (visible) queue(); };
    const stale = () => { rect = null; };
    // When someone types in a form field, look at that field.
    const onFocus = (e: FocusEvent) => {
      const t = e.target as HTMLElement | null;
      if (!t || !t.matches?.('input, textarea, select')) return;
      const r = t.getBoundingClientRect();
      px = r.left + Math.min(r.width, 120); py = r.top + r.height / 2;
      rect = null;
      queue();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      rect = null;
      el.toggleAttribute('data-off', !visible);
    });
    io.observe(el);
    window.addEventListener('pointermove', onMove, { passive: true });
    if (!pinnedToScreen) window.addEventListener('scroll', stale, { passive: true });
    window.addEventListener('resize', stale);
    window.addEventListener('focusin', onFocus);
    return () => {
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', stale);
      window.removeEventListener('resize', stale);
      window.removeEventListener('focusin', onFocus);
      cancelAnimationFrame(raf);
    };
  }, [ref, pinnedToScreen]);
}

// `docked`: the mascot sits in a fixed spot on screen, so scrolling never moves it.
export function Mascot({ id, emotion, acting = false, className, docked = false }: { id: MascotId; emotion: Emotion; acting?: boolean; className?: string; docked?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const [blinkDelay] = useState(() => `${(Math.random() * 3).toFixed(2)}s`);
  useGaze(ref, docked);
  const m = MASCOTS.find(x => x.id === id)!;
  const Body = BODIES[id];
  return (
    <svg
      ref={ref}
      viewBox="0 0 200 200"
      className={`mz mz-${id} ${className ?? ''}`}
      data-emo={emotion}
      data-act={acting ? '' : undefined}
      style={{ ['--bd' as string]: blinkDelay }}
      role="img"
      aria-label={`${m.name}, feeling ${emotion}`}
    >
      <ellipse className="mz-shadow" cx={100} cy={m.shadowY} rx={44} ry={6} fill={m.dark ? '#000' : INK} opacity={m.dark ? 0.35 : 0.12} />
      <g className="mz-bob">
        <g className="mz-act"><Body emo={emotion} /></g>
      </g>
      <Fx emo={emotion} x={m.fx[0]} y={m.fx[1]} color={m.dark ? PAPER : INK} />
    </svg>
  );
}


// Renders a useBurst() particle list inside a positioned parent.
export function Particles({ list, done }: { list: Particle[]; done: (id: number) => void }) {
  return (
    <>
      {list.map(p => (
        <span
          key={p.id}
          className="mz-particle"
          style={{ left: `${p.x}%`, color: p.color, fontSize: p.size, ['--dx' as string]: `${p.dx}px`, ['--rot' as string]: `${p.rot}deg` }}
          onAnimationEnd={() => done(p.id)}
        >{p.text}</span>
      ))}
    </>
  );
}
