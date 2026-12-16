import { PAL, transformPath } from '../lib.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Tiger, the Brahmin and the Jackal: the Tiger, the Brahmin, the little Jackal, the wooden cage
// and the old Buffalo, shared by the five pictures. Each is drawn once here and placed in each picture
// with a transform (place). The build only draws files named <n>.mjs, so this file is not a picture.
// Everyone stands with their feet on y = 0 and faces right (+x); flip with scale(-1 1).

export { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

const wash = (c, o, d) => ({ c, o, d });
const closed = (d) => `${d}Z`;
const mirror = (d) => transformPath(d, 'scale(-1 1)');

// ---------------------------------------------------------------------------------------------
// The Tiger's head, seen from the front (centre of the face at 0,0), about 80 wide: orange fur with
// black stripes, fluffy white cheeks and muzzle, round ears, a pink nose and amber eyes.
//   mood: 'beg' (big pleading eyes under worried brows, a small wobbly mouth)
//         'lick' (sly half-closed eyes, a toothy grin, his tongue licking his lips)
//         'cross' (caught again: cross brows, eyes wide, a sulky little frown)
//   look: how far his pupils slide to the right (negative: to the left)
const tHead =
  'M-28 -12C-30 -28 -16 -36 0 -36C16 -36 30 -28 28 -12C32 -6 36 0 34 5L41 9L33 13L37 19L24 22C16 30 8 32 0 32C-8 32 -16 30 -24 22L-37 19L-33 13L-41 9L-34 5C-36 0 -32 -6 -28 -12Z';
const tEarL = 'M-25 -24C-33 -30 -35 -44 -26 -47C-20 -48 -15 -43 -13 -34';
const tEarInL = 'M-24 -28C-29 -33 -30 -41 -25 -42C-21 -42 -18 -38 -17 -34Z';
const tEars = `${tEarL}${mirror(tEarL)}`;
const tEarsIn = `${tEarInL}${mirror(tEarInL)}`;
const tEarsFill = `${tEarL}Z${mirror(tEarL)}Z`;
const tCheeks = 'M-30 8C-26 20 -12 28 0 28C12 28 26 20 30 8C22 14 12 15 0 12C-12 15 -22 14 -30 8Z';
const tMuzzle = 'M-15 11C-17 3 -7 -1 0 3C7 -1 17 3 15 11C13 19 -13 19 -15 11Z';
const tNose = 'M-6.5 1.5L6.5 1.5C6.5 5.5 2.5 8 0 8C-2.5 8 -6.5 5.5 -6.5 1.5Z';
const tWhiskers = 'M-13 11l-17 -3M-13 14l-17 3M13 11l17 -3M13 14l17 3';
const tSpots = dot(-7, 10, 0.8) + dot(-10, 13, 0.8) + dot(7, 10, 0.8) + dot(10, 13, 0.8);
// stripes: on the forehead, above the eyes and on the cheeks (solid ink)
const tStripeHalf =
  'M-14 -33Q-12 -26 -7 -22Q-9 -28 -9 -34Z' +
  'M-24 -22Q-18 -20 -15 -15Q-21 -17 -26 -16Z' +
  'M-37 4Q-30 2 -24 0Q-30 6 -36 8Z' +
  'M-35 14Q-28 13 -22 10Q-28 17 -33 18Z';
const tStripes = `M-4 -36L0 -24L4 -36Z${tStripeHalf}${mirror(tStripeHalf)}`;

function tigerHead({ mood = 'beg', look = 0 } = {}) {
  const fine = [tWhiskers, tNose];
  const whites = [tCheeks, tMuzzle];
  const washes = [
    wash(PAL.terracotta, 0.78, `${tHead}${tEarsFill}`),
    wash(PAL.ochre, 0.45, `${tHead}${tEarsFill}`),
    wash(PAL.rose, 0.8, tEarsIn),
    wash(PAL.rose, 0.95, tNose),
  ];
  const fills = [tStripes, tSpots];
  const glints = [];
  const eye = (x, r, lid) => {
    const e = oval(x, -8, 6, r);
    fine.push(e);
    washes.push(wash(PAL.ochre, 0.7, e));
    if (lid) {
      // a heavy upper lid: only the bottom half of the eye shows
      whites.push(`M${x - 6} -8C${x - 6} ${-8 + r * 1.3} ${x + 6} ${-8 + r * 1.3} ${x + 6} -8Z`);
      fine.push(`M${x - 6.5} -8.5L${x + 6.5} -8.5`);
      fills.push(dot(x + look, -5.6, 2.2));
      glints.push(dot(x + look - 0.7, -6.2, 0.6));
    } else {
      whites.push(e);
      fills.push(dot(x + look, -8, 3.2));
      glints.push(dot(x + look - 1, -9.4, 1.1));
    }
  };
  if (mood === 'beg') {
    eye(-11, 6.4, false);
    eye(11, 6.4, false);
    fine.push('M-19 -16Q-12 -17 -6 -22M19 -16Q12 -17 6 -22', 'M0 8L0 11M-5 15Q-2.5 12 0 11Q2.5 12 5 15');
  } else if (mood === 'lick') {
    eye(-11, 5, true);
    eye(11, 5, true);
    // a wide grin with two little fangs, and the tongue curling out to lick his lips
    const grin = 'M-17 12C-12 24 12 24 17 12C10 15 -10 15 -17 12Z';
    const tongue = 'M6 16C12 21 23 19 25 10C26 4 21 1 18 5C17 10 12 14 6 14Z';
    fine.push('M-19 -16Q-13 -22 -5 -18M19 -16Q13 -22 5 -18', 'M0 8L0 13', grin, tongue, 'M-10 14.5l1.5 4l1.5 -3.6M3 14.6l1.5 3.6l1.5 -4');
    washes.push(wash(PAL.red, 0.8, grin), wash(PAL.rose, 0.95, tongue));
    whites.push('M-10 14.5l1.5 4l1.5 -3.6ZM3 14.6l1.5 3.6l1.5 -4Z');
  } else {
    eye(-11, 6.4, false);
    eye(11, 6.4, false);
    fine.push('M-19 -20Q-12 -15 -4 -14M19 -20Q12 -15 4 -14', 'M0 8L0 12M-6 17Q0 11 6 17');
  }
  return { lines: [tHead, tEars], fine, whites, washes, fills, glints };
}

// The Tiger sitting up on his haunches, seen from the front (feet at y = 0, head centre at 0,-112),
// about 150 tall. paws: 'beg' (front paws pressed together under his chin) or 'down' (on the ground
// between his feet). His tail curls round on the ground to his left (+x).
const tsBody = 'M-22 -82C-40 -70 -50 -40 -54 -14C-56 -4 -50 0 -40 0L40 0C50 0 56 -4 54 -14C50 -40 40 -70 22 -82';
const tsBodyFill = `${tsBody}C12 -86 -12 -86 -22 -82Z`;
const tsBelly = 'M-16 -76C-28 -50 -28 -20 -20 0L20 0C28 -20 28 -50 16 -76C8 -80 -8 -80 -16 -76Z';
const tsHaunch = 'M-50 -14C-56 -30 -46 -48 -32 -44M50 -14C56 -30 46 -48 32 -44';
const tsFeet = 'M-56 0C-64 0 -64 -10 -56 -10L-36 -10C-30 -10 -30 0 -36 0ZM56 0C64 0 64 -10 56 -10L36 -10C30 -10 30 0 36 0Z';
const tsToes = 'M-56 0l0 -4M-50 0l0 -4M56 0l0 -4M50 0l0 -4';
const tsTail = limb([[46, -6, 11], [66, -4, 10], [80, -12, 9], [84, -28, 8], [78, -40, 7]]);
const tsTailRings = 'M60 -9l2 10M70 -8l3 9M79 -20l9 -2M80 -31l8 3';
const tsTailTip = 'M76 -37C74 -42 76 -46 80 -47C84 -44 84 -40 82 -36Z';
const tsSideStripes =
  'M-47 -40Q-38 -40 -32 -45Q-36 -36 -49 -33Z' +
  'M-52 -24Q-42 -24 -36 -28Q-40 -20 -53 -17Z' +
  'M-41 -63Q-34 -62 -28 -66Q-31 -58 -43 -57Z';
const tsStripes = `${tsSideStripes}${mirror(tsSideStripes)}`;
const T_BEG = [
  [[-24, -74, 16], [-30, -52, 14], [-12, -58, 12]],
  [[24, -74, 16], [30, -52, 14], [12, -58, 12]],
];
const tsPawsBeg = oval(-6, -66, 7, 11) + oval(6, -66, 7, 11);
const tsPawsBegToes = 'M-10 -75l3 2M-12 -70l3 1M10 -75l-3 2M12 -70l-3 1';
const T_DOWN = [
  [[-20, -74, 15], [-18, -40, 13], [-16, -8, 12]],
  [[20, -74, 15], [18, -40, 13], [16, -8, 12]],
];
const tsPawsDown = oval(-15, -6, 10, 6) + oval(15, -6, 10, 6);

export const TIGER_SIT_HEAD = [0, -112];

export function tigerSitting({ mood = 'beg', look = 0, paws = 'beg' } = {}) {
  const fur = `${tsBodyFill}${tsFeet}${tsTail}Z`;
  const arms = (paws === 'beg' ? T_BEG : T_DOWN).map(limb);
  const pawD = paws === 'beg' ? tsPawsBeg : tsPawsDown;
  const body = {
    lines: [tsTail, tsBody, tsFeet],
    fine: [tsHaunch, tsToes, tsTailRings],
    washes: [wash(PAL.terracotta, 0.78, fur), wash(PAL.ochre, 0.45, fur), wash(PAL.ink, 0.85, tsTailTip)],
    whites: [tsBelly],
    fills: [tsStripes],
  };
  const front = {
    lines: [...arms, pawD],
    fine: paws === 'beg' ? [tsPawsBegToes] : ['M-19 -2l0 -4M-13 -2l0 -4M13 -2l0 -4M19 -2l0 -4'],
    washes: [wash(PAL.terracotta, 0.78, arms.map(closed).join('') + pawD), wash(PAL.ochre, 0.45, arms.map(closed).join('') + pawD)],
    fills: ['M-30 -64Q-24 -60 -22 -54Q-28 -57 -32 -60ZM30 -64Q24 -60 22 -54Q28 -57 32 -60Z'],
  };
  const head = place(tigerHead({ mood, look }), `translate(${TIGER_SIT_HEAD.join(' ')})`);
  return merge(body, front, head);
}

// The Tiger standing on all fours (side view, facing right, feet at y = 0), about 190 long with his
// tail, his head turned to us at (76, -100). His tail swings up behind him.
const tbBody = 'M-70 -84C-50 -102 24 -104 52 -96C70 -90 78 -76 74 -62C70 -50 60 -44 50 -42C20 -38 -30 -38 -60 -42C-76 -46 -84 -66 -70 -84Z';
// the outline drawn in ink: round his back and chest, and the belly between the legs
const tbBack = 'M-50 -42C-74 -46 -84 -66 -70 -84C-50 -102 12 -104 36 -100M73 -64C71 -56 70 -50 68 -47';
const tbBellyLine = 'M-26 -41C-6 -39 12 -39 28 -41';
const tbBelly = 'M-26 -42C-6 -40 12 -40 28 -42C20 -50 -10 -52 -26 -48Z';
const tbLegs = [
  [[-60, -46, 21], [-64, -24, 17], [-60, -6, 16]],
  [[-36, -46, 21], [-32, -24, 17], [-34, -6, 16]],
  [[38, -46, 20], [36, -24, 16], [34, -6, 15]],
  [[58, -48, 20], [62, -24, 16], [64, -6, 15]],
];
const tbFeet = [oval(-58, -5, 12, 6.5), oval(-31, -5, 12, 6.5), oval(37, -5, 12, 6.5), oval(68, -5, 12, 6.5)];
const tbTail = limb([[-72, -74, 12], [-94, -80, 11], [-104, -98, 10], [-98, -116, 9], [-86, -122, 8]]);
const tbTailRings = 'M-84 -73l-3 10M-98 -86l-10 5M-106 -104l10 1M-94 -121l2 9';
const tbTailTip = 'M-88 -116C-90 -124 -84 -130 -80 -126C-79 -121 -81 -117 -86 -114Z';
const tbStripes = [-50, -32, -14, 4, 22, 40]
  .map((x, i) => `M${x - 4} ${f(-98 + Math.abs(i - 2.5) * 0.8)}Q${x + 2} -84 ${x - 2} -68Q${x + 6} -82 ${x + 4} ${f(-99 + Math.abs(i - 2.5) * 0.8)}Z`)
  .join('');
const tbLegStripes = 'M-72 -30l10 2l-10 2ZM-44 -30l10 2l-10 2ZM26 -32l10 2l-10 2ZM50 -32l10 2l-10 2Z';
export const TIGER_STAND_HEAD = [76, -100];

export function tigerStanding({ mood = 'lick', look = 0, headScale = 1.1 } = {}) {
  const legs = tbLegs.map(limb);
  const fur = `${tbBody}${legs.map(closed).join('')}${tbFeet.join('')}${tbTail}Z`;
  const body = {
    lines: [legs[0], legs[2], tbTail, tbBack, tbBellyLine, legs[1], legs[3], ...tbFeet],
    fine: [tbTailRings, 'M-61 -1l0 -4M-55 -1l0 -4M-34 -1l0 -4M-28 -1l0 -4M40 -1l0 -4M34 -1l0 -4M71 -1l0 -4M65 -1l0 -4'],
    washes: [wash(PAL.terracotta, 0.78, fur), wash(PAL.ochre, 0.45, fur), wash(PAL.ink, 0.85, tbTailTip)],
    whites: [tbBelly],
    fills: [tbStripes, tbLegStripes],
  };
  const head = place(tigerHead({ mood, look }), `translate(${TIGER_STAND_HEAD.join(' ')}) scale(${headScale})`);
  return merge(body, head);
}

// ---------------------------------------------------------------------------------------------
// The Brahmin (feet at 0,0, facing right), about 165 tall: a kind old teacher, bald with a little
// white tuft, a long white beard, a red mark on his brow, an ochre shawl over a white dhoti, and a
// knobbly walking stick.
//   mood: 'kind' | 'startled' | 'sad' | 'smile'
//   arms: 'stick' (leaning on the stick in his front hand)
//         'ask' (stick in his back hand, his front hand held out open: "Is it fair?")
//         'startled' (both hands up, no stick: he has dropped it)
//         'thanks' (stick in his back hand, his front hand on his heart)
//   look: how far his eyes look to his front (+x)
const bFace = 'M-14 -146C-15 -159 -8 -164 0 -164C8 -164 15 -159 14 -146C14 -140 12 -136 10 -134';
const bFaceFill = 'M-14 -146C-15 -159 -8 -164 0 -164C8 -164 15 -159 14 -146C14 -138 10 -132 0 -132C-10 -132 -14 -138 -14 -146Z';
const bEars = 'M-14 -149q-5 -1 -5 5q0 4 4 4M14 -149q5 -1 5 5q0 4 -4 4';
const bTuft = 'M-2 -164C-4 -170 2 -174 6 -170C4 -170 3 -168 4 -165';
const bBeard = 'M-14 -142C-18 -128 -14 -112 -6 -100C-4 -96 -2 -94 0 -92C2 -94 4 -96 6 -100C14 -112 18 -128 14 -142C10 -136 -10 -136 -14 -142Z';
const bBeardCurls = 'M-8 -126q2 4 0 8M0 -122q2 4 0 8M7 -126q-2 4 0 8M-4 -110q2 3 0 6M4 -110q-2 3 0 6';
const bMoustache = 'M-9 -139Q-4 -142 0 -139Q4 -142 9 -139Q6 -134 0 -136Q-6 -134 -9 -139Z';
const bTilak = 'M-6 -157L6 -157L6 -154L-6 -154Z';
const bShawl = 'M-18 -124C-27 -120 -30 -104 -30 -86C-30 -76 -29 -70 -26 -64L26 -66C29 -82 29 -104 26 -118C22 -126 -10 -128 -18 -124Z';
const bShawlFold = 'M-26 -118C-10 -100 8 -86 24 -72M-28 -98C-16 -88 -4 -80 6 -74';
const bDhoti = 'M-25 -66C-27 -44 -26 -24 -22 -10L-6 -10L0 -34L6 -10L22 -10C26 -24 27 -44 25 -66Z';
const bDhotiFolds = 'M-14 -60C-12 -46 -10 -30 -12 -14M12 -60C10 -46 10 -30 12 -14M-20 -64C-8 -58 8 -58 20 -64';
const bLegs = 'M-15 -10L-15 -3M-9 -10L-9 -3M9 -10L9 -3M15 -10L15 -3';
const bLegsFill = 'M-15 -10L-9 -10L-9 -3L-15 -3ZM9 -10L15 -10L15 -3L9 -3Z';
const bFeet = 'M-17 -3C-17 -6 -6 -6 -4 -2L-4 0L-17 0ZM9 -3C9 -6 20 -6 22 -2L22 0L9 0Z';
const SKIN = (d) => [wash(PAL.terracotta, 0.42, d), wash(PAL.ochre, 0.3, d)];

const B_ARMS = {
  // [front arm, back arm]: centrelines from the shoulders
  stick: [[[20, -118, 10], [28, -100, 8], [34, -82, 7]], [[-20, -118, 10], [-27, -100, 8], [-29, -82, 7]]],
  ask: [[[20, -118, 10], [34, -108, 8], [50, -104, 7]], [[-20, -118, 10], [-28, -100, 8], [-32, -82, 7]]],
  startled: [[[20, -118, 10], [34, -130, 8], [32, -150, 7]], [[-20, -118, 10], [-34, -130, 8], [-32, -150, 7]]],
  thanks: [[[20, -118, 10], [24, -104, 8], [10, -106, 7]], [[-20, -118, 10], [-28, -100, 8], [-32, -82, 7]]],
};
// the walking stick for each pose: [x, y] of its foot and top
const B_STICK = { stick: [[40, 0], [33, -128]], ask: [[-38, 0], [-31, -126]], thanks: [[-38, 0], [-31, -126]] };

/** The walking stick, a knobbly stick from (x0, y0) to (x1, y1). */
export function walkingStick(x0, y0, x1, y1) {
  const p = (t, w) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, w];
  const s = limb([p(0, 4.5), p(0.5, 5), p(0.95, 5), p(1, 7)]);
  const [kx, ky] = p(0.4, 0);
  const [jx, jy] = p(0.75, 0);
  return {
    lines: [s],
    fine: [`M${f(kx)} ${f(ky)}l4 -3M${f(jx)} ${f(jy)}l-4 -3`],
    washes: [wash(PAL.terracotta, 0.75, `${s}Z`), wash(PAL.ochre, 0.45, `${s}Z`)],
  };
}

