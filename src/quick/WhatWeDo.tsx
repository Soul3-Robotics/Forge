import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import brandMark from '../assets/brand-mark.webp';
import exoCloseup from '../assets/exo-closeup.jpg';
import exoBuild from '../assets/exo-build.jpg';
import hand from '../assets/hand.webp';
import { services } from './content';

const CREAM = '#f4efe6';
const GOLD = '#e8b04a';
const MINT = '#7ce4d4';
// Share icons sit on the cream section, so they use the deeper light-theme tones.
const TEAL = '#1f8f86';
const AMBER = '#c0841a';
const INK = '#14211f';
const SERIF = 'Newsreader, Georgia, serif';

// Tablet game: the balloon rises with each knee bend and flies through the hoops as they scroll past.
const HOOPS = [60, 220, 380, 540, 700];
const GameArt = () => (
  <svg viewBox="0 0 480 300" className="w-full h-auto block" aria-label="A therapy game on a tablet. Each arm bend lifts a balloon through a hoop.">
    <defs><clipPath id="q-screen"><rect x="14" y="14" width="452" height="272" rx="18" /></clipPath></defs>
    <rect width="480" height="300" rx="30" fill="#0c1c1b" stroke={CREAM} strokeOpacity="0.18" />
    <g clipPath="url(#q-screen)">
      <rect x="14" y="14" width="452" height="272" fill="#1e5a55" />
      <circle cx="390" cy="74" r="26" fill={GOLD} opacity="0.85" />
      <g className="q-scroll-slow">
        {[0, 480].map(o => <path key={o} transform={`translate(${o} 0)`} d="M0 230 C80 190 150 215 240 196 S400 200 480 214 V300 H0 Z" fill="#256660" />)}
      </g>
      <g className="q-scroll-cloud" fill={CREAM} opacity="0.16">
        {[0, 480].map(o => <g key={o} transform={`translate(${o} 0)`}><rect x="60" y="60" width="70" height="16" rx="8" /><rect x="280" y="96" width="54" height="12" rx="6" /></g>)}
      </g>
      <g className="q-scroll-fast">
        {[0, 480].map(o => <path key={o} transform={`translate(${o} 0)`} d="M0 256 C90 236 170 262 260 246 S410 240 480 252 V300 H0 Z" fill="#2f7670" />)}
      </g>
      {/* hoops: back half, then balloon, then front half */}
      <g className="q-hoops">
        {HOOPS.map(x => <path key={x} d={`M${x} 64 A11 30 0 0 0 ${x} 124`} fill="none" stroke={GOLD} strokeOpacity="0.55" strokeWidth="5" />)}
      </g>
      <g className="q-balloon">
        <line x1="132" y1="0" x2="138" y2="22" stroke={CREAM} strokeWidth="1.5" />
        <line x1="148" y1="0" x2="142" y2="22" stroke={CREAM} strokeWidth="1.5" />
        <rect x="134" y="20" width="12" height="9" rx="2" fill={GOLD} />
        <circle cx="140" cy="-14" r="22" fill={CREAM} />
        <path d="M133 -35 Q140 -14 133 6 M147 -35 Q140 -14 147 6" fill="none" stroke={GOLD} strokeWidth="3" />
      </g>
      <g className="q-hoops">
        {HOOPS.map(x => <path key={x} d={`M${x} 64 A11 30 0 0 1 ${x} 124`} fill="none" stroke={GOLD} strokeWidth="5" />)}
      </g>
      {/* HUD */}
      <rect x="30" y="30" width="92" height="28" rx="14" fill="rgba(12,28,27,0.55)" />
      <text x="76" y="49" textAnchor="middle" fill={CREAM} fontSize="13" fontFamily={SERIF}>{services.game.hud[0]}</text>
      <rect x="30" y="236" width="10" height="36" rx="5" fill="rgba(12,28,27,0.55)" />
      <rect className="q-knee-bar" x="30" y="236" width="10" height="36" rx="5" fill={MINT} />
      <text x="48" y="268" fill={CREAM} fontSize="12" fontFamily={SERIF}>{services.game.hud[1]}</text>
    </g>
  </svg>
);

