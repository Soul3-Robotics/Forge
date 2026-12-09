import { useState } from 'react';
import { Mascot, Particles } from './Mascots';
import { EMOTIONS, MASCOTS, type Emotion, type MascotMeta } from './crew';
import { setCrewMood, useBurst, useMascotBrain } from './brain';
import '../quick/quick.css';

const MOOD_LABEL: Record<Emotion, string> = {
  calm: 'Calm', happy: 'Happy', excited: 'Excited', surprised: 'Surprised', sad: 'Sad', sleepy: 'Sleepy', love: 'In love',
};

function MascotCard({ m }: { m: MascotMeta }) {
  const brain = useMascotBrain();
  const { particles, burst, done } = useBurst(m);
  const release = () => { if (brain.release()) burst(); };

  return (
    <article className="mz-card q-reveal q-in">
      <div
        className={`mz-stage ${m.dark ? 'mz-stage-dark' : ''}`}
        style={{ background: m.stage }}
        role="button"
        tabIndex={0}
        aria-label={`Play with ${m.name}`}
        {...brain.handlers}
        onPointerUp={release}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (brain.onTap()) burst(); } }}
      >
        <Mascot id={m.id} emotion={brain.emo} acting={brain.acting} className="mz-figure" />
        <Particles list={particles} done={done} />
        <span className={`mz-mood ${m.dark ? 'mz-mood-dark' : ''}`}>
          <i className={`mz-dot mz-dot-${brain.emo}`} />{MOOD_LABEL[brain.emo]}{brain.pinned ? ' · held' : ''}
        </span>
      </div>
      <div className="mz-meta">
        <div className="mz-title-row">
          <h3 className="mz-name">{m.name}</h3>
          <span className="q-kicker mz-role">{m.role}</span>
        </div>
        <p className="mz-line q-ui">{m.line}</p>
        <div className="mz-chips" role="group" aria-label={`Set ${m.name}'s emotion`}>
          {EMOTIONS.map(e => (
            <button
              key={e}
              type="button"
              className={`mz-chip q-ui ${brain.pinned && brain.emo === e ? 'is-on' : ''}`}
              onClick={() => brain.hold(e)}
            >{MOOD_LABEL[e]}</button>
          ))}
          {brain.pinned && <button type="button" className="mz-chip mz-chip-auto q-ui" onClick={() => brain.hold('auto')}>Let it be</button>}
        </div>
      </div>
    </article>
  );
}

const HOW = [
  ['Hover', 'they light up and watch you'],
  ['Click', 'signature move and a burst'],
  ['Press and hold', 'they fall in love'],
  ['Tap five times fast', 'they get startled'],
  ['Walk away', 'they miss you for a moment'],
  ['Leave them alone', 'they doze off'],
];

export default function MascotsPage() {
  const [crewMood, setMood] = useState<Emotion | 'auto'>('auto');
  const send = (emo: Emotion | 'auto') => { setMood(emo); setCrewMood(emo); };

  return (
    <main className="q-root mz-page">
      <header className="q-dark mz-hero">
        <div className="q-wrap">
          <p className="q-kicker">SOUL3 brand identity</p>
          <h1 className="mz-h1">Meet the crew.</h1>
          <p className="q-ui mz-sub">
            Six companions for the long road back. One for the spark of care and one for each part of a recovery:
            the body, the brain, the mind, the machine and the growth that follows.
          </p>
          <div className="mz-lineup" aria-hidden="true">
            {MASCOTS.map((m, i) => (
              <Mascot key={m.id} id={m.id} emotion={crewMood === 'auto' ? (['happy', 'calm', 'excited', 'calm', 'happy', 'love'] as Emotion[])[i] : crewMood} className="mz-lineup-item" />
            ))}
          </div>
          <div className="mz-crewbar">
            <span className="q-label mz-crewlabel">Make the whole crew feel</span>
            <div className="mz-chips">
              {EMOTIONS.map(e => (
                <button key={e} type="button" className={`mz-chip mz-chip-dark q-ui ${crewMood === e ? 'is-on' : ''}`} onClick={() => send(e)}>{MOOD_LABEL[e]}</button>
              ))}
              <button type="button" className={`mz-chip mz-chip-dark q-ui ${crewMood === 'auto' ? 'is-on' : ''}`} onClick={() => send('auto')}>Their own way</button>
            </div>
          </div>
        </div>
      </header>

      <section className="q-wrap mz-grid-wrap">
        <div className="mz-grid">
          {MASCOTS.map(m => <MascotCard key={m.id} m={m} />)}
        </div>
      </section>

      <section className="q-wrap mz-how">
        <p className="q-kicker">How to play</p>
        <ul className="mz-how-list q-ui">
          {HOW.map(([a, b]) => <li key={a}><strong>{a}</strong><span>{b}</span></li>)}
        </ul>
      </section>
    </main>
  );
}