function brahminFace({ mood, look }) {
  const fine = [bBeardCurls, 'M-10 -134q0 3 2 4M10 -134q0 3 -2 4'];
  const fills = [];
  const glints = [];
  const whites = [bBeard, bMoustache];
  const washes = [wash(PAL.red, 0.85, dot(0, -159, 1.6)), wash(PAL.ochre, 0.7, bTilak)];
  const dx = look;
  // white bushy brows
  const brows = {
    kind: 'M-11 -152Q-7 -156 -3 -153M3 -153Q7 -156 11 -152',
    startled: 'M-11 -155Q-7 -159 -3 -155M3 -155Q7 -159 11 -155',
    sad: 'M-11 -150Q-7 -151 -3 -154M3 -154Q7 -151 11 -150',
    smile: 'M-11 -152Q-7 -155 -3 -152M3 -152Q7 -155 11 -152',
  }[mood];
  fine.push(brows);
  if (mood === 'smile') {
    fine.push('M-10 -146q3 -3 6 0M4 -146q3 -3 6 0', 'M-5 -135Q0 -131 5 -135');
  } else if (mood === 'startled') {
    for (const x of [-6.5, 6.5]) {
      whites.push(dot(x + dx * 0.4, -146, 3.4));
      fine.push(dot(x + dx * 0.4, -146, 3.4));
      fills.push(dot(x + dx, -146, 1.5));
    }
    const o = oval(0, -132, 3, 4);
    fills.push(o);
  } else {
    for (const x of [-6.5, 6.5]) {
      fills.push(dot(x + dx, -146, 1.7));
      glints.push(dot(x + dx - 0.5, -146.6, 0.5));
    }
    if (mood === 'kind') fine.push('M-12 -143l-2 2M12 -143l2 2');
    fine.push(mood === 'sad' ? 'M-4 -133Q0 -136 4 -133' : 'M-4 -134Q0 -130.5 4 -134');
  }
  // the nose, turned a little to the way he looks
  fine.push(`M${f(dx * 0.4)} -149q${f(2 + dx * 0.4)} 5 ${f(dx * 0.2)} 7`);
  return { fine, fills, glints, whites, washes };
}

