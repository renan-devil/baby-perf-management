import { PAL, hatch, paths, transformPath } from '../lib.mjs';

// The Lark and Her Little Ones: a mother lark sits on her nest on the ground among tall golden wheat,
// and her three chicks peep out beside her, beaks wide open.
const f = (n) => Math.round(n * 10) / 10;
const ground = 'M18 256C36 255 52 256 72 254M328 254C348 256 364 255 382 255';

// One wheat stalk from its foot (x0, y0) to the foot of its ear (x1, y1); the ear leans `ang` degrees.
// Returns { line, fine, wash } path data.
export function wheat(x0, y0, x1, y1, ang, len = 34) {
  const t = `translate(${x1} ${y1}) rotate(${ang}) scale(${len / 34})`;
  let grains = '';
  let awns = '';
  for (let i = 0; i < 5; i++) {
    const y = -5 - i * 6;
    grains += `M0 ${y}C-6 ${y - 2} -7 ${y - 7} -3 ${y - 9}M0 ${y}C6 ${y - 2} 7 ${y - 7} 3 ${y - 9}`;
    awns += `M-3 ${y - 9}l-5 -13M3 ${y - 9}l5 -13`;
  }
  return {
    line: `M${f(x0)} ${f(y0)}Q${f(x0 + (x1 - x0) * 0.15)} ${f((y0 + y1) / 2)} ${f(x1)} ${f(y1)}` + transformPath('M0 0L0 -34', t),
    fine: transformPath(grains + awns, t),
    stem: `M${f(x1)} ${f(y1 + 22)}L${f(x1)} ${f(y1)}` + transformPath('M0 0L0 -30M-3 -24l-4 -10M3 -24l4 -10M-3 -12l-4 -8M3 -12l4 -8', t),
    wash: transformPath('M0 2C-9 -4 -9 -28 0 -38C9 -28 9 -4 0 2Z', t),
  };
}

// Wheat on both sides, ears arching in over the nest, and a row of ears far behind it
const stalks = [
  [22, 254, 26, 84, -2],
  [40, 254, 52, 50, 8],
  [56, 254, 78, 96, 16],
  [12, 254, 8, 140, -8],
  [384, 254, 382, 80, 2],
  [366, 254, 362, 50, -6],
  [372, 254, 368, 110, -6],
  [394, 254, 396, 146, 8],
].map((s) => wheat(...s));
const far = [88, 114, 140, 166].map((x, i) => wheat(x, 0, x + (i % 2 ? 2 : -2), 136 + (i % 3) * 5, i % 2 ? 6 : -6, 20));
const leaves = 'M42 200C52 188 64 186 72 190M50 160C40 150 30 150 22 156M358 200C348 188 336 186 328 190M350 160C360 150 370 150 378 156';

// Nest, mother and chicks are drawn at 1.3 times size around the middle of the nest
const G = 'translate(200 240) scale(1.3) translate(-200 -236)';

// The nest, a bowl of straw on the ground (only its front shows)
const nest = 'M104 220C108 246 150 258 200 258C250 258 298 248 304 220';
const rim = 'M104 220C140 234 266 234 304 220';
const straw =
  'M114 232C140 240 170 244 200 244M126 244C160 250 220 252 270 244M150 236L178 250M214 238L240 252M250 234L280 244M120 226L142 240M104 220l-10 -4M304 220l10 -5M108 224l-12 4M300 225l12 3';

// Mother lark, sitting (origin on the rim under her body, facing right)
export const LT = `${G} translate(253 226)`;
export const larkHead = 'M20 -54C20 -66 30 -72 40 -71C50 -70 56 -62 55 -53C54 -44 46 -39 37 -40C27 -41 20 -46 20 -54Z';
export const larkCrest = 'M23 -64C20 -72 16 -78 10 -82C20 -80 28 -74 33 -70';
export const larkBeak = 'M54 -59L69 -54L54 -50';
export const larkBrow = 'M34 -64Q42 -67 50 -62M42 -48q6 2 10 -2';
export const larkEye = 'M40 -58C40 -63 48 -63 48 -58C48 -54 40 -54 40 -58Z';
const back = 'M21 -58C0 -58 -26 -48 -40 -32L-58 -42C-63 -40 -64 -33 -60 -30L-46 -22C-48 -14 -48 -6 -46 0';
const breast = 'M38 -40C46 -30 46 -14 40 0';
const wing = 'M10 -50C-10 -46 -32 -34 -44 -20C-26 -12 -4 -14 10 -24C18 -32 20 -44 10 -50Z';
const wingMarks = 'M-2 -42q4 5 9 1M-16 -34q4 5 9 1M-28 -26q4 5 9 1M-10 -24q4 5 9 1M-44 -20L-30 -24M-40 -16L-28 -21';
const streaks = 'M30 -34l1 3M36 -30l1 3M28 -24l1 3M34 -20l1 3M40 -24l1 3M30 -14l1 3M38 -12l1 3';
const motherWash = 'M21 -58C0 -58 -26 -48 -40 -32L-58 -42C-63 -40 -64 -33 -60 -30L-46 -22C-48 -14 -48 -6 -46 2L40 2C46 -14 46 -30 38 -42Z' + larkHead;

