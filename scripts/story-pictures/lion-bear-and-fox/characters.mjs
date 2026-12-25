import { PAL, rng, hatch } from '../lib.mjs';
import { at, compose, dot, limb, oval, place } from '../stone-soup/characters.mjs';
import { fox } from '../fox-and-cat/characters.mjs';

// The Lion, the Bear and the Fox: the characters and the cheese shared by the two pictures, drawn
// once here and placed with a transform (place). The Lion and the Bear sit up like the animals of a
// picture book, facing right, their bottoms at 0,0, one front paw reaching forward to about (50, -54).
// The Fox is the red fox of The Fox and the Cat (../fox-and-cat/characters.mjs), facing right with
// his feet at y = 0. The build only draws files named <n>.mjs, so this file is not a picture.

export { at, compose, dot, place, fox };

const f1 = (n) => Math.round(n * 10) / 10;

/** A shaggy mane: a closed loop of curly bumps around (cx, cy). */
function mane(cx, cy, rx, ry, n, bump, seed) {
  const r = rng(seed);
  const pt = (a, k) => [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const [x, y] = pt(a, 1 + (r() - 0.5) * 0.08);
    if (i === 0) d += `M${f1(x)} ${f1(y)}`;
    else {
      const [qx, qy] = pt(((i - 0.5) / n) * Math.PI * 2, 1 + bump * (0.8 + r() * 0.5));
      d += `Q${f1(qx)} ${f1(qy)} ${f1(x)} ${f1(y)}`;
    }
  }
  return d + 'Z';
}

/**
 * Eyes, brows and mouth around a face centred at (cx, cy). mood: 'cross' (frowning brows, mouth open
 * in a growl) or 'tired' (eyes shut, tongue out, puffing).
 */
function face(cx, cy, mood) {
  const eyes = [[cx - 6, cy - 4], [cx + 7, cy - 4]];
  if (mood === 'tired') {
    return {
      fine: [
        ...eyes.map(([x, y]) => `M${x - 4} ${y}Q${x} ${y + 3} ${x + 4} ${y}`),
        `M${cx - 4} ${cy + 8}Q${cx + 1} ${cy + 11} ${cx + 6} ${cy + 8}`,
        `M${cx} ${cy + 9}C${cx - 1} ${cy + 15} ${cx + 5} ${cy + 15} ${cx + 4} ${cy + 9}`,
      ],
      washes: [{ c: PAL.rose, o: 0.9, d: `M${cx} ${cy + 9}C${cx - 1} ${cy + 15} ${cx + 5} ${cy + 15} ${cx + 4} ${cy + 9}Z` }],
      fills: [],
      whites: [],
    };
  }
  const mouth = oval(cx + 1, cy + 9, 5.5, 4);
  return {
    fine: [`M${cx - 11} ${cy - 11}L${cx - 2} ${cy - 7}`, `M${cx + 12} ${cy - 11}L${cx + 3} ${cy - 7}`, mouth, `M${cx - 3} ${cy + 6}l1.5 2.5l1.5 -2.5l1.5 2.5l1.5 -2.5`],
    washes: [{ c: PAL.red, o: 0.6, d: mouth }],
    whites: eyes.map(([x, y]) => dot(x, y, 3.4)),
    fills: eyes.map(([x, y]) => dot(x + 1.2, y + 0.4, 1.9)),
  };
}

const merge = (...parts) => {
  const out = {};
  for (const p of parts) for (const [k, v] of Object.entries(p)) out[k] = [...(out[k] ?? []), ...v];
  return out;
};

// Shared sitting shape: the body, the hind leg and foot, and the reaching front paw.
const BODY = 'M-30 0C-40 -30 -26 -62 2 -66C28 -62 38 -30 28 0C10 4 -12 4 -30 0Z';
const THIGH = oval(8, -14, 22, 13);
const FOOT = oval(28, -3, 12, 5);
export const PAW = [52, -52];
const REACH = limb([[10, -54, 14], [32, -55, 13], [PAW[0], PAW[1], 12]]);
const REACH_DOT = dot(PAW[0], PAW[1], 7);
/** The front paw: reaching forward when cross, flopped on the grass when tired. */
const arms = (mood) => (mood === 'tired' ? [FLOP_ARM, FLOP_DOT] : [REACH, REACH_DOT]);
// the arm flopped down to the grass, when too tired to move a paw
const FLOP_ARM = limb([[10, -54, 14], [30, -34, 13], [40, -10, 12]]);
const FLOP_DOT = dot(40, -9, 7);
const OTHER_ARM = limb([[-4, -50, 13], [10, -36, 12], [20, -26, 11]]);

/** The Lion: golden body, big shaggy terracotta mane. mood 'cross' or 'tired'; withTail false hides the tail. */
export function lion({ mood = 'cross', withTail = true } = {}) {
  const [ARM, PAW_DOT] = arms(mood);
  const head = [6, -90];
  const maneD = mane(head[0], head[1], 27, 26, 14, 0.25, 7);
  const faceD = oval(head[0] + 3, head[1] + 1, 16, 15);
  const tail = 'M-30 -4C-58 -4 -66 -26 -58 -46';
  const tuft = 'M-58 -46C-66 -52 -64 -62 -56 -60C-50 -62 -48 -52 -58 -46Z';
  const nose = `M${head[0] + 1} ${head[1] + 2}l5 0l-2.5 3.5Z`;
  const fc = face(head[0] + 3, head[1] + 1, mood);
  return merge(
    {
      lines: [...(withTail ? [tail] : []), BODY, OTHER_ARM, THIGH, FOOT, ARM, PAW_DOT, maneD, faceD],
      fine: [...(withTail ? [tuft] : []), nose, hatch(-4, -40, 14, -40, 3, 5, 90, 3)],
      washes: [
        { c: PAL.ochre, o: 0.75, d: `${BODY}${faceD}` },
        { c: PAL.ochre, o: 0.6, d: `${THIGH}${FOOT}${PAW_DOT}` },
        { c: PAL.ochre, o: 0.6, d: `${ARM}Z${OTHER_ARM}Z` },
        { c: PAL.terracotta, o: 0.8, d: withTail ? `${maneD}${tuft}` : maneD },
      ],
      whites: [faceD],
      fills: [nose],
    },
    fc,
  );
}