export function brahmin({ mood = 'kind', arms = 'stick', look = 1.5 } = {}) {
  const [front, back] = B_ARMS[arms].map(limb);
  const hand = (pts, i) => {
    const [x, y] = pts[pts.length - 1];
    // asking: his front hand open, palm up, like a little cup
    if (arms === 'ask' && i === 0) return `M${x - 4} ${y - 3}C${x - 4} ${y + 5} ${x + 8} ${y + 5} ${x + 11} ${y - 4}C${x + 6} ${y - 1} ${x + 1} ${y - 2} ${x - 4} ${y - 3}Z`;
    return dot(x, y, 4.6);
  };
  const hands = B_ARMS[arms].map(hand).join('');
  const skin = `${bFaceFill}${front}Z${back}Z${hands}${bLegsFill}${bFeet}`;
  const parts = [];
  const st = B_STICK[arms];
  if (st) parts.push(walkingStick(st[0][0], st[0][1], st[1][0], st[1][1]));
  const body = {
    lines: [bDhoti, bShawl, bLegs, bFeet, bFace, bEars, bBeard, back, front],
    fine: [bShawlFold, bDhotiFolds, bTuft, bMoustache, hands, mood === 'startled' ? 'M-44 -156l-6 -4M-46 -146l-8 0M44 -156l6 -4M46 -146l8 0' : ''].filter(Boolean),
    washes: [
      wash(PAL.grey, 0.18, bDhoti),
      ...SKIN(skin),
      wash(PAL.ochre, 0.85, bShawl),
      wash(PAL.terracotta, 0.3, bShawl),
    ],
    whites: [bTuft + 'Z'],
  };
  return merge(body, ...parts, brahminFace({ mood, look }));
}

