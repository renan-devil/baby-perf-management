import { PAL, transformPath } from '../lib.mjs';
import { compose, dot, f, limb, merge, oval, place, shoemaker, shoemakerHead } from '../elves-and-shoemaker/characters.mjs';
import { cat } from '../cat-that-walked-by-himself/characters.mjs';
import { mouse } from '../two-bad-mice/characters.mjs';

// The Tailor of Gloucester: the characters and things shared by the ten pictures, drawn once here and
// placed in each picture with a transform (place). The build only draws files named <n>.mjs, so this
// file is not a picture. The old tailor is the old shoemaker of The Elves and the Shoemaker (with his
// round spectacles) in a green work apron with a yellow tape measure round his neck; Simpkin is the
// tabby cat of The Cat that Walked by Himself, washed grey; the mice in their coats and aprons are
// Tom Thumb and Hunca Munca of The Tale of Two Bad Mice.

export { compose, dot, f, limb, merge, oval, place };
export { bench, candle, coin, note, snowDots, snowFlakes, windowPanes } from '../elves-and-shoemaker/characters.mjs';

/** Changes the colour of some washes of a placed character: map(c, o) returns [c, o]. */
const recolour = (ch, map) => ({
  ...ch,
  washes: ch.washes.map((w) => {
    const [c, o] = map(w.c, w.o);
    return { ...w, c, o };
  }),
});

// ---------------------------------------------------------------------------------------------
// The old tailor (feet at 0,0), about 150 tall, head at (0, -128), shoulders at (±20, -104): the
// shoemaker's shapes with a green apron instead of the leather one, and a yellow tape measure hanging
// round his neck. Options as for shoemaker(): mood, tilt, arms, upper, seated.
// crossLegged: sitting cross-legged on a table (the table top at y = -30): only the upper body, with
// his slate-trousered legs folded in front of him.
const tape = 'M-9 -112C-12 -100 -13 -86 -15 -72L-10 -71C-8 -85 -6 -98 -4 -110M9 -112C12 -100 13 -86 15 -74L10 -73C8 -86 6 -98 4 -110';
const tapeTicks = 'M-12 -100l3 0.5M-13 -92l3 0.5M-14 -84l3 0.5M12 -100l-3 0.5M13 -92l-3 0.5M13.5 -84l-3 0.5';
const legsFolded = 'M-24 -56C-46 -58 -60 -46 -56 -36C-52 -28 -30 -27 0 -27C30 -27 52 -28 56 -36C60 -46 46 -58 24 -56';
const legsCross = 'M-48 -38C-30 -44 -10 -40 6 -30M48 -38C30 -44 10 -40 -6 -30';
const soles = 'M-58 -40C-64 -38 -64 -30 -56 -29L-48 -30M58 -40C64 -38 64 -30 56 -29L48 -30';
export function tailor({ crossLegged = false, ...opts } = {}) {
  const o = { ...opts, upper: crossLegged || opts.upper };
  const full = shoemaker(o);
  // the arms and head come last in shoemaker(): split them off, so the tape measure goes over the
  // apron but under the arms
  const ah = shoemaker({ ...o, upper: true });
  const tail = (k, n) => full[k].slice(full[k].length - (ah[k].length - n));
  const head = (k, n) => full[k].slice(0, full[k].length - (ah[k].length - n));
  const torso = { lines: head('lines', 2), fine: head('fine', 2), washes: head('washes', 2) };
  const armsHead = { lines: tail('lines', 2), fine: tail('fine', 2), washes: tail('washes', 2), fills: full.fills, glints: full.glints, whites: full.whites };
  const t = recolour(torso, (c, w) => (c === PAL.terracotta && w === 0.62 ? [PAL.green, 0.55] : [c, w]));
  const extra = { lines: [tape], fine: [tapeTicks], washes: [{ c: PAL.ochre, o: 0.9, d: tape.replace(/M9/, 'ZM9') + 'Z' }] };
  if (crossLegged) {
    extra.lines.push(legsFolded, soles);
    extra.fine.push(legsCross);
    extra.washes.push({ c: PAL.slate, o: 0.6, d: `${legsFolded}Z` }, { c: PAL.terracotta, o: 0.85, d: `${soles}Z` });
  }
  return merge(t, extra, armsHead);
}

