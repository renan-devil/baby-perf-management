import { PAL, rays, tufts } from '../lib.mjs';
import { compose, dot, hop, HOP_SCALE, oval, place, plop, silhouette } from './characters.mjs';

// The Two Frogs, 1 (cover): Hop and Plop sit in their dried-up pond, all cracked mud, under a hot
// yellow sun, looking sadly down at the last little puddle between them.
const S = 1.9;
const HOP = `translate(140 230) rotate(6) scale(${S * HOP_SCALE})`;
const PLOP = `translate(268 232) rotate(-6) scale(${S})`;
const hopFrog = place(hop({ mood: 'worried', look: [1.3, 1.5] }), HOP);
const plopFrog = place(plop({ mood: 'worried', look: [-1.3, 1.5] }), PLOP);
// the frogs' outlines, cut out of the mud's washes (which hold them whole) so they stay green
const holes = silhouette(hopFrog) + silhouette(plopFrog);

// the dry pond bed, a wide bowl seen from above, and the dry meadow around it
const bed = 'M10 208C14 150 110 126 200 126C290 126 388 146 392 208C396 258 300 290 200 290C100 290 6 262 10 208Z';
const bank = 'M0 118C50 106 120 100 200 100C280 100 350 104 400 114';
const puddle = 'M168 254C166 244 184 240 204 240C226 240 240 246 238 256C236 265 220 268 202 268C184 268 170 263 168 254Z';
// cracks in the dry mud, kept clear of the two frogs
const cracks = [
  'M24 214L48 204L72 216L64 238L38 242L24 214',
  'M38 242L40 262M72 216L88 208M64 238L86 250L106 246M48 204L52 184',
  'M320 214L342 200L368 212L374 234L352 246L328 238L320 214',
  'M342 200L340 180M368 212L386 206M352 246L350 266M328 238L304 250',
  'M116 272L140 280L160 274M240 276L262 282L288 272M140 280L148 288M262 282L258 290',
  'M60 170L86 162L104 170M86 162L82 146M296 166L322 160L344 168M322 160L326 146',
  'M180 150L200 158L222 150M200 158L202 176',
];
const puddleGlint = 'M180 250c8 -3 18 -3 26 -2';

export default compose({
  title: 'Hop and Plop sit in their dry, cracked pond and look at the last little puddle',
  seed: 5121,
  washes: [
    // hot sky
    { c: PAL.ochre, o: 0.22, d: `${bank}L400 0L0 0Z` },
    // the sun
    { c: PAL.ochre, o: 0.95, d: dot(330, 48, 24) },
    { c: PAL.terracotta, o: 0.3, d: dot(330, 48, 24) },
    // dry meadow, and the cracked mud of the pond, with holes where the frogs and the puddle are
    { c: PAL.ochre, o: 0.45, d: `${bank}L400 300L0 300Z${holes}${puddle}`, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.55, d: bed + holes + puddle, rule: 'evenodd' },
    { c: PAL.grey, o: 0.3, d: bed + holes + puddle, rule: 'evenodd' },
    // the last little puddle
    { c: PAL.sky, o: 0.95, d: puddle },
    { c: PAL.slate, o: 0.2, d: puddle },
    // their shadows on the mud
    { c: PAL.slate, o: 0.35, d: oval(138, 234, 38, 6) + oval(270, 236, 34, 5.5) },
  ],
  lines: [bed, bank, puddle],
  fine: [
    ...cracks,
    dot(330, 48, 24),
    rays(330, 48, 31, 46, 12, 7),
    tufts([[20, 116], [70, 106], [150, 101], [248, 101], [380, 112], [388, 292], [12, 290]], 10, 11),
  ],
  glints: `<path d="${puddleGlint}" stroke="${PAL.paper}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  parts: [hopFrog, plopFrog],
});
