import { PAL, hatch } from '../lib.mjs';
import { E_ARMS, compose, crownedFlyingSwan, elisa, elisaCut, farSwan, place, sea } from './characters.mjs';

// The Wild Swans, 1 (cover): Elisa stands on the seashore at sunset, her arms open, as the white
// swans with their little golden crowns fly down towards her, one behind the other like a ribbon.
const HORIZON = 176;
const E = 'translate(112 276) scale(1.3)';
const hole = (y1, y2) => elisaCut(E, y1, y2);
const sky = `M0 0L400 0L400 ${HORIZON}L0 ${HORIZON}Z`;
const glow = `M0 ${HORIZON}C60 120 340 110 400 ${HORIZON}Z`;
const sun = `M262 ${HORIZON}C262 140 330 140 330 ${HORIZON}Z`;
const sunLine = `M262 ${HORIZON}C262 140 330 140 330 ${HORIZON}`;
const sunPath = 'M270 190l40 0M276 202l28 0M284 214l14 0';
const sand = 'M0 230C70 222 150 234 230 226C300 220 350 228 400 224L400 300L0 300Z';
const shore = 'M0 230C30 227 50 226 70 227M152 231C180 232 200 229 230 226C300 220 350 228 400 224';
const foam = 'M30 238q10 -4 20 0M150 240q10 -4 20 0M280 232q10 -4 20 0';
// three near swans gliding down to the left, and the rest of the ribbon far away
const swans = [
  ['translate(226 122) rotate(-16) scale(-0.64 0.64)'],
  ['translate(300 76) rotate(-14) scale(-0.47 0.47)'],
  ['translate(352 44) rotate(-12) scale(-0.34 0.34)'],
];
const far = [
  [374, 24, -0.9], [386, 12, -0.7], [360, 10, -0.6],
].map(([x, y, s]) => farSwan(x, y, s));

export default compose({
  title: 'Elisa on the seashore, as the swans fly down',
  seed: 7101,
  washes: [
    { c: PAL.ochre, o: 0.22, d: sky },
    { c: PAL.rose, o: 0.45, d: glow },
    { c: PAL.ochre, o: 0.95, d: sun },
    { c: PAL.red, o: 0.35, d: sun },
  ],
  after: [
    { c: PAL.ochre, o: 0.32, d: sand + hole(232, 300), rule: 'evenodd' },
    { c: PAL.rose, o: 0.25, d: `M0 ${HORIZON}L400 ${HORIZON}L400 230L0 230Z${hole(HORIZON, 230)}`, rule: 'evenodd' },
  ],
  lines: [shore],
  fine: [sunLine, sunPath, foam, hatch(20, 270, 380, 272, 9, 6, 172, 5)],
  parts: [
    sea(HORIZON, { to: 230, hole: hole(HORIZON, 230), gaps: [[78, 146]] }),
    ...far,
    ...swans.map(([t]) => place(crownedFlyingSwan(), t)),
    place(elisa({ mood: 'happy', look: 1, arms: E_ARMS.welcome }), E),
  ],
});