/** The tailor's head alone (centre 0,0), e.g. on the pillow. */
export { shoemakerHead as tailorHead };

/** A nightcap for the tailor's head (head centre at 0,0): a long red cap flopping to his right. */
const capShape = 'M-17 -4C-19 -18 -8 -24 4 -22C16 -20 26 -12 34 2C30 4 26 2 24 -2C18 -10 10 -8 0 -9C-8 -9 -14 -7 -17 -4Z';
export function nightcap() {
  const bob = dot(36, 4, 4);
  return {
    lines: [capShape, bob],
    fine: ['M-16 -6C-6 -11 6 -11 15 -7'],
    washes: [{ c: PAL.red, o: 0.75, d: capShape }, { c: PAL.paper, o: 1, d: bob }],
    whites: [bob],
  };
}

// ---------------------------------------------------------------------------------------------
// Simpkin: the slim tabby of The Cat that Walked by Himself, washed grey (a grey tabby). Feet on y = 0,
// facing right; flip with scale(-1 1). pose: 'walk', 'sit', 'crouch' or 'peep'. mood: 'open', 'up',
// 'shut', 'cross' (brows down) or 'sorry' (eyes up under worried brows).
const CAT_HEAD = { walk: 'translate(30 -48)', sit: 'translate(8 -52)', crouch: 'translate(35 -31) rotate(-4)', peep: 'translate(36 -32) rotate(-4)' };
export function simpkin({ pose = 'walk', mood = 'open' } = {}) {
  const base = cat({ pose, mood: mood === 'cross' ? 'open' : mood === 'sorry' ? 'up' : mood });
  const grey = recolour(base, (c, o) => (c === PAL.ochre && o === 0.42 ? [PAL.slate, 0.2] : [c, o]));
  if (mood === 'cross') grey.lines.push(transformPath('M-6.5 -8L2 -4.6M15.5 -8L7 -4.6', CAT_HEAD[pose]));
  if (mood === 'sorry') grey.fine.push(transformPath('M-6 -5L1.5 -7.5M14.5 -5L7 -7.5', CAT_HEAD[pose]));
  return grey;
}

// ---------------------------------------------------------------------------------------------
// A silver thimble (base at 0,0), about 18 wide.
const thimbleShape = 'M-9 0C-9 -12 -6 -18 0 -18C6 -18 9 -12 9 0Z';
export function thimble() {
  const dents = 'M-5 -4l0.01 0M0 -4l0.01 0M5 -4l0.01 0M-3 -9l0.01 0M3 -9l0.01 0M-1 -14l0.01 0M2 -14l0.01 0';
  return {
    lines: [thimbleShape],
    fine: ['M-9.5 -1C-3 1 3 1 9.5 -1'],
    once: [dents],
    washes: [{ c: PAL.grey, o: 0.9, d: thimbleShape }, { c: PAL.slate, o: 0.3, d: thimbleShape }],
    glints: ['M-5 -13q1 -3 3 -3q-2 2 -3 3Z'],
  };
}
/** The mice (feet at 0,0, facing right, about 94 tall at scale 1): who 'tom' (a blue coat) or 'hunca'
 * (a rose dress and white apron); arms and mood as in Two Bad Mice. */
export function tinyMouse({ who = 'tom', arms = 'down', mood = 'happy', tail = true } = {}) {
  return mouse({ who, arms, mood, tail });
}

/** Tiny scissors (pivot 0,0), blades pointing right. open: how far apart the blades are (degrees). */
export function scissors(open = 24) {
  const blade = 'M0 0C8 -2 18 -2 26 0C18 1 8 1 0 0Z';
  const b1 = transformPath(blade, `rotate(${-open / 2})`);
  const b2 = transformPath(blade, `rotate(${open / 2})`);
  const rings = oval(-8, -5, 5, 3.6) + oval(-8, 5, 5, 3.6);
  return {
    lines: [b1, b2, rings],
    fine: [`M0 0L-4 -3M0 0L-4 3`],
    washes: [{ c: PAL.grey, o: 0.8, d: b1 + b2 }, { c: PAL.red, o: 0.6, d: rings }],
    whites: [oval(-8, -5, 2.6, 1.6) + oval(-8, 5, 2.6, 1.6)],
  };
}

