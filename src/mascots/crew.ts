// SOUL3 crew data: names, copy, colours and emotions. Drawings live in Mascots.tsx.

export type Emotion = 'calm' | 'happy' | 'excited' | 'surprised' | 'sad' | 'sleepy' | 'love';
export const EMOTIONS: Emotion[] = ['calm', 'happy', 'excited', 'surprised', 'sad', 'sleepy', 'love'];
export type MascotId = 'sevi' | 'bodhi' | 'flexi' | 'calma' | 'exo' | 'ankur';

export const PAL = {
  INK: '#14211f', TEAL: '#1f8f86', TEAL_D: '#113d3b', TEAL_M: '#174a47', MINT: '#9fe8dc', MINT_2: '#7ce4d4',
  GOLD: '#e8b04a', GOLD_D: '#c0841a', PAPER: '#fffdf8', CORAL: '#e2604f',
};
const { TEAL, TEAL_D, TEAL_M, MINT_2, GOLD, GOLD_D, PAPER, CORAL } = PAL;

/* ------------------------------------------------------------- registry */

export interface MascotMeta {
  id: MascotId;
  name: string;
  role: string;
  line: string;
  stage: string;
  dark?: boolean;
  fx: [number, number];
  shadowY: number;
  particles: string[];
  particleColors: string[];
  hello: string; // the companion's first line
}

export const MASCOTS: MascotMeta[] = [
  {
    id: 'sevi', hello: "Hi, I'm Sevi! I'll glow along while you look around.", name: 'Sevi', role: 'The spark of care',
    line: 'Named for seva. Sevi glows brighter every time someone shows up for a session.',
    stage: TEAL_D, dark: true, fx: [146, 52], shadowY: 182,
    particles: ['✦', '✧', '•'], particleColors: [GOLD, MINT_2, PAPER],
  },
  {
    id: 'bodhi', hello: "Hi, I'm Bodhi! Let's make some new connections.", name: 'Bodhi', role: 'Neuro-rehab',
    line: 'A small brain with big ideas. Every rep lights up a brand new connection.',
    stage: '#f2ece1', fx: [158, 50], shadowY: 183,
    particles: ['✦', '◆', '+'], particleColors: [GOLD_D, TEAL, GOLD],
  },
  {
    id: 'flexi', hello: "Hey, I'm Flexi! Warm up those fingers and let's scroll.", name: 'Flexi', role: 'Physiotherapy',
    line: 'Never skips stretch day. Cheers loudest on the hardest reps.',
    stage: '#dff1ec', fx: [150, 66], shadowY: 187,
    particles: ['+1', '+1', '✦'], particleColors: [TEAL, GOLD_D, TEAL_M],
  },
  {
    id: 'calma', hello: "Hi, I'm Calma. Take a breath, take your time.", name: 'Calma', role: 'Mental health',
    line: 'Breathes in for four, out for four. Is okay with rainy days too.',
    stage: '#e3a737', fx: [160, 64], shadowY: 184,
    particles: ['♥︎', '✿', '○'], particleColors: [PAPER, TEAL_D, TEAL],
  },
  {
    id: 'exo', hello: "Exo online. Ready to count every step with you.", name: 'Exo', role: 'The exoskeleton',
    line: 'Does the heavy lifting and counts every rep, so your therapist can focus on you.',
    stage: '#f2ece1', fx: [152, 40], shadowY: 182,
    particles: ['+1 rep', '✦', '▲'], particleColors: [GOLD_D, TEAL, GOLD],
  },
  {
    id: 'ankur', hello: "Namaste, I'm Ankur! Watch me grow as you explore.", name: 'Ankur', role: 'Recovery',
    line: 'Hindi for sprout. Grows a little every day and blooms when you hit a goal.',
    stage: '#dff1ec', fx: [146, 52], shadowY: 189,
    particles: ['✿', '❀', '✦'], particleColors: [GOLD_D, CORAL, TEAL],
  },
];

