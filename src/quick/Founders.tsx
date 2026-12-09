import { ArrowUpRight } from 'lucide-react';
import { founders } from './content';
import mentor from '../assets/team/mentor.jpg';

// Team photos (src/assets/team/). Founder photos go here once supplied, keyed by id.
const FOUNDER_PHOTOS: Record<string, string | undefined> = { mentor };

const initials = (name: string) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

// Editorial portrait wall: three tall portraits, the middle one set lower, with names beneath.
export const Founders = () => (
  <section id="team" className="py-24 md:py-36 scroll-mt-16">
    <div className="q-wrap">
      <div className="q-reveal grid lg:grid-cols-[1fr_1fr] gap-6 lg:gap-20 items-end mb-14 md:mb-20">
        <div>
          <p className="q-kicker mb-5">{founders.kicker}</p>
          <h2 className="text-[34px] md:text-[46px] leading-[1.04] tracking-[-0.025em]">{founders.title[0]} <em className="text-[var(--q-teal)]">{founders.title[1]}</em></h2>
        </div>
        <p className="q-ui text-lg text-[var(--q-soft)] leading-relaxed max-w-md lg:justify-self-end">{founders.body}</p>
      </div>

      <ul className="grid grid-cols-3 gap-3 sm:gap-5 lg:gap-8">
        {founders.people.map((p, i) => {
          const photo = FOUNDER_PHOTOS[p.id];
          return (
            <li key={p.id} className={`q-reveal group ${i === 1 ? 'mt-10 sm:mt-16 lg:mt-24' : ''}`} style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className={`q-portrait relative aspect-[4/5] rounded-[16px] sm:rounded-[28px] overflow-hidden ${i === 0 ? 'bg-[#113d3b]' : i === 1 ? 'bg-[#e3a737]' : 'bg-[#14211f]'}`}>
                {photo ? (
                  <img src={photo} alt={p.name} loading="lazy" className="w-full h-full object-cover grayscale-[0.15] group-hover:grayscale-0 group-hover:scale-[1.03] transition duration-700" />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`q-num text-[40px] sm:text-[72px] md:text-[84px] leading-none ${i === 1 ? 'text-[#14211f]' : 'text-[#f4efe6]'} opacity-90`}>{p.placeholder ? `0${i + 1}` : initials(p.name)}</span>
                    {p.placeholder && <span className={`q-ui text-xs mt-3 ${i === 1 ? 'text-[#14211f]' : 'text-[#f4efe6]'} opacity-60`}>Photo coming soon</span>}
                  </div>
                )}
              </div>
              <div className="flex items-start justify-between gap-2 sm:gap-4 mt-3 sm:mt-5">
                <div>
                  <h3 className={`text-[15px] sm:text-[20px] md:text-[24px] leading-tight ${p.placeholder ? 'text-[var(--q-mute)]' : ''}`}>{p.name}</h3>
                  <p className="q-ui text-[8.5px] sm:text-[12px] uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[var(--q-gold)] mt-1 sm:mt-1.5 leading-snug">{p.role}</p>
                </div>
                {p.linkedin && (
                  <a href={p.linkedin} target="_blank" rel="noreferrer" aria-label={`${p.name} on LinkedIn`} className="shrink-0 w-7 h-7 sm:w-11 sm:h-11 rounded-full border border-[var(--q-line-2)] inline-flex items-center justify-center hover:bg-[var(--q-ink)] hover:text-[var(--q-bg)] transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
              <p className={`q-ui text-[11px] sm:text-[15px] leading-snug sm:leading-relaxed mt-2 sm:mt-3 max-w-xs ${p.placeholder ? 'text-[var(--q-mute)]' : 'text-[var(--q-soft)]'}`}>{p.bio}</p>
            </li>
          );
        })}
      </ul>

      <Mentor />
    </div>
  </section>
);

// Mentor strip: a wide row under the founders, portrait on the left, details on the right.
const Mentor = () => {
  const m = founders.mentor;
  const photo = FOUNDER_PHOTOS[m.id];
  return (
    <div className="q-reveal mt-14 md:mt-28 grid grid-cols-[96px_1fr] sm:grid-cols-[180px_1fr] md:grid-cols-[220px_1fr] gap-4 sm:gap-6 md:gap-10 items-center rounded-[20px] sm:rounded-[32px] p-3 sm:p-5 md:p-6 pr-4 sm:pr-6 md:pr-12 bg-[#fffdf8] border border-[var(--q-line)] shadow-[0_24px_60px_-36px_rgba(20,33,31,0.45)]">
      <div className="relative aspect-square rounded-[14px] sm:rounded-[24px] overflow-hidden bg-[#1f5a55]">
        {photo ? (
          <img src={photo} alt={m.name} loading="lazy" className="w-full h-full object-cover" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="q-num text-[32px] sm:text-[52px] leading-none text-[#f4efe6]">Dr</span>
            {m.placeholder && <span className="q-ui hidden sm:inline text-xs mt-2 text-[#f4efe6] opacity-60">Photo coming soon</span>}
          </div>
        )}
      </div>
      <div>
        <span className="q-ui inline-block text-[8.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[var(--q-gold)] border border-[var(--q-line-2)] rounded-full px-2 sm:px-3 py-0.5 sm:py-1">{m.title}</span>
        <h3 className={`text-[19px] sm:text-[24px] md:text-[30px] leading-tight mt-2 sm:mt-4 ${m.placeholder ? 'text-[var(--q-mute)]' : ''}`}>{m.name}</h3>
        <p className={`q-ui text-[9px] sm:text-[13px] uppercase tracking-[0.1em] sm:tracking-[0.14em] mt-1 sm:mt-1.5 ${m.placeholder ? 'text-[var(--q-mute)]' : 'text-[var(--q-teal)]'}`}>{m.specialty}</p>
        <p className={`q-ui text-[12px] sm:text-base md:text-[17px] leading-snug sm:leading-relaxed mt-2 sm:mt-4 max-w-2xl ${m.placeholder ? 'text-[var(--q-mute)]' : 'text-[var(--q-soft)]'}`}>{m.bio}</p>
        {m.linkedin && (
          <a href={m.linkedin} target="_blank" rel="noreferrer" className="q-ui inline-flex items-center gap-2 mt-5 text-sm text-[var(--q-ink)] hover:text-[var(--q-teal)]">View profile <ArrowUpRight className="w-4 h-4" /></a>
        )}
      </div>
    </div>
  );
};