/** A needle (eye at 0,0) pointing along +x, length l. */
export function needle(l = 22) {
  const n = `M0 -1L${l} 0L0 1Z`;
  return { lines: [n], washes: [{ c: PAL.grey, o: 0.8, d: n }] };
}

/** A smooth curve through the points [[x, y], ...] (Catmull-Rom), as path data. */
export function curve(P) {
  let d = `M${f(P[0][0])} ${f(P[0][1])}`;
  for (let j = 0; j + 1 < P.length; j++) {
    const p0 = P[Math.max(0, j - 1)];
    const p1 = P[j];
    const p2 = P[j + 1];
    const p3 = P[Math.min(P.length - 1, j + 2)];
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** A red silk thread through the points [[x, y], ...]: a fine ink line with a red wash band. */
export function thread(P, w = 3) {
  return { once: [curve(P)], washes: [{ c: PAL.red, o: 1, d: `${limb(P.map(([x, y]) => [x, y, w]))}Z` }] };
}

// ---------------------------------------------------------------------------------------------
// The cherry-coloured coat, seen from the front as if laid out (centre of the collar at 0,-50; hem at
// about y = 56), about 120 wide: red silk with rose lining at the open front, gold buttons, pocket
// flaps, sleeves out to each side and long tails; the cream waistcoat shows in the opening.
// No arcs, so it may be squashed.
const coatBody = 'M-24 -50C-34 -46 -36 -36 -34 -20L-32 54C-20 58 -8 58 -3 54L0 4L3 54C8 58 20 58 32 54L34 -20C36 -36 34 -46 24 -50C14 -42 -14 -42 -24 -50Z';
const coatFront = 'M-24 -50L-8 -6L-3 54M24 -50L8 -6L3 54';
const coatSleeves = 'M-32 -42C-46 -36 -56 -12 -60 12L-44 17C-40 0 -36 -12 -34 -20ZM32 -42C46 -36 56 -12 60 12L44 17C40 0 36 -12 34 -20Z';
const coatCuffs = 'M-59 6L-45 11M59 6L45 11';
const coatPockets = 'M-30 18L-14 20L-14 26L-30 24ZM30 18L14 20L14 26L30 24Z';
const coatVest = 'M-17 -44C-6 -38 6 -38 17 -44L8 -6L0 4L-8 -6Z';
const coatButtons = [-30, -20, -10].map((y) => oval(-10 + (y + 30) * 0.04, y + 22, 1.8, 1.8)).join('');
const coatButtonsR = [-30, -20, -10].map((y) => oval(10 - (y + 30) * 0.04, y + 22, 1.8, 1.8)).join('');
export function cherryCoat({ vest = true } = {}) {
  const lines = [coatSleeves, coatBody];
  const fine = [coatFront, coatCuffs, coatPockets, 'M-26 -2C-20 0 -16 0 -12 -2'];
  const washes = [
    { c: PAL.red, o: 0.82, d: coatBody + coatSleeves },
    { c: PAL.rose, o: 0.6, d: 'M-24 -50L-8 -6L-3 54L-8 55L-14 -10L-24 -46ZM24 -50L8 -6L3 54L8 55L14 -10L24 -46Z' },
    { c: PAL.ochre, o: 0.95, d: coatButtons + coatButtonsR },
  ];
  const whites = [];
  if (vest) {
    lines.push(coatVest);
    whites.push(coatVest);
    washes.push({ c: PAL.ochre, o: 0.3, d: coatVest });
    fine.push(flower(-5, -28, 2.2) + flower(4, -18, 2.2) + flower(-2, -10, 1.8));
  }
  return { lines, fine, washes, whites, fills: [], glints: [] };
}

/** A little embroidered flower (petal ring) at (x,y) of size s, as fine ink. */
export function flower(x, y, s) {
  let d = '';
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    d += oval(x + Math.cos(a) * s * 1.1, y + Math.sin(a) * s * 1.1, s * 0.75, s * 0.75);
  }
  return d;
}

// ---------------------------------------------------------------------------------------------
// The embroidered waistcoat, seen from the front (centre of the neck at 0,-46; points at y = 52), about
// 70 wide: cream satin with rose and red flowers and green leaves, gold buttons down the right front
// and buttonholes on the left. unfinished: the last buttonhole is only half stitched, a needle and a
// red thread hanging from it.
const vestShape = 'M-12 -46L0 -12L12 -46L30 -40C34 -12 34 18 32 40L6 52L0 44L-6 52L-32 40C-34 18 -34 -12 -30 -40Z';
const vestFront = 'M0 -12L0 44';
export const VEST_HOLES = [-6, 6, 18, 30];
const flowersAt = [[-21, -28], [21, -28], [-23, -6], [23, -6], [-22, 16], [22, 16], [-20, 36], [20, 36]];
export function waistcoat({ unfinished = false } = {}) {
  const lines = [vestShape];
  const petals = flowersAt.map(([x, y], i) => flower(x, y, i % 2 ? 2.6 : 3)).join('');
  const hearts = flowersAt.map(([x, y]) => oval(x, y, 1.2, 1.2)).join('');
  const leaves = flowersAt.map(([x, y]) => `M${x - 3} ${y + 4}q-5 1 -7 5q5 0 7 -5M${x + 3} ${y + 4}q4 3 4 8q-4 -3 -4 -8`).join('');
  const buttons = VEST_HOLES.map((y) => oval(5, y, 2.4, 2.4)).join('');
  const holes = VEST_HOLES.map((y, i) => (unfinished && i === VEST_HOLES.length - 1 ? '' : `M-10 ${y}L-4 ${y}`)).join('');
  const fine = [vestFront, petals, leaves, holes, buttons, 'M-30 -40C-20 -42 -14 -44 -12 -46M30 -40C20 -42 14 -44 12 -46'];
  const washes = [
    { c: PAL.ochre, o: 0.32, d: vestShape },
    { c: PAL.rose, o: 0.95, d: flowersAt.filter((_, i) => i % 2 === 0).map(([x, y]) => flower(x, y, 3)).join('') },
    { c: PAL.red, o: 0.85, d: flowersAt.filter((_, i) => i % 2 === 1).map(([x, y]) => flower(x, y, 2.6)).join('') },
    { c: PAL.ochre, o: 1, d: hearts + buttons },
    { c: PAL.green, o: 0.9, d: leaves },
  ];
  const once = [];
  if (unfinished) {
    const y = VEST_HOLES[VEST_HOLES.length - 1];
    // half the stitches round the last buttonhole, then a dotted line where the rest should go
    fine.push(`M-10 ${y - 1.5}L-7 ${y - 1.5}`);
    once.push(`M-7 ${y - 1.5}L-4 ${y - 1.5}L-4 ${y + 1.5}L-10 ${y + 1.5}L-10 ${y - 1.5}`);
  }
  return { lines, fine, once, washes, whites: [], fills: [], glints: [] };
}

/** A skein of cherry twist (centre 0,0), about 26 wide: a twisted loop of red silk thread. end: a
 * loose end trailing through these points (from the skein's right end). */
export function skein(end = []) {
  const loop = 'M-13 0C-15 -7 -6 -8 0 -3C6 -8 15 -7 13 0C15 7 6 8 0 3C-6 8 -15 7 -13 0Z';
  const strands = 'M-11 -2C-7 -3 -3 -2 0 0C3 2 7 3 11 2M-11 2C-7 3 -3 2 0 0C3 -2 7 -3 11 -2';
  const ch = { lines: [loop], fine: [strands], washes: [{ c: PAL.red, o: 0.92, d: loop }] };
  return end.length ? merge(ch, thread([[12, 0], ...end], 2.4)) : ch;
}

// ---------------------------------------------------------------------------------------------
// China: a teacup on its saucer (base at 0,0), upright or upturned, white with a blue band; and a
// round blue china teapot (base at 0,0), about 70 wide, its lid lifted a little (lidUp) so a red thread
// peeps out.
const cupUp = 'M-14 -18C-13 -6 -7 -2 0 -2C7 -2 13 -6 14 -18Z';
const cupDown = 'M-14 -2C-14 -10 -10 -18 -6 -20L6 -20C10 -18 14 -10 14 -2Z';
const saucer = 'M-20 -2C-20 1 20 1 20 -2C20 -4 -20 -4 -20 -2Z';
export function teacup({ upturned = false, withSaucer = true } = {}) {
  const body = upturned ? cupDown : cupUp;
  const handle = upturned ? 'M13.5 -6C22 -6 22 -15 12 -15' : 'M13 -14C21 -14 21 -6 11 -6';
  const band = upturned ? 'M-12.5 -7C-6 -5 6 -5 12.5 -7' : 'M-13.4 -13C-6 -11 6 -11 13.4 -13';
  const foot = upturned ? 'M-6 -20L-6 -23L6 -23L6 -20' : '';
  const rim = upturned ? '' : oval(0, -18, 14, 2.6);
  return {
    lines: [withSaucer ? saucer : '', body, handle, foot].filter(Boolean),
    fine: [band, rim].filter(Boolean),
    washes: [
      { c: PAL.sky, o: 0.25, d: body + (withSaucer ? saucer : '') },
      { c: PAL.sky, o: 0.9, d: limb([[-13, upturned ? -7 : -13, 2.4], [0, upturned ? -5.5 : -11.5, 2.4], [13, upturned ? -7 : -13, 2.4]]) + 'Z' },
    ],
    whites: [],
  };
}
const potBody = 'M-28 -4C-38 -16 -36 -40 -20 -46C-8 -50 8 -50 20 -46C36 -40 38 -16 28 -4C18 2 -18 2 -28 -4Z';
const potSpout = 'M30 -24C40 -28 44 -40 52 -46C54 -44 52 -40 50 -38C46 -30 42 -18 30 -12';
const potHandle = 'M-32 -36C-48 -38 -50 -14 -32 -14M-31 -32C-42 -32 -42 -18 -31 -18';
const potLid = 'M-16 -50C-14 -58 14 -58 16 -50C8 -47 -8 -47 -16 -50Z';
export function teapot({ lidUp = 0 } = {}) {
  const lidT = `rotate(${-lidUp * 0.6} 16 -50) translate(0 ${-lidUp * 0.4})`;
  const lid = transformPath(potLid, lidT);
  const knob = transformPath(oval(0, -59, 4, 3), lidT);
  return {
    lines: [potHandle, potSpout, potBody, lid, knob],
    fine: ['M-30 -30C-10 -24 10 -24 30 -30', oval(0, -48, 16, 2.4)],
    washes: [
      { c: PAL.sky, o: 0.62, d: potBody + potSpout + 'Z' + lid + knob },
      { c: PAL.sky, o: 0.5, d: 'M-32 -36C-48 -38 -50 -14 -32 -14L-31 -18C-42 -18 -42 -32 -31 -32Z' },
    ],
    glints: ['M-22 -36C-20 -42 -14 -44 -10 -44C-14 -42 -18 -40 -22 -36Z'],
  };
}

// ---------------------------------------------------------------------------------------------
// The kitchen dresser (floor at 0,0), w wide: a cupboard with two doors under a broad shelf top at
// y = -top, and (rack) a back board with a plate rack behind. Things stand on the top at y = -top.
export function dresser({ w = 140, top = 100, rack = true } = {}) {
  const x0 = -w / 2;
  const x1 = w / 2;
  const t = -top;
  const shelf = `M${x0 - 6} ${t}L${x1 + 6} ${t}L${x1 + 6} ${t + 8}L${x0 - 6} ${t + 8}Z`;
  const cupboard = `M${x0} ${t + 8}L${x0} 0M${x1} ${t + 8}L${x1} 0M${x0} 0L${x1} 0`;
  const doors = `M${x0 + 8} ${t + 18}L-4 ${t + 18}L-4 -8L${x0 + 8} -8ZM4 ${t + 18}L${x1 - 8} ${t + 18}L${x1 - 8} -8L4 -8Z`;
  const back = `M${x0 + 4} ${t}L${x0 + 4} ${t - 90}M${x1 - 4} ${t}L${x1 - 4} ${t - 90}M${x0 - 4} ${t - 90}L${x1 + 4} ${t - 90}M${x0 + 4} ${t - 48}L${x1 - 4} ${t - 48}`;
  const plates = [-0.3, 0, 0.3].map((k) => oval(k * w, t - 66, 13, 14)).join('');
  const ch = {
    lines: [shelf, cupboard],
    fine: [doors, `M-12 ${t + 50}l0 8M12 ${t + 50}l0 8`],
    washes: [{ c: PAL.ochre, o: 0.55, d: `${shelf}M${x0} ${t + 8}L${x1} ${t + 8}L${x1} 0L${x0} 0Z` }],
  };
  if (rack) {
    ch.lines.push(back);
    ch.fine.push(plates, `M${x0 + 4} ${t - 51}L${x1 - 4} ${t - 51}`);
    ch.washes.push(
      { c: PAL.ochre, o: 0.28, d: `M${x0 + 4} ${t}L${x0 + 4} ${t - 90}L${x1 - 4} ${t - 90}L${x1 - 4} ${t}Z` },
      { c: PAL.sky, o: 0.5, d: plates },
    );
  }
  return ch;
}

// ---------------------------------------------------------------------------------------------
// The tailor's bed (floor at 0,0), headboard on the left, about 240 long: a wooden bedstead, a white
// pillow and a patchwork quilt of squares in the book's colours. The quilt's top edge is at y = -84
// from x = -70; the pillow centre at (-96, -96).
const bedHead = 'M-124 0L-124 -150C-124 -160 -104 -160 -104 -150L-104 -70';
const bedFoot = 'M120 0L120 -96C120 -104 132 -104 132 -96L132 0';
const quilt = 'M-104 -70L-70 -84C-30 -90 40 -88 116 -82L118 -40C80 -38 -40 -38 -104 -40Z';
export function bed() {
  const colours = [PAL.red, PAL.sky, PAL.ochre, PAL.green, PAL.rose];
  const washes = [{ c: PAL.ochre, o: 0.6, d: `${bedHead}L-124 0Z${bedFoot}Z` }];
  const fine = [];
  // the patchwork: squares across the quilt in two rows
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 2; j++) {
      const x = -96 + i * 23.5;
      const y = (j === 0 ? -82 : -60) + (i < 2 ? 4 : 0);
      const h = j === 0 ? 22 : 20;
      const sq = `M${f(x)} ${y}L${f(x + 23.5)} ${y}L${f(x + 23.5)} ${y + h}L${f(x)} ${y + h}Z`;
      washes.push({ c: colours[(i * 2 + j * 3) % 5], o: 0.55, d: sq });
    }
    fine.push(`M${f(-96 + i * 23.5)} -84L${f(-96 + i * 23.5)} -40`);
  }
  fine.push('M-100 -60L116 -60');
  const frame = 'M-104 -40L-104 -26L120 -26L120 -40M-110 -26L-110 0';
  return {
    lines: [bedHead, bedFoot, quilt, frame],
    fine: [...fine, 'M-124 -130L-104 -130'],
    washes: [...washes, { c: PAL.ochre, o: 0.5, d: 'M-104 -40L-104 -26L120 -26L120 -40Z' }],
  };
}
export function pillow() {
  const p = 'M-122 -110C-120 -124 -80 -126 -66 -114C-60 -104 -62 -90 -68 -84C-84 -80 -112 -80 -120 -86C-124 -94 -124 -102 -122 -110Z';
  return { lines: [p], whites: [p], washes: [{ c: PAL.sky, o: 0.15, d: p }] };
}

