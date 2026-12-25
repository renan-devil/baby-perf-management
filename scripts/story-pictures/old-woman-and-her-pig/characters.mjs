import { PAL, hatch, transformPath } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';
import { O_ARMS, oldWoman } from '../sweet-porridge/characters.mjs';
import { dog, pig as gubGub } from '../doctor-dolittle/characters.mjs';
import { cat, fire } from '../bremen-town-musicians/characters.mjs';
import { cow as milkyWhite } from '../jack-and-beanstalk/characters.mjs';

// The Old Woman and Her Pig: the characters and props shared by the five pictures. Each is drawn
// once and placed in each picture with a transform (place). The build only draws files named
// <n>.mjs, so this file is not a picture.
//
// Borrowed characters (their files are not changed):
//  - the old woman is the kind old woman of "Sweet Porridge" (feet at 0,0, facing us, terracotta
//    shawl over her head; arms from the shoulders at (±19, -92));
//  - the little pink pig is Gub-Gub from "Doctor Dolittle" (facing right, feet at 0,0), here also
//    sitting down and hopping;
//  - the little dog is Jip from "Doctor Dolittle" (sitting, facing right, paws at 0,0);
//  - the cat and the fire are those of "The Bremen Town Musicians";
//  - the cow is Milky-White from "Jack and the Beanstalk", painted brown;
//  - the big brown ox is the one from "The Frog and the Ox", redrawn here with his head down to drink.
export { at, compose, dot, f, limb, merge, oval, place, O_ARMS, oldWoman, dog, cat, fire };

// ---------------------------------------------------------------------------------------------
// Old woman arm poses (shoulders at ±19, -92; hands at the last point).
export const ARMS = {
  /** both hands held out a little, palms up: "Please, pig!" */
  plead: [
    [[-19, -92, 9], [-26, -80, 8.5], [-28, -68, 8.5], [-22, -58, 8.5]],
    [[19, -92, 9], [32, -86, 8.5], [44, -80, 8.5], [54, -78, 8.5]],
  ],
  /** one hand on her hip, the other held out to the right */
  ask: [
    [[-19, -92, 9], [-30, -82, 8.5], [-30, -70, 8.5], [-20, -66, 8.5]],
    [[19, -92, 9], [32, -90, 8.5], [46, -90, 8.5], [58, -92, 8.5]],
  ],
  /** one hand held out to the left */
  askL: [
    [[-19, -92, 9], [-32, -90, 8.5], [-46, -90, 8.5], [-58, -92, 8.5]],
    [[19, -92, 9], [30, -82, 8.5], [30, -70, 8.5], [20, -66, 8.5]],
  ],
  /** holding a bundle out to her right with both hands (hands at about (46, -84) and (44, -58)) */
  carry: [
    [[-19, -92, 9], [-14, -74, 8.5], [8, -62, 8.5], [30, -58, 8.5]],
    [[19, -92, 9], [30, -90, 8.5], [40, -90, 8.5], [48, -88, 8.5]],
  ],
  /** clapping: both hands together in front of her chin */
  clap: [
    [[-19, -92, 9], [-30, -82, 8.5], [-22, -76, 8.5], [-5, -82, 8.5]],
    [[19, -92, 9], [30, -82, 8.5], [22, -76, 8.5], [5, -82, 8.5]],
  ],
};

// ---------------------------------------------------------------------------------------------
// The little pink pig (Gub-Gub). pose: 'stand' (as in Doctor Dolittle), 'sit' (sitting down on his
// bottom, his snout in the air: he will not jump) or 'hop' (leaping, legs stretched out).
// Feet at 0,0, facing right; about 50 tall standing.
export function pig({ pose = 'stand', mood = 'happy' } = {}) {
  const p = gubGub({ mood });
  if (pose === 'stand') return p;
  // Gub-Gub without his four little legs (his lines are body, head, ear, then the legs), which are
  // drawn again here as his own thin straight strokes, in a new position.
  const body = { ...p, lines: p.lines.slice(0, 3) };
  if (pose === 'sit') {
    // tipped back onto his bottom, so his snout points up; front legs straight down to the ground,
    // a round thigh and the hind trotter poking forward
    const t = 'translate(2 8) rotate(-30 -22 -8)';
    const [ax, ay] = at(16, -10, t);
    const [bx, by] = at(24, -14, t);
    const front = `M${f(ax)} ${f(ay)}L${f(ax + 1)} 0M${f(bx)} ${f(by)}L${f(bx + 1)} 0`;
    const thigh = 'M-12 -22C0 -24 6 -12 2 -3';
    const foot = 'M2 -1L13 0';
    return merge(place(body, t), { lines: [front, foot], fine: [thigh] });
  }
  // hop: tipped up a little, the front legs reaching forward and the back legs kicking back
  const t = 'rotate(-14 0 -24)';
  const leg = (x, y, dx, dy) => {
    const [sx, sy] = at(x, y, t);
    return `M${f(sx)} ${f(sy)}l${dx} ${dy}`;
  };
  return merge(place(body, t), { lines: [leg(12, -8, 9, 4) + leg(20, -9, 10, 1) + leg(-16, -8, -9, 5) + leg(-6, -6, -8, 6)] });
}

