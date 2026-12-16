import { useEffect, useState } from 'react';
import { ArrowLeft, Mail } from 'lucide-react';
import logo from '../assets/logo.webp';
import { Mascot, Particles } from '../mascots/Mascots';
import { MASCOTS } from '../mascots/crew';
import { useBurst, useMascotBrain } from '../mascots/brain';
import { contact } from '../quick/content';
import { HOME_URL } from '../viewMode';
import '../quick/quick.css';
import './soon.css';

// The companion the visitor picked on the main site, or Sevi.
const chosen = () => {
  let id: string | null = null;
  try { id = localStorage.getItem('soul3-companion'); } catch { /* storage unavailable */ }
  return MASCOTS.find(m => m.id === id) ?? MASCOTS[0];
};

export default function ComingSoon() {
  const [m] = useState(chosen);
  const brain = useMascotBrain({ idleMs: 20000, sadOnLeave: false });
  const { particles, burst, done } = useBurst(m, 5);

  useEffect(() => { document.title = 'Coming soon · The SOUL3 Experience'; }, []);

  return (
    <main className="q-root cs">
      <header className="cs-top q-wrap">
        <a href={HOME_URL} aria-label="SOUL3 home"><img src={logo} alt="SOUL3" /></a>
        <a href={HOME_URL} className="cs-back q-ui"><ArrowLeft size={16} /> Back to the site</a>
      </header>

      <section className="cs-copy q-wrap">
        <h1>Coming soon.</h1>
        <p className="q-ui">The SOUL3 Experience is the story of the long road back, and the people who walk it with you. We are still making it.</p>
        <a className="q-btn q-btn-primary" href={`mailto:${contact.email}?subject=${encodeURIComponent('Tell me when the SOUL3 Experience opens')}`}><Mail size={16} /> Tell me when it opens</a>
      </section>

      <div className="cs-horizon">
        <div className="cs-sun" aria-hidden="true" />
        <button
          type="button"
          className="cs-mascot"
          aria-label={`Say hello to ${m.name}`}
          {...brain.handlers}
          onPointerUp={() => { if (brain.release()) burst(); }}
          onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (brain.onTap()) burst(); } }}
        >
          <Mascot id={m.id} emotion={brain.emo} acting={brain.acting} />
          <Particles list={particles} done={done} />
        </button>
      </div>
    </main>
  );
}