// ---------------------------------------------------------------------------------------------
// The Mayor of Gloucester (feet at 0,0), facing us, about 170 tall: a round, proud little gentleman in
// the cherry-coloured coat with long tails, the embroidered cream waistcoat over his big round tummy,
// a gold chain of office, slate breeches, white stockings, buckled shoes, a white curly wig and a
// black three-cornered hat. Eyes shut and chin up, beaming.
export function mayor() {
  const tummy = 'M-16 -112C-34 -104 -44 -84 -42 -66C-40 -50 -24 -42 0 -42C24 -42 40 -50 42 -66C44 -84 34 -104 16 -112C8 -106 -8 -106 -16 -112Z';
  const coatL = 'M-16 -114C-36 -112 -52 -104 -56 -84C-60 -60 -58 -30 -54 -6L-38 -6C-40 -20 -40 -34 -38 -48C-44 -60 -47 -80 -40 -98C-34 -106 -26 -112 -16 -114Z';
  const coatR = transformPath(coatL, 'scale(-1 1)');
  const legs = 'M-22 -46L-20 -10L-8 -10L-6 -44M6 -44L8 -10L20 -10L22 -46';
  const breeches = 'M-24 -48L-22 -28L-6 -28L0 -44L6 -28L22 -28L24 -48Z';
  const shoes = 'M-20 -10C-28 -8 -30 0 -22 0L-6 0L-8 -10ZM20 -10C28 -8 30 0 22 0L6 0L8 -10Z';
  const buckles = oval(-13, -5, 3, 2.4) + oval(13, -5, 3, 2.4);
  const armL = limb([[-46, -102, 14], [-60, -84, 12], [-63, -62, 11], [-56, -46, 10]]);
  const armR = transformPath(armL, 'scale(-1 1)');
  const hands = oval(-55, -43, 6, 5.5) + oval(55, -43, 6, 5.5);
  const cravat = 'M-10 -112C-6 -104 6 -104 10 -112C8 -100 4 -94 0 -90C-4 -94 -8 -100 -10 -112Z';
  const chain = 'M-22 -108C-20 -92 -10 -82 0 -80C10 -82 20 -92 22 -108';
  const medal = oval(0, -72, 6, 6);
  const chainLinks = [0.1, 0.25, 0.4, 0.6, 0.75, 0.9].map((t) => {
    const x = -22 + 44 * t;
    const y = -108 + 28 * Math.sin(Math.PI * t);
    return oval(x, y, 2.2, 2.2);
  }).join('');
  const vestFlowers = [[-20, -92], [20, -92], [-28, -70], [28, -70], [-14, -54], [14, -54]].map(([x, y]) => flower(x, y, 2.4)).join('');
  const vestButtons = [-64, -56, -48].map((y) => oval(0, y, 1.8, 1.8)).join('');
  // head (centre 0,-136): round face, white curly wig at the sides, three-cornered hat
  const face = oval(0, -134, 17, 19);
  const wig = 'M-16 -142C-26 -144 -30 -136 -26 -130C-30 -124 -28 -116 -20 -118C-16 -120 -14 -126 -15 -132ZM16 -142C26 -144 30 -136 26 -130C30 -124 28 -116 20 -118C16 -120 14 -126 15 -132Z';
  const hat = 'M-34 -150C-24 -146 -12 -146 0 -148C12 -146 24 -146 34 -150C30 -160 22 -166 14 -172C6 -176 -6 -176 -14 -172C-22 -166 -30 -160 -34 -150Z';
  const hatBrim = 'M-34 -150C-22 -156 22 -156 34 -150';
  const faceFine = [
    'M-11 -138q4 -3 8 0M3 -138q4 -3 8 0', // shut, smiling eyes
    'M-12 -145q4 -3 8 -1M4 -146q4 -2 8 1',
    'M-7 -124q7 7 14 0',
    'M0.8 -134c2.6 1.8 2.6 3.8 -0.8 4.2',
  ];
  return {
    lines: [coatL, coatR, legs, armL, armR, tummy, shoes, hands, face, wig, hat],
    fine: [cravat, chain, chainLinks, medal, vestFlowers, vestButtons, buckles, hatBrim, 'M-24 -124q-3 -4 0 -8M24 -124q3 -4 0 -8', ...faceFine],
    washes: [
      { c: PAL.red, o: 0.82, d: coatL + coatR + armL + 'Z' + armR + 'Z' },
      { c: PAL.ochre, o: 0.32, d: tummy },
      { c: PAL.slate, o: 0.6, d: breeches },
      { c: PAL.ink, o: 0.85, d: shoes },
      { c: PAL.rose, o: 0.35, d: face + hands },
      { c: PAL.rose, o: 0.7, d: oval(-11, -128, 3.4, 2.6) + oval(11, -128, 3.4, 2.6) },
      { c: PAL.grey, o: 0.3, d: wig },
      { c: PAL.ink, o: 0.8, d: hat },
      { c: PAL.ochre, o: 1, d: chainLinks + medal + buckles + vestButtons },
      { c: PAL.rose, o: 0.9, d: vestFlowers },
    ],
    whites: [cravat, 'M-20 -28L-20 -10L-8 -10L-6 -28ZM6 -28L8 -10L20 -10L20 -28Z'],
    fills: [],
    glints: ['M-10 -164q6 -5 14 -4q-8 1 -14 4Z'],
  };
}