// ---------------------------------------------------------------------------------------------
// The little Jackal (feet at y = 0, facing right), about 80 long: sandy-gold and grey, with very big
// pointy ears, thin legs, a white chest and a bushy tail with a dark tip.
//   pose: 'trot' (on four legs, mid-step) | 'push' (up on his hind legs, both front paws stretched
//   forward to push, his paws at about (40, -62))
// the body and neck, drawn open where the head sits on the neck
const jBody = 'M28 -63C24 -60 20 -56 14 -52C4 -54 -20 -54 -30 -46C-36 -42 -34 -32 -26 -28C-14 -24 16 -24 28 -30C32 -40 36 -50 40 -57';
const jBodyFill = `${jBody}Z`;
const jSaddle = 'M-28 -46C-18 -53 4 -54 14 -52C6 -45 -14 -42 -30 -38Z';
const jChest = 'M40 -57C36 -50 32 -40 28 -30C22 -36 22 -48 30 -56Z';
const jHead = 'M22 -60C22 -70 30 -75 38 -73L58 -64C61 -62 59 -58 55 -58L40 -54C30 -52 22 -54 22 -60Z';
const jEars = 'M26 -69L20 -96L35 -73M33 -73L41 -100L45 -71';
const jEarsIn = 'M26 -73L23 -89L31 -74ZM36 -74L41 -93L42 -73Z';
const jJaw = 'M40 -55C46 -55 50 -57 54 -58';
const jTail = limb([[-28, -42, 8], [-44, -44, 13], [-58, -40, 13], [-70, -30, 8]]);
const jTailTip = 'M-64 -36C-70 -34 -74 -30 -72 -26C-68 -26 -64 -30 -62 -34Z';
const J_NECK = [32, -60]; // where the head sits on the neck
const J_TROT = [
  [[-24, -34, 10], [-36, -16, 5], [-42, -4, 4.5]],
  [[-18, -34, 10], [-16, -16, 5], [-10, -3, 4.5]],
  [[18, -32, 8], [12, -16, 5], [6, -3, 4.5]],
  [[24, -32, 8], [32, -18, 5], [38, -6, 4.5]],
];
const coatWashes = (coat, saddle, tip) => [
  wash(PAL.ochre, 0.62, coat),
  wash(PAL.grey, 0.3, coat),
  wash(PAL.grey, 0.7, saddle),
  wash(PAL.ink, 0.7, tip),
];