/** The Bear: a big round brown bear with small round ears and a pale snout. */
export function bear({ mood = 'cross' } = {}) {
  const [ARM, PAW_DOT] = arms(mood);
  const head = [8, -90];
  const headD = oval(head[0], head[1], 22, 20);
  const ears = `${oval(head[0] - 15, head[1] - 17, 7, 7)}${oval(head[0] + 15, head[1] - 17, 7, 7)}`;
  const inner = `${dot(head[0] - 15, head[1] - 17, 3)}${dot(head[0] + 15, head[1] - 17, 3)}`;
  const snout = oval(head[0] + 2, head[1] + 7, 9, 7);
  const nose = oval(head[0] + 2, head[1] + 3, 3.5, 2.5);
  const fc = face(head[0] + 1, head[1] + 1, mood);
  return merge(
    {
      lines: [ears, BODY, OTHER_ARM, THIGH, FOOT, ARM, PAW_DOT, headD],
      fine: [snout, hatch(-6, -38, 14, -38, 3, 5, 90, 5)],
      washes: [
        { c: PAL.terracotta, o: 0.6, d: `${BODY}${headD}${ears}` },
        { c: PAL.grey, o: 0.5, d: `${BODY}${headD}${ears}` },
        { c: PAL.terracotta, o: 0.5, d: `${THIGH}${FOOT}${PAW_DOT}` },
        { c: PAL.terracotta, o: 0.5, d: `${ARM}Z${OTHER_ARM}Z` },
        { c: PAL.grey, o: 0.45, d: `${ARM}Z${OTHER_ARM}Z${THIGH}${FOOT}${PAW_DOT}` },
        { c: PAL.ink, o: 0.35, d: inner },
        { c: PAL.ochre, o: 0.5, d: snout },
      ],
      fills: [nose],
    },
    fc,
  );
}

/** The big round cheese, standing on its edge, centre 0,0, radius r, with a few holes. */
export function cheese(r = 30) {
  const front = oval(0, 0, r, r);
  const rim = `M${f1(-r * 0.2)} ${f1(-r)}C${f1(r * 0.5)} ${f1(-r * 1.02)} ${f1(r * 1.35)} ${f1(-r * 0.5)} ${f1(r * 1.25)} ${f1(r * 0.1)}C${f1(r * 1.2)} ${f1(r * 0.6)} ${f1(r * 0.8)} ${f1(r * 0.95)} ${f1(r * 0.3)} ${f1(r * 0.98)}`;
  const holes = [dot(-r * 0.35, -r * 0.3, r * 0.14), dot(r * 0.3, r * 0.1, r * 0.18), dot(-r * 0.2, r * 0.45, r * 0.1), dot(r * 0.35, -r * 0.5, r * 0.09)].join('');
  return {
    lines: [rim, front],
    fine: [holes],
    washes: [
      { c: PAL.ochre, o: 0.85, d: `${front}${rim}Z` },
      { c: PAL.terracotta, o: 0.35, d: `${rim}Z` },
      { c: PAL.terracotta, o: 0.45, d: holes },
    ],
  };
}

/** The forest path: a soft green ground line with a band of grass below it. */
export function ground(y = 252) {
  const line = `M0 ${y}C90 ${y - 4} 170 ${y + 3} 250 ${y - 1}C320 ${y - 4} 360 ${y + 2} 400 ${y - 2}`;
  const wash = `M0 ${y - 3}C90 ${y - 7} 170 ${y} 250 ${y - 4}C320 ${y - 7} 360 ${y - 1} 400 ${y - 5}L400 300L0 300Z`;
  return { lines: [line], fine: [hatch(10, 284, 390, 286, 12, 6, 168, 31)], washes: [{ c: PAL.green, o: 0.45, d: wash }] };
}

/** A tree at the edge of the forest: trunk foot at 0,0. */
export function tree(h = 170, r = 62) {
  const trunk = `M-11 0C-9 ${-h * 0.4} -10 ${-h * 0.7} -8 ${-h + r * 0.4}L8 ${-h + r * 0.4}C10 ${-h * 0.7} 9 ${-h * 0.4} 12 0Z`;
  const crown = `M${-r} ${-h + 10}C${-r - 6} ${-h - r * 0.7} ${-r * 0.2} ${-h - r * 1.25} ${r * 0.3} ${-h - r * 0.95}C${r * 1.1} ${-h - r * 1.1} ${r * 1.15} ${-h - r * 0.1} ${r * 0.75} ${-h + r * 0.3}C${r * 0.3} ${-h + r * 0.55} ${-r * 0.6} ${-h + r * 0.55} ${-r} ${-h + 10}Z`;
  return {
    lines: [trunk, crown],
    fine: [`M${-r * 0.4} ${-h - r * 0.4}q8 -6 16 0M${r * 0.2} ${-h - r * 0.1}q8 -6 16 0`],
    washes: [
      { c: PAL.ochre, o: 0.5, d: trunk },
      { c: PAL.terracotta, o: 0.3, d: trunk },
      { c: PAL.green, o: 0.7, d: crown },
    ],
  };
}