// ---------------------------------------------------------------------------------------------
// Simpkin's shopping basket (base at 0,0), about 40 wide: wicker, with a tall handle.
export function basket() {
  const body = 'M-18 0L-22 -20L22 -20L18 0Z';
  const handle = 'M-16 -20C-16 -46 16 -46 16 -20M-12 -20C-12 -40 12 -40 12 -20';
  return {
    lines: [body, handle],
    fine: ['M-21 -14L21 -14M-20 -8L20 -8M-10 -20L-9 0M0 -20L0 0M10 -20L9 0'],
    washes: [{ c: PAL.ochre, o: 0.8, d: body + 'M-16 -20C-16 -46 16 -46 16 -20L12 -20C12 -40 -12 -40 -12 -20Z' }],
  };
}

// ---------------------------------------------------------------------------------------------
// The front of the tailor's little shop (ground at y = 0, door centre at x = 0): a grey stone wall
// from x0 to x1 and up to y = -top, an arched door (open: a warm, lit doorway), a four-paned window to the
// right of the door with a snowy sill (withWindow; lit at night). The step sits in front of the door.
export function shopFront({ x0 = -90, x1 = 200, top = 230, open = false, night = false, withWindow = true } = {}) {
  const door = 'M-40 0L-40 -118C-40 -146 40 -146 40 -118L40 0';
  const wall = `M${x0} 0L${x0} ${-top}L${x1} ${-top}L${x1} 0Z${door}Z`;
  const win = 'M70 -150L170 -150L170 -60L70 -60Z';
  const panes = 'M103 -150L103 -60M137 -150L137 -60M70 -105L170 -105';
  const sill = 'M62 -60L178 -60L174 -50L66 -50Z';
  const snowSill = 'M62 -60C70 -66 90 -64 100 -66C120 -68 150 -64 178 -60Z';
  const step = 'M-50 0L50 0L46 8L-46 8Z';
  const lines = [`M${x0} 0L${x0} ${-top}M${x1} 0L${x1} ${-top}`, door, step];
  const fine = [];
  const washes = [
    { c: PAL.grey, o: 0.42, d: wall, rule: 'evenodd' },
    { c: PAL.grey, o: 0.6, d: step },
  ];
  if (withWindow) {
    lines.push(win, sill);
    fine.push(panes);
    washes.push({ c: night ? PAL.ochre : PAL.sky, o: night ? 0.85 : 0.3, d: win }, { c: PAL.ochre, o: 0.6, d: sill });
  }
  // a few stones in the wall
  fine.push(`M${x0 + 10} -40l20 0M${x0 + 24} -90l18 0M${x0 + 8} -150l22 0M60 -24l24 0M120 -30l20 0M180 -110l14 0M60 -190l24 0M140 -200l22 0`);
  if (open) {
    washes.push({ c: PAL.ochre, o: 0.62, d: `${door}Z` });
    const leaf = 'M-40 -118L-62 -112L-62 4L-40 0';
    lines.push(leaf);
    washes.push({ c: PAL.green, o: 0.6, d: `${leaf}Z` });
  } else {
    washes.push({ c: PAL.green, o: 0.6, d: `${door}Z` });
    fine.push('M0 -140L0 0', oval(24, -60, 3, 3));
  }
  return { lines, fine, washes, whites: withWindow ? [snowSill] : [] };
}

/** The shop sign (hook at 0,0): a board hanging from an iron bracket, painted with a pair of
 * scissors; it hangs to the right of the hook. */
export function shopSign() {
  const arm = 'M0 0L54 0M8 0L0 14';
  return merge(
    { lines: [arm, 'M8 6L52 6L52 34L8 34Z'], fine: ['M14 0L14 6M46 0L46 6'], washes: [{ c: PAL.ochre, o: 0.7, d: 'M8 6L52 6L52 34L8 34Z' }] },
    place(scissors(34), 'translate(30 20) scale(0.7)'),
  );
}