function jackalHead({ mood = 'happy' } = {}) {
  const fine = [jJaw];
  const fills = [dot(58.5, -62, 2.2)];
  const glints = [];
  if (mood === 'pleased') {
    fine.push('M35 -66q3 -3 6 0', 'M44 -57q4 2 8 -1');
  } else {
    fills.push(dot(39, -66, 2));
    glints.push(dot(38.4, -66.6, 0.6));
    fine.push('M44 -57q4 2 8 -1');
  }
  const fur = `${jHead}${jEars}Z`;
  return {
    lines: [jHead, jEars],
    fine,
    washes: [wash(PAL.ochre, 0.62, fur), wash(PAL.grey, 0.3, fur), wash(PAL.ink, 0.6, jEarsIn)],
    whites: ['M40 -55C46 -55 50 -57 54 -58C50 -60 44 -60 40 -58Z'],
    fills,
    glints,
  };
}

// the 'push' pose: his body turns up about his hip, his front legs stretch out level
const J_HIP = [-22, -32];
const J_UP = `rotate(-55 ${J_HIP.join(' ')})`;
const jShoulder = transformPath('M22 -40', J_UP).split(' ').slice(1).map(Number);

export function jackal({ pose = 'trot', mood = 'happy' } = {}) {
  if (pose === 'trot') {
    const legs = J_TROT.map(limb);
    const coat = `${jBodyFill}${jTail}Z${legs.map(closed).join('')}`;
    return merge(
      {
        lines: [legs[0], legs[2], jTail, jBody, legs[1], legs[3]],
        washes: coatWashes(coat, jSaddle, jTailTip),
        whites: [jChest],
      },
      jackalHead({ mood }),
    );
  }
  const hind = [limb([[-24, -36, 11], [-30, -18, 6], [-22, -3, 5]]), limb([[-18, -36, 11], [-12, -18, 6], [-6, -3, 5]])];
  const feet = 'M-26 -1L-14 -1M-10 -1L2 -1';
  const body = transformPath(jBody, J_UP);
  const tail = limb([[-26, -34, 8], [-42, -28, 12], [-54, -18, 12], [-62, -6, 7]]);
  const tailTip = 'M-58 -10C-64 -8 -66 -4 -64 -1C-60 -1 -57 -5 -56 -8Z';
  const [sx, sy] = jShoulder;
  const arms = [
    limb([[sx - 4, sy + 2, 9], [sx + 12, sy + 2, 5.5], [sx + 28, sy, 5]]),
    limb([[sx, sy + 8, 9], [sx + 14, sy + 10, 5.5], [sx + 30, sy + 10, 5]]),
  ];
  const coat = `${body}Z${tail}Z${hind.map(closed).join('')}${arms.map(closed).join('')}`;
  const [nx, ny] = transformPath(`M${J_NECK.join(' ')}`, J_UP).split(' ').slice(1).map(Number);
  const head = place(jackalHead({ mood }), `translate(${f(nx)} ${f(ny)}) rotate(-12) translate(${-J_NECK[0]} ${-J_NECK[1]})`);
  return merge(
    {
      lines: [hind[0], tail, body, hind[1], feet, arms[0]],
      washes: coatWashes(coat, transformPath(jSaddle, J_UP), tailTip),
      whites: [transformPath(jChest, J_UP)],
    },
    head,
    { lines: [arms[1]] },
  );
}