// Small visuals for each stop on the data path.
const NodeArt = ({ id }: { id: string }) => {
  if (id === 'device') return (
    <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden>
      <rect x="14" y="20" width="52" height="40" rx="12" fill="none" stroke={TEAL} strokeWidth="2.5" />
      <path className="q-zap" d="M22 40 H32 L36 30 L42 50 L46 40 H58" fill="none" stroke={AMBER} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  if (id === 'soul3') return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg viewBox="0 0 80 80" className="absolute inset-0 w-full h-full q-hub" aria-hidden>
        <circle cx="40" cy="40" r="36" fill="none" stroke={AMBER} strokeWidth="2" strokeDasharray="6 6" />
      </svg>
      <span className="w-[70%] h-[70%] rounded-full bg-[#fffdf8] border border-[var(--q-line)] flex items-center justify-center">
        <img src={brandMark} alt="" className="w-[62%] h-[62%] object-contain" />
      </span>
    </div>
  );
  if (id === 'physio') return (
    <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden>
      <rect x="6" y="14" width="68" height="46" rx="6" fill="none" stroke={TEAL} strokeWidth="2.5" />
      <path d="M30 60 L26 70 H54 L50 60" fill="none" stroke={TEAL} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M14 50 L26 40 L36 44 L50 28 L66 22" fill="none" stroke={AMBER} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="66" cy="22" r="3" fill={AMBER} />
    </svg>
  );
  return (
    <svg viewBox="0 0 80 80" className="w-full h-full" aria-hidden>
      <rect x="22" y="6" width="36" height="68" rx="9" fill="none" stroke={TEAL} strokeWidth="2.5" />
      <circle cx="40" cy="32" r="10" fill="none" stroke={INK} strokeOpacity="0.12" strokeWidth="4" />
      <circle cx="40" cy="32" r="10" fill="none" stroke={AMBER} strokeWidth="4" strokeDasharray="47 63" transform="rotate(-90 40 32)" strokeLinecap="round" />
      <rect x="30" y="50" width="20" height="4" rx="2" fill={INK} opacity="0.35" />
      <rect x="30" y="58" width="13" height="4" rx="2" fill={INK} opacity="0.2" />
    </svg>
  );
};

const Label = ({ text }: { text: string }) => (
  <p className="q-ui inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.2em] text-[var(--q-gold)]">
    <span className="h-px w-8 bg-[var(--q-gold)] opacity-60" /><span>{text}</span>
  </p>
);

const H3 = 'text-[30px] md:text-[40px] leading-[1.02] tracking-[-0.03em] mt-4';

// The user's edited photo: a hand holding a phone showing the SOUL3 app. Only the wrist edge fades out.
const PhoneInHand = () => (
  <img src={hand} alt="The SOUL3 app controlling the exoskeleton, with Manual, Sweep, Resist, EMG and Thermo modes" loading="lazy"
    className="q-hand-img mx-auto w-[280px] sm:w-[340px] lg:w-[400px] h-auto" />
);

type Feature = { name: string; line: string; next?: boolean };

