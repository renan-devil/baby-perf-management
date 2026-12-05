import { PAL, tufts, transformPath } from '../lib.mjs';
import { O_HULL, compose, honeyPot, note, noteHead, oak, owl, place, squirrel } from './characters.mjs';

// The Tale of Squirrel Nutkin, 2: at the door of the hollow oak, the squirrels bow low and offer
// Old Brown a pot of golden honey, while Nutkin bounces up and down behind them, singing his riddle.
const OAK = 'translate(302 276) scale(0.76)';
const IN_DOOR = 'translate(0 -18) scale(0.9)';
const OWL = `${OAK} ${IN_DOOR}`;
const BOW1 = 'translate(196 274) scale(0.82) rotate(16)';
const BOW2 = 'translate(126 272) scale(0.72) rotate(16)';
const POT = 'translate(240 275) scale(1.15)';
const NUT = 'translate(66 214) scale(0.82)';

// the ground, broken where the trunk stands
const ground = 'M0 272C80 270 160 274 240 272M362 272C380 272 390 273 400 272';
// Nutkin's bounce: little springy arcs under his feet, and his song
const bounce = 'M48 252q6 -6 12 0M64 258q8 -8 16 0M80 252q6 -6 12 0';
const hop = 'M40 236c-4 -8 -4 -16 0 -24M98 230c4 -8 4 -16 0 -24';
const song = note(120, 136, 1.5) + note(142, 104, 1.3) + note(100, 98, 1.1);

export default compose({
  title: 'A pot of honey for Old Brown',
  seed: 62,
  washes: [
    { c: PAL.green, o: 0.38, d: 'M0 268C80 266 160 270 240 268C300 267 360 270 400 268L400 298L0 298Z' },
  ],
  lines: [ground],
  fine: [bounce, hop, song, tufts([[20, 272], [130, 273], [372, 272]], 9, 9)],
  fills: `<path d="${noteHead(120, 136, 1.5) + noteHead(142, 104, 1.3) + noteHead(100, 98, 1.1)}"/>`,
  parts: [
    place(oak({ cut: transformPath(O_HULL, IN_DOOR) }), OAK),
    place(owl({ eyes: 'half' }), OWL),
    place(squirrel({ mood: 'shut', arms: 'bow', tail: 'full', head: 34, tint: 0.62, seed: 11 }), BOW2),
    place(squirrel({ mood: 'shut', arms: 'bow', tail: 'full', head: 34, tint: 0.62, seed: 12 }), BOW1),
    place(honeyPot(), POT),
    place(squirrel({ mood: 'sing', arms: 'forward', tail: 'full', head: -12, seed: 5 }), NUT),
  ],
});