/** Where the Jackal's front paws reach in the 'push' pose. */
export function jackalPaws() {
  return [jShoulder[0] + 31, jShoulder[1] + 6];
}

// ---------------------------------------------------------------------------------------------
// The wooden cage (feet at y = 0), a box of rough wooden bars lashed with rope, about 160 wide and
// 160 tall, drawn a little from the side so we see its top and right side. Its whole front is the
// door, hinged on the left post, with a latch on the right post.
//   door: 'shut' | 'open' (swung right round towards us, so we see inside)
//   parts: the cage as two layers, back (behind whoever is inside) and front (the bars in front).
const CW = 80; // half width of the front
const CH = 152; // height of the front
const DX = 18; // the depth: how far the back is drawn to the right
const DY = -16; // and up
const BARS = [-56, -28, 28, 56];
const rect = (x0, y0, x1, y1) => `M${x0} ${y0}L${x1} ${y0}L${x1} ${y1}L${x0} ${y1}Z`;
const WOOD = (d, o = 1) => [wash(PAL.terracotta, 0.62 * o, d), wash(PAL.ochre, 0.55 * o, d)];

/** The door's front frame and bars, as drawn when it is shut. */
function doorFrame() {
  const posts = rect(-CW, -CH, -CW + 10, 0) + rect(CW - 10, -CH, CW, 0);
  const beams = rect(-CW, -CH, CW, -CH + 10) + rect(-CW, -10, CW, 0);
  const bars = BARS.map((x) => rect(x - 3.5, -CH + 10, x + 3.5, -10)).join('');
  const lashing = [...BARS, -CW + 5, CW - 5].map((x) => `M${x - 5} ${-CH + 3}l10 5M${x - 5} -3l10 -5`).join('');
  return { posts, beams, bars, lashing };
}

