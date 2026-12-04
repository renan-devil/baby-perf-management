import { PAL, rng, tufts } from '../lib.mjs';
import { compose, dog, oval, place, wolf } from './characters.mjs';

// The Wolf and the Dog, 1 (cover): on a moonlit night, the thin, hungry wolf steps out of the
// edge of the wood and meets the big, round, shiny farm dog on the path.
const WOLF = 'translate(138 250)';
const DOG = 'translate(330 250)';

// the edge of the wood: a few dark fir trees on the left
const fir = (x, y, w, h) =>
  `M${x} ${y - h}L${x - w * 0.35} ${y - h * 0.62}L${x - w * 0.18} ${y - h * 0.64}L${x - w * 0.5} ${y - h * 0.28}L${x - w * 0.28} ${y - h * 0.3}L${x - w * 0.6} ${y}L${x + w * 0.6} ${y}L${x + w * 0.28} ${y - h * 0.3}L${x + w * 0.5} ${y - h * 0.28}L${x + w * 0.18} ${y - h * 0.64}L${x + w * 0.35} ${y - h * 0.62}Z`;
const firs = fir(24, 238, 50, 172) + fir(60, 242, 36, 116);
const trunks = 'M24 238L24 247M60 242L60 248';

// the moon and stars in a soft patch of night sky
const MOON = [312, 66];
const moon = oval(MOON[0], MOON[1], 26, 26);
const crater = 'M302 58c3 -3 7 -2 8 1M318 76c2 -2 5 -2 6 0';
const r = rng(5);
const stars = [[196, 40], [250, 26], [372, 118], [366, 30], [146, 70], [226, 88]]
  .map(([x, y]) => {
    const s = 3 + r() * 2;
    return `M${x - s} ${y}L${x + s} ${y}M${x} ${y - s}L${x} ${y + s}`;
  })
  .join('');
const sky = 'M118 70C130 30 200 6 280 10C350 14 392 40 394 86C396 130 360 150 300 146C230 142 150 136 126 112C116 100 114 84 118 70Z';

// the path along the edge of the wood
const pathEdge = 'M0 250C80 246 160 248 240 250C300 252 360 250 400 248';
const pathWash = 'M0 246C80 242 160 244 240 246C300 248 360 246 400 244L400 278C330 282 250 280 170 280C100 280 40 278 0 276Z';
const grassWash = 'M0 276C40 278 100 280 170 280C250 280 330 282 400 278L400 300L0 300Z';
const pebbles = 'M150 266c3 -2 6 -2 7 0M262 270c3 -2 5 -2 6 0M48 262c3 -2 5 -2 6 0M360 264c2 -2 5 -2 6 0';

export default compose({
  title: 'The Wolf and the Dog',
  seed: 51,
  washes: [
    { c: PAL.slate, o: 0.24, d: sky },
    { c: PAL.ochre, o: 0.3, d: moon },
    { c: PAL.green, o: 0.55, d: firs },
    { c: PAL.slate, o: 0.45, d: firs },
    { c: PAL.grey, o: 0.35, d: pathWash },
    { c: PAL.green, o: 0.4, d: grassWash },
  ],
  whites: oval(MOON[0], MOON[1], 22, 22),
  lines: [firs, pathEdge, moon],
  fine: [trunks, crater, stars, pebbles, tufts([[16, 282], [120, 290], [220, 288], [300, 292], [384, 286]], 9, 7)],
  parts: [place(wolf({ mood: 'hungry', look: [1.4, 0.2] }), WOLF), place(dog({ shine: true }), DOG)],
});
