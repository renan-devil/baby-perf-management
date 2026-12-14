import { PAL, tufts } from '../lib.mjs';
import { M_ARMS, compose, dot, giraffe, leopard, man, merge, place, trunk, zebra } from './characters.mjs';

// How the Leopard Got His Spots, 3: the Leopard (still plain) and his friend the Man stand at the
// edge of the forest and peer in, the Man shading his eyes. Among the trunks and the stripy, blotchy
// shadows you can just make out the striped Zebra and the blotchy Giraffe, keeping very still.
const G = 274;
const MT = `translate(38 ${G}) scale(0.95)`;
const LT = `translate(134 ${G}) scale(0.8)`;
const ZT = `translate(294 ${G}) scale(-0.67 0.67)`;
const GT = `translate(362 ${G}) scale(-0.72 0.72)`;
// the hidden ones are drawn with a finer line, so they melt into the shadows
const faint = (ch) => ({ ...ch, lines: [], fine: [...ch.lines, ...ch.fine] });

const ground = `M8 ${G}C90 ${G - 3} 170 ${G + 2} 250 ${G - 2}C310 ${G - 4} 360 ${G} 394 ${G - 2}`;
const BARK = { c: PAL.slate, o: 0.6 };
const trunks = merge(
  trunk(236, 16, 66, G, { gaps: [[182, 226]], lean: -3, ...BARK }),
  trunk(270, 12, 60, G, { gaps: [[166, G]], lean: 3, ...BARK }),
  trunk(326, 14, 64, G, { gaps: [[140, 192]], lean: -2, ...BARK }),
  trunk(392, 16, 58, G, { gaps: [[94, 130]], lean: 2, ...BARK }),
);
const canopy =
  'M214 70C198 56 208 30 232 32C238 10 270 4 288 18C302 2 336 2 348 16C364 4 396 10 398 30L398 76C380 86 360 78 344 84C328 76 310 86 292 78C272 88 246 86 230 80C224 82 218 78 214 70Z';
const shade = `M220 ${G}C228 230 218 170 226 120C222 100 228 84 236 74L398 74L398 ${G}Z`;
// long slanting stripes of shadow and round blotches of leaf-shadow, over everything in the forest
const band = (x, w) => `M${x} 74L${x + w} 74L${x + w - 70} ${G}L${x - 70} ${G}Z`;
const stripes = [band(262, 12), band(300, 10), band(344, 14), band(386, 10)].join('');
const blotches = [dot(250, 120, 9), dot(312, 104, 8), dot(366, 160, 10), dot(286, 220, 8), dot(340, 246, 9), dot(380, 214, 7), dot(244, 250, 7), dot(318, 168, 7), dot(352, 128, 8), dot(270, 196, 6)].join('');

export default compose({
  title: 'The Leopard and the Man peer into the forest',
  seed: 8103,
  washes: [
    { c: PAL.ochre, o: 0.32, d: `${ground}L394 290L8 290Z` },
    { c: PAL.slate, o: 0.36, d: shade },
    { c: PAL.green, o: 0.38, d: shade },
    { c: PAL.green, o: 0.75, d: canopy },
    { c: PAL.slate, o: 0.35, d: canopy },
  ],
  after: [
    { c: PAL.slate, o: 0.42, d: stripes },
    { c: PAL.slate, o: 0.4, d: blotches },
  ],
  lines: [ground, canopy],
  fine: [tufts([[24, G - 1], [104, G], [190, G - 1]], 10, 4), 'M250 48q10 6 22 2M300 36q8 8 20 4M352 52q8 4 16 0'],
  parts: [
    trunks,
    place(faint(giraffe({ coat: 'blotchy' })), GT),
    place(faint(zebra({ coat: 'striped' })), ZT),
    place(man({ arms: M_ARMS.peer, visor: true }), MT),
    place(leopard({ mood: 'peer' }), LT),
  ],
});