export function cage({ door = 'shut' } = {}) {
  const top = `M${-CW} ${-CH}L${-CW + DX} ${-CH + DY}L${CW + DX} ${-CH + DY}L${CW} ${-CH}Z`;
  const side = `M${CW} ${-CH}L${CW + DX} ${-CH + DY}L${CW + DX} ${DY}L${CW} 0Z`;
  const sideBars = `M${CW + DX / 2} ${-CH + DY / 2}L${CW + DX / 2} ${DY / 2}`;
  const topPlanks = `M${-CW + DX / 2} ${-CH + DY / 2}L${CW + DX / 2} ${-CH + DY / 2}`;
  const { posts, beams, bars, lashing } = doorFrame();
  const latch = rect(CW - 16, -CH / 2 - 4, CW + 12, -CH / 2 + 3);
  const back = {
    lines: [top, side],
    fine: [sideBars, topPlanks],
    washes: [...WOOD(top), ...WOOD(side, 0.55)],
  };
  if (door === 'shut') {
    const front = {
      lines: [posts, beams, bars, latch],
      fine: [lashing],
      washes: [...WOOD(posts + beams + bars), wash(PAL.grey, 0.8, latch)],
    };
    return { back, front, all: merge(back, front) };
  }
  // Open: the inside shows (a dim back wall with its bars, and straw on the floor); the door has
  // swung round on its hinges towards us, to the left of the cage, seen from the side.
  const inner = `M${-CW + 10} ${-CH + 10}L${CW - 10} ${-CH + 10}L${CW - 10} -10L${-CW + 10} -10Z`;
  const backBars = [-40, -14, 14, 40].map((x) => `M${x + DX} ${-CH + 10 + DY}L${x + DX} ${-10 + DY}`).join('');
  const straw = 'M-60 -14l10 -4M-40 -12l12 -3M-10 -14l8 -5M20 -12l12 -4M46 -14l8 -3';
  const frame = rect(-CW, -CH, -CW + 10, 0) + rect(CW - 10, -CH, CW, 0) + rect(-CW, -CH, CW, -CH + 10) + rect(-CW, -10, CW, 0);
  const sq = `translate(${-CW} 0) matrix(-0.42 0.1 0 1 0 0) translate(${CW} 0)`;
  const { posts: dp, beams: db, bars: dbars, lashing: dl } = doorFrame();
  const dPosts = transformPath(dp, sq);
  const dBeams = transformPath(db, sq);
  const dBars = transformPath(dbars, sq);
  const front = {
    lines: [frame, dPosts, dBeams, dBars],
    fine: [backBars, straw, transformPath(dl, sq)],
    washes: [wash(PAL.slate, 0.28, inner), wash(PAL.ochre, 0.35, 'M-70 -10L70 -10L70 -22L-70 -22Z'), ...WOOD(frame), ...WOOD(dPosts + dBeams + dBars)],
  };
  return { back, front, all: merge(back, front) };
}