/** Little lines that say "hmph!" (puffs of cross air), at (x, y), pointing right (dir 1) or left (-1). */
export function hmph(x, y, dir = 1) {
  return { fine: [`M${x} ${y}l${8 * dir} -4M${x + 1 * dir} ${y + 6}l${10 * dir} 0M${x} ${y + 12}l${8 * dir} 4`] };
}

/** Little lines of joy on each side of a point (the clapping hands), r away from it. */
export function joy(x, y, r = 14) {
  return {
    fine: [`M${x - r} ${y - 8}l-9 -6M${x - r - 2} ${y + 2}l-10 0M${x - r} ${y + 12}l-9 5M${x + r} ${y - 8}l9 -6M${x + r + 2} ${y + 2}l10 0M${x + r} ${y + 12}l9 5`],
  };
}

// ---------------------------------------------------------------------------------------------
// The wooden stile in the fence (base centre at 0,0): two tall posts, a fence rail running off to
// each side, and two wide steps to climb over. left / right: how far the fence runs on each side.
export function stile({ left = 140, right = 140 } = {}) {
  const posts = 'M-34 0L-33 -96L-25 -100L-20 -95L-21 0M20 0L21 -95L27 -100L34 -96L35 0';
  const steps = 'M-50 -28L50 -28L50 -19L-50 -19ZM-42 -58L42 -58L42 -49L-42 -49Z';
  const props = 'M-46 -19L-46 0M46 -19L46 0';
  const board = (x1, x2, y) => `M${x1} ${y - 4}L${x2} ${y - 5}L${x2} ${y + 3}L${x1} ${y + 4}Z`;
  const rails = board(-left, -33, -74) + board(-left, -33, -40) + board(35, right, -74) + board(35, right, -40);
  const wood = `${posts.replace(/M/g, 'Z M').slice(2)}Z`;
  return {
    lines: [posts, steps],
    fine: [rails, props, 'M-28 -82l0 10M27 -64l1 10M-38 -24l14 0M10 -54l16 0'],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: wood },
      { c: PAL.ochre, o: 0.3, d: wood },
      { c: PAL.terracotta, o: 0.4, d: rails },
      { c: PAL.ochre, o: 0.85, d: steps },
      { c: PAL.terracotta, o: 0.3, d: steps },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// The ground: a soft green band with a line along it, at height y.
export function meadow(y = 262) {
  const line = `M0 ${y}C80 ${y - 4} 170 ${y + 2} 250 ${y - 2}C320 ${y - 5} 360 ${y} 400 ${y - 3}`;
  const fill = `M0 ${y - 4}C80 ${y - 8} 170 ${y - 2} 250 ${y - 6}C320 ${y - 9} 360 ${y - 4} 400 ${y - 7}L400 300L0 300Z`;
  return {
    lines: [line],
    fine: [hatch(14, y + 22, 390, y + 24, 11, 7, 168, 7)],
    washes: [{ c: PAL.green, o: 0.42, d: fill }],
  };
}

// ---------------------------------------------------------------------------------------------
// The big brown ox, as in "The Frog and the Ox" (hooves at y = 0, facing left, about 200 long), here
// with his head lowered to drink: the head, horns, ear, muzzle and eye turn down around the neck.
const oBody = 'M-50 -112C-20 -124 40 -122 66 -112C82 -104 84 -72 72 -58C44 -50 -10 -50 -42 -56';
const oBodyFill = `${oBody}C-56 -62 -60 -100 -50 -112Z`;
const oHead =
  'M-46 -114C-58 -118 -74 -112 -82 -100C-88 -90 -94 -78 -98 -68C-102 -58 -96 -50 -86 -51C-76 -52 -66 -58 -56 -66C-50 -70 -44 -72 -40 -70';
const oHeadFill = `${oHead}C-36 -86 -38 -104 -46 -114Z`;
const oMuzzle = 'M-97 -70C-102 -59 -96 -50 -86 -51C-80 -52 -76 -55 -74 -60C-80 -66 -88 -70 -97 -70Z';
const oHorns = 'M-70 -110C-74 -122 -66 -132 -56 -130C-50 -129 -50 -122 -55 -122M-80 -104C-90 -110 -96 -122 -90 -128C-86 -132 -80 -129 -82 -124';
const oHornsFill =
  'M-70 -110C-74 -122 -66 -132 -56 -130C-50 -129 -50 -122 -55 -122C-60 -124 -63 -116 -64 -108ZM-80 -104C-90 -110 -96 -122 -90 -128C-86 -132 -80 -129 -82 -124C-86 -120 -82 -112 -76 -107Z';
const oEar = 'M-58 -106C-50 -112 -40 -112 -36 -106C-42 -100 -52 -100 -58 -106Z';
const oLegs = [
  limb([[-34, -60, 17], [-36, -30, 14], [-36, -4, 13]]),
  limb([[-16, -58, 16], [-16, -30, 13], [-15, -4, 12]]),
  limb([[44, -62, 20], [46, -32, 14], [44, -4, 13]]),
  limb([[62, -66, 18], [64, -34, 13], [64, -4, 12]]),
];
const oHooves = [-36, -15, 44, 64].map((x) => `M${x - 7} -6L${x + 7} -6L${x + 7.5} 0L${x - 7.5} 0Z`).join('');
const oTail = 'M74 -104C84 -96 86 -80 84 -62';
const oTuft = 'M84 -64C80 -58 80 -50 84 -46C88 -50 90 -58 84 -64Z';
const oMarks = 'M-30 -96C-22 -100 -14 -100 -6 -96M14 -104C24 -107 34 -106 42 -102';

const oxHead = (dip) => `translate(${-dip * 0.5} ${dip * 0.55}) rotate(${-dip} -44 -96)`;

export function oxDrinking({ dip = 40 } = {}) {
  const h = oxHead(dip);
  const H = (d) => transformPath(d, h);
  // eyes shut, drinking happily
  const [ex, ey] = at(-72, -92, h);
  const eye = `M${f(ex - 4)} ${f(ey)}q4 3 8 0`;
  // the neck, stretched down from the front of his body to the back of his lowered head
  const [tx, ty] = at(-46, -114, h);
  const [bx, by] = at(-40, -70, h);
  const neckTop = `M-48 -112C${f((tx - 48) / 2 - 6)} ${f((ty - 112) / 2 - 4)} ${f(tx + 4)} ${f(ty - 2)} ${f(tx)} ${f(ty)}`;
  const neckLow = `M-40 -58C-46 -54 ${f(bx + 6)} ${f(by + 2)} ${f(bx)} ${f(by)}`;
  const neckFill = `${neckTop}L${f(bx)} ${f(by)}C${f(bx + 6)} ${f(by + 2)} -46 -54 -40 -58L-36 -84Z`;
  return {
    lines: [...oLegs, oBody, neckTop, neckLow, H(oHead), H(oHorns), oTail],
    fine: [H(oMuzzle), H(oEar), oHooves, oTuft, oMarks, eye],
    washes: [
      ...[oBodyFill, neckFill, H(oHeadFill), oLegs.map((d) => `${d}Z`).join('') + H(oEar) + oTuft].map((d) => ({ c: PAL.terracotta, o: 0.7, d })),
      { c: PAL.grey, o: 0.45, d: oBodyFill },
      { c: PAL.rose, o: 0.6, d: H(oMuzzle) },
      { c: PAL.ochre, o: 0.6, d: H(oHornsFill) },
      { c: PAL.slate, o: 0.85, d: oHooves },
    ],
  };
}

/** Where the ox's muzzle tip ends up (for the ripples), in the ox's own coordinates. */
export const oxMouth = ({ dip = 40 } = {}) => at(-96, -56, oxHead(dip));

// ---------------------------------------------------------------------------------------------
// A pond: a flat blue oval centred at (0,0), w wide, with ripple lines and a few reeds at the back.
export function pond(w = 150, h = 30) {
  const d = oval(0, 0, w / 2, h / 2);
  const ripples = `M${-w * 0.3} ${-h * 0.05}q${w * 0.08} -3 ${w * 0.16} 0M${w * 0.05} ${h * 0.22}q${w * 0.08} -3 ${w * 0.16} 0M${-w * 0.12} ${-h * 0.3}q${w * 0.06} -2 ${w * 0.12} 0`;
  return {
    lines: [d],
    fine: [ripples],
    washes: [{ c: PAL.sky, o: 0.85, d }, { c: PAL.slate, o: 0.2, d: oval(-w * 0.1, h * 0.1, w * 0.36, h * 0.3) }],
  };
}

/** Reeds standing at (x, y), n of them. */
export function reeds(x, y, n = 3, h = 40) {
  let d = '';
  let tops = '';
  for (let i = 0; i < n; i++) {
    const rx = x + i * 7 - (n - 1) * 3.5;
    const k = h * (0.8 + ((i * 37) % 10) / 25);
    d += `M${rx} ${y}q${(i - 1) * 2} ${-k / 2} ${(i - 1) * 3} ${-k}`;
    if (i % 2 === 0) tops += oval(rx + (i - 1) * 3, y - k - 4, 2.6, 7);
  }
  return { fine: [d], lines: [tops], washes: [{ c: PAL.terracotta, o: 0.8, d: tops }] };
}

// ---------------------------------------------------------------------------------------------
// The cow: Milky-White from "Jack and the Beanstalk" (feet at 0,0, facing left, face turned to us),
// painted brown with darker brown patches.
export function brownCow() {
  const c = milkyWhite();
  const washes = c.washes.map((w, i) => {
    if (i === 0) return { ...w, c: PAL.terracotta, o: 0.6 }; // the patches
    if (i === 1) return { ...w, c: PAL.slate, o: 0.35 };
    if (i === 6) return { ...w, c: PAL.terracotta, o: 0.5 }; // the coat
    return w;
  });
  return { ...c, washes: [...washes, { c: PAL.ochre, o: 0.3, d: c.washes[6].d }] };
}

// ---------------------------------------------------------------------------------------------
/** A bundle of golden hay tied with a string, centre at (0,0), about 56 wide and 34 tall. */
export function hay() {
  const d = 'M-28 -6C-30 -14 -22 -20 -12 -18C-6 -24 8 -24 14 -18C24 -20 32 -12 28 -4C32 4 24 14 14 12C6 18 -8 18 -14 12C-24 14 -32 6 -28 -6Z';
  const straws = 'M-24 -8l-8 -6M-18 -16l-4 -9M-4 -20l0 -8M10 -19l4 -8M22 -12l8 -6M26 4l9 2M-26 4l-9 3M-10 14l-3 7M8 15l3 7';
  const inside = 'M-20 -4q10 -4 20 -2M-4 4q12 -4 22 0M-16 8q6 -2 10 0';
  const string = 'M-4 -20C-8 -6 -8 6 -4 16';
  return {
    lines: [d],
    fine: [straws, inside, string],
    washes: [{ c: PAL.ochre, o: 0.85, d }, { c: PAL.red, o: 0.7, d: 'M-6 -20C-10 -6 -10 6 -6 16L-2 16C-6 6 -6 -6 -2 -20Z' }],
  };
}

/** A saucer on the ground (centre at 0,0), empty, about 34 wide. */
export function saucer() {
  const rim = oval(0, 0, 17, 5);
  const well = oval(0, -0.5, 10, 2.6);
  const foot = 'M-9 4C-8 7 8 7 9 4';
  return {
    lines: [rim, foot],
    fine: [well],
    washes: [{ c: PAL.sky, o: 0.45, d: rim }],
    whites: [well],
  };
}

/** "Crackle!" sparks: little dashes flying up from the fire at (x, y), w wide. */
export function crackle(x, y) {
  return {
    once: [`M${x - 18} ${y - 10}l-4 -6M${x + 20} ${y - 14}l5 -6M${x - 6} ${y - 30}l-2 -6M${x + 8} ${y - 34}l3 -5M${x - 26} ${y - 26}l-5 -3M${x + 28} ${y - 30}l5 -3`],
  };
}
