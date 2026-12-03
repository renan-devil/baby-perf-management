import { PAL, tufts } from '../lib.mjs';
import { compose, hare, leapingFrog, place, splash } from './characters.mjs';

// The Hare and the Frogs, 2: the hare skids to a stop at the edge of the pond, eye wide with
// surprise, while the row of little frogs leaps from the bank into the water: splash, splash, splash!
const HARET = 'translate(86 242) scale(1.75)';
const bank = 'M0 242C60 239 130 241 180 242C196 243 204 250 210 260';
const bankWash = 'M0 238C60 235 130 237 180 238C198 239 208 248 212 260C218 274 214 290 208 300L0 300Z';
const pond = 'M210 258C240 250 320 248 400 250L400 300L206 300C212 286 214 270 210 258Z';
const shore = 'M210 260C216 274 212 290 206 300';
const ripples = 'M232 290c8 -3 16 -3 24 0M330 294c6 -2 12 -2 18 0M380 284c6 -2 12 -2 14 0';
// where she ran from: speed lines and a puff of dust at her heels
const speed = 'M4 176L24 175M2 196L22 195M6 216L24 215';
const dust = 'M34 242C27 243 24 236 30 233C29 227 37 225 41 230C44 225 52 227 51 234C56 236 54 242 48 242Z';
// her surprise: a little burst above her head
const burst = 'M150 112L158 100M160 120L172 114M140 106L142 92';
// the frogs' leap, as dotted arcs
const arcs = 'M310 150C322 154 330 162 336 172';

export default compose({
  title: 'Splash, splash, splash!',
  seed: 43,
  washes: [
    { c: PAL.green, o: 0.38, d: bankWash },
    { c: PAL.sky, o: 0.6, d: pond },
    { c: PAL.grey, o: 0.3, d: dust },
    ],
  lines: [bank, shore],
  fine: [ripples, speed, dust, burst, tufts([[16, 242], [168, 242], [70, 266], [146, 280], [30, 292]], 9, 5)],
  once: `<path d="${arcs}" stroke-dasharray="2 6"/>`,
  parts: [
    place(hare({ mood: 'surprised', look: [1.6, -0.2] }), HARET),
    place(splash(1.1), 'translate(282 276)'),
    place(splash(1.3), 'translate(378 264)'),
    place(leapingFrog(), 'translate(222 210) rotate(-25) scale(1.6)'),
    place(leapingFrog(), 'translate(268 146) rotate(8) scale(1.6)'),
    place(leapingFrog({ look: [0.6, 0.6] }), 'translate(362 230) rotate(62) scale(1.6)'),
  ],
});