// ---------------------------------------------------------------------------------------------
// The old Buffalo (feet at y = 0, his body side on and facing right, about 150 long): slate-grey,
// with his long head turned to us and hung low (he is old and tired), droopy eyes, flat ears and
// big curved horns. A wooden yoke sits on his neck at BUFFALO_YOKE.
const buBody = 'M-62 -66C-44 -84 26 -86 46 -74C58 -66 58 -44 50 -36C24 -30 -30 -30 -56 -36C-70 -42 -72 -58 -62 -66Z';
const buTail = 'M-64 -62C-74 -54 -76 -40 -74 -24';
const buTuft = 'M-74 -24C-79 -18 -77 -10 -73 -8C-69 -12 -69 -20 -74 -24Z';
const buLegs = [
  [[-50, -44, 18], [-54, -22, 11], [-52, -4, 10]],
  [[-34, -40, 18], [-30, -22, 11], [-28, -4, 10]],
  [[28, -44, 18], [24, -22, 11], [20, -4, 10]],
  [[42, -44, 18], [46, -22, 11], [50, -4, 10]],
];
// the head, seen from the front (centre 0,0)
const buHead = 'M-13 -14C-9 -20 9 -20 13 -14C15 -4 13 8 10 16C6 24 -6 24 -10 16C-13 8 -15 -4 -13 -14Z';
const buMuzzle = oval(0, 17, 11, 8);
const buNostrils = dot(-4.5, 18, 1.6) + dot(4.5, 18, 1.6);
const buEarL = 'M-13 -8C-22 -10 -29 -6 -29 -2C-23 1 -18 -1 -13 -3';
const buHornL = limb([[-9, -16, 9], [-26, -21, 8], [-39, -29, 6], [-43, -43, 3]]);
const buFace = 'M-11 -5q3.5 2.5 7 0M4 -5q3.5 2.5 7 0M-12 -9q4 -2 8 0M4 -9q4 -2 8 0';
export const BUFFALO_YOKE = [36, -84];
const BU_HEAD = 'translate(64 -56)';

export function buffalo() {
  const legs = buLegs.map(limb);
  const hooves = [-52, -28, 20, 50].map((x) => `M${x - 6} -1l12 0`).join('');
  const head = place(
    {
      lines: [`${buHornL}Z`, `${mirror(buHornL)}Z`, buEarL, mirror(buEarL), buHead, buMuzzle],
      fine: [buFace],
      washes: [
        wash(PAL.slate, 0.7, `${buHead}${buEarL}Z${mirror(buEarL)}Z`),
        wash(PAL.grey, 0.5, `${buHead}${buEarL}Z${mirror(buEarL)}Z`),
        wash(PAL.grey, 0.5, `${buHornL}Z${mirror(buHornL)}Z`),
        wash(PAL.rose, 0.55, buMuzzle),
      ],
      fills: [buNostrils, dot(-7, -3.6, 1.3), dot(7, -3.6, 1.3)],
    },
    BU_HEAD,
  );
  const hide = `${buBody}${legs.map(closed).join('')}`;
  return merge(
    {
      lines: [legs[0], legs[2], buTail, buBody, legs[1], legs[3]],
      fine: [buTuft, hooves, 'M-20 -76q10 -4 20 0M-30 -50q8 3 16 2'],
      washes: [wash(PAL.slate, 0.7, hide), wash(PAL.grey, 0.5, hide), wash(PAL.ink, 0.6, buTuft)],
    },
    head,
  );
}