// Photo beside a short list of features, open on the section background. `flip` puts the photo on the right.
const FeatureRow = ({ photo, alt, media, kicker, title, line, features, close, flip, heading }: {
  photo?: string; alt?: string; media?: ReactNode; kicker: string; title: string[]; line?: string;
  features: readonly Feature[]; close: string; flip?: boolean; heading?: boolean;
}) => {
  const Title = heading ? 'h2' : 'h3';
  return (
    <div className={`grid lg:grid-cols-12 gap-x-14 gap-y-10 items-center ${heading ? '' : 'mt-24 md:mt-32'}`}>
      <figure className={`q-reveal lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
        {media ?? <img src={photo} alt={alt} loading="lazy" className="w-full aspect-[10/7] object-cover rounded-[28px]" />}
      </figure>
      <div className={`q-reveal lg:col-span-6 ${flip ? 'lg:order-1' : ''}`} style={{ transitionDelay: '0.1s' }}>
        <Label text={kicker} />
        <Title className="text-[30px] md:text-[40px] leading-[1.02] tracking-[-0.03em] mt-4">
          {title[0]} <em className="text-[var(--q-gold)]">{title[1]}</em>
        </Title>
        {line && <p className="q-ui text-base md:text-[17px] text-[var(--q-soft)] mt-4 leading-relaxed max-w-lg">{line}</p>}
        <ul className="mt-8 border-t border-[var(--q-line-2)]">
          {features.map(f => (
            <li key={f.name} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6 py-4 md:py-5 border-b border-[var(--q-line-2)]">
              <span className="text-[19px] md:text-[21px] leading-tight flex items-center gap-3 flex-wrap">
                {f.name}
                {f.next && <span className="q-ui text-[10px] uppercase tracking-[0.16em] text-[var(--q-gold)] border border-[var(--q-gold)] rounded-full px-2 py-0.5">Coming next</span>}
              </span>
              <span className="q-ui text-[14px] text-[var(--q-soft)] sm:text-right sm:max-w-[220px]">{f.line}</span>
            </li>
          ))}
        </ul>
        <p className="mt-7 text-[17px] md:text-[19px] leading-snug italic text-[var(--q-gold)]">{close}</p>
      </div>
    </div>
  );
};

export const WhatWeDo = () => (
  <section id="care" className="q-light bg-[var(--q-bg)] border-t border-[var(--q-line)] py-20 md:py-28 scroll-mt-16 overflow-hidden">
    <div className="q-wrap">
      {/* The exoskeleton: photo left, features right */}
      <FeatureRow
        photo={exoCloseup}
        alt="Close up of the SOUL3 rehabilitation exoskeleton on a patient's arm"
        kicker={`${services.kicker} · ${services.device.kicker}`}
        title={services.device.title}
        line={services.device.line}
        features={services.device.features}
        close={services.device.close}
        heading
      />

      {/* What sets us apart: mirrored, photo right */}
      <FeatureRow
        photo={exoBuild}
        alt="A SOUL3 engineer testing the exoskeleton with EMG sensors on the arm"
        kicker={services.edge.kicker}
        title={services.edge.title}
        features={services.edge.features}
        close={services.edge.close}
        flip
      />

      {/* The app: phone in hand, photo side left again */}
      <FeatureRow
        media={<PhoneInHand />}
        kicker={services.app.kicker}
        title={services.app.title}
        line={services.app.line}
        features={services.app.features}
        close={services.app.close}
      />

      {/* 02 Play: tablet game */}
      <div className="grid lg:grid-cols-12 gap-x-10 gap-y-8 items-center mt-20 md:mt-28">
        <div className="q-reveal lg:col-span-5">
          <Label text="Play" />
          <h3 className={H3}>{services.game.title}</h3>
          <p className="q-ui text-base md:text-[17px] text-[var(--q-soft)] mt-4 max-w-sm leading-relaxed">{services.game.line}</p>
        </div>
        <div className="q-reveal lg:col-span-7"><GameArt /></div>
      </div>

      {/* 03 Share: device to SOUL3 to physio to the patient's app */}
      <div className="mt-20 md:mt-28">
        <div className="q-reveal grid lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <Label text="Share" />
            <h3 className={H3}>{services.share.title}</h3>
          </div>
          <p className="lg:col-span-4 lg:col-start-9 q-ui text-base md:text-[17px] text-[var(--q-soft)] leading-relaxed">{services.share.line}</p>
        </div>
        <ol className="q-reveal q-share mt-12 md:mt-16">
          {services.share.nodes.map((n, i) => (
            <li key={n.id} className="q-share-item">
              {i > 0 && <span className="q-pipe" aria-hidden><span style={{ animationDelay: `${i * 0.5}s` }} /></span>}
              <div className="q-share-node">
                <div className="q-share-icon"><div className={n.id === 'soul3' ? 'w-full h-full' : 'w-[92%] h-[92%]'}><NodeArt id={n.id} /></div></div>
                <div>
                  <p className="text-[18px] md:text-[19px] leading-tight">{n.name}</p>
                  <p className="q-ui text-[13px] md:text-[14px] text-[var(--q-mute)] mt-1">{n.line}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Close */}
      <div className="q-reveal mt-16 md:mt-24 pt-8 border-t border-[var(--q-line)] flex flex-col md:flex-row md:items-center justify-between gap-5">
        <p className="q-ui text-base text-[var(--q-soft)]">
          For {services.uses.map((u, i) => <span key={u}>{i ? (i === services.uses.length - 1 ? ' and ' : ', ') : ''}<span className="text-[var(--q-ink)]">{u.toLowerCase()}</span></span>)}. {services.partner}
        </p>
        <a href="#contact" className="q-ui group inline-flex items-center gap-2 text-[17px] text-[var(--q-gold)] border-b border-[var(--q-gold)] pb-1 shrink-0 self-start">
          Partner with us <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  </section>
);