// A chick: fluffy head on a short neck, beak wide open (origin on the rim)
const chickHead = 'M-11 -23C-12 -34 -3 -40 4 -39C12 -38 16 -30 14 -21C12 -14 3 -12 -3 -13C-9 -14 -11 -18 -11 -23Z';
const chickNeck = 'M-9 0C-11 -8 -11 -14 -9 -18M10 0C11 -6 12 -12 11 -17';
const chickBeak = 'M10 -35L22 -47L15 -29M15 -29L29 -28L13 -21';
const gape = 'M10 -35L22 -47L15 -29L29 -28L13 -21Z';
const gapeIn = 'M12 -33L19 -42L16 -29L25 -28L14 -24Z';
const fluff = 'M-3 -37l-3 -6M1 -37l0 -7';
const chicks = [
  `${G} translate(127 228) rotate(-26)`,
  `${G} translate(154 226) rotate(-16) scale(1.08)`,
  `${G} translate(180 228) rotate(-20)`,
];

const nestWash = 'M104 220C140 234 266 234 304 220C298 248 250 258 200 258C150 258 108 246 104 220Z';

export default {
  title: 'The Lark and Her Little Ones',
  seed: 5301,
  washes: [
    { c: PAL.ochre, o: 0.4, d: 'M8 252C8 200 30 160 70 140C140 120 260 120 330 140C370 160 392 200 392 252C300 264 100 264 8 252Z' },
    { c: PAL.ochre, o: 0.75, d: stalks.map((s) => s.wash).join('') + far.map((s) => s.wash).join('') },
    { c: PAL.green, o: 0.4, d: 'M42 200C52 186 64 184 72 190C62 192 52 196 42 200ZM358 200C348 186 336 184 328 190C338 192 348 196 358 200Z' },
    { c: PAL.ochre, o: 0.65, t: G, d: nestWash },
    { c: PAL.grey, o: 0.38, t: G, d: nestWash },
    { c: PAL.grey, o: 0.5, t: LT, d: motherWash },
    { c: PAL.terracotta, o: 0.45, t: LT, d: motherWash },
    { c: PAL.terracotta, o: 0.5, t: LT, d: wing },
    { c: PAL.ochre, o: 0.5, t: LT, d: 'M38 -42C46 -30 46 -14 40 2L22 2C28 -14 30 -28 30 -40Z' },
    { c: PAL.ochre, o: 0.8, t: LT, d: 'M54 -59L69 -54L54 -50Z' },
    { c: PAL.grey, o: 0.55, d: chicks.map((t) => transformPath(chickHead + 'M-9 0C-11 -8 -11 -14 -9 -18L11 -17C12 -12 11 -6 10 0Z', t)).join('') },
    { c: PAL.ochre, o: 0.9, d: chicks.map((t) => transformPath(gape, t)).join('') },
    { c: PAL.red, o: 0.6, d: chicks.map((t) => transformPath(gapeIn, t)).join('') },
  ],
  whites: transformPath(larkEye, LT),
  lines:
    paths([ground]) +
    paths([nest, rim], G) +
    paths([larkHead, larkCrest, larkBeak, back, breast, wing], LT) +
    chicks.map((t) => paths([chickHead, chickNeck, chickBeak], t)).join(''),
  fine:
    paths([
      leaves,
      ...far.map((s) => s.stem),
      ...stalks.map((s) => s.line + s.fine),
      hatch(20, 274, 90, 272, 5, 6, 160, 6),
      hatch(310, 272, 380, 274, 5, 6, 160, 7),
    ]) +
    paths([straw], G) +
    paths([larkBrow, wingMarks, streaks], LT) +
    chicks.map((t) => paths([fluff], t)).join(''),
  fills:
    `<circle cx="44" cy="-58" r="2.6" transform="${LT}"/>` +
    chicks.map((t) => `<circle cx="5" cy="-28" r="2.1" transform="${t}"/>`).join(''),
  glints: `<circle cx="45" cy="-59" r="0.8" transform="${LT}"/>`,
};
