import { PAL, hatch, tufts } from '../lib.mjs';
import { D_LEGS, compose, doctor, monkeyStretch, place } from './characters.mjs';

// Doctor Dolittle, 7: three monkeys hold on to each other's hands and feet to make a bridge over the
// deep ravine, and the Doctor walks carefully across on their backs.
const B = 150; // the bridge
const left = `M0 ${B - 6}L104 ${B - 4}C110 ${B + 30} 102 ${B + 80} 112 300L0 300Z`;
const right = `M400 ${B - 8}L296 ${B - 4}C290 ${B + 36} 300 ${B + 86} 288 300L400 300Z`;
const river = 'M110 282C160 274 240 290 292 280L290 300L112 300Z';
const reach = [
  [[-27, -94, 13], [-46, -104, 12], [-58, -118, 11]],
  [[27, -94, 13], [46, -104, 12], [58, -118, 11]],
];

export default compose({
  title: "Monkeys hold on to each other's hands and feet to make a bridge over a deep ravine, and the Doctor walks across",
  seed: 6107,
  washes: [
    { c: PAL.grey, o: 0.5, d: left + right },
    { c: PAL.ochre, o: 0.3, d: left + right },
    { c: PAL.green, o: 0.7, d: `M0 ${B - 10}L106 ${B - 8}L104 ${B + 4}L0 ${B + 6}ZM400 ${B - 12}L294 ${B - 8}L296 ${B + 4}L400 ${B + 4}Z` },
    { c: PAL.sky, o: 0.8, d: river },
    { c: PAL.slate, o: 0.45, d: `M104 ${B}L296 ${B}L290 300L112 300Z` },
    { c: PAL.ink, o: 0.12, d: `M104 ${B + 60}L296 ${B + 60}L290 300L112 300Z` },
  ],
  lines: [left.replace(/L0 300Z$/, ''), right.replace(/L400 300Z$/, '')],
  fine: [
    'M130 290q10 -4 20 0M210 288q10 -4 20 0',
    hatch(30, 190, 90, 260, 6, 8, 110, 2),
    hatch(320, 190, 380, 260, 6, 8, 70, 4),
    tufts([[20, B - 6], [80, B - 4], [320, B - 6], [380, B - 8]], 9, 2),
  ],
  parts: [
    place(monkeyStretch(), `translate(137 ${B + 2}) rotate(5) scale(0.95)`),
    place(monkeyStretch(), `translate(198 ${B + 6}) scale(0.95)`),
    place(monkeyStretch(), `translate(259 ${B + 2}) rotate(-5) scale(0.95)`),
    place(doctor({ mood: 'wow', arms: reach, legs: D_LEGS.walk, look: [0, 1.4] }), `translate(178 ${B - 4}) scale(0.56)`),
  ],
});
