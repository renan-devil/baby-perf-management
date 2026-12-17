import { PAL } from '../lib.mjs';
import { at, compose, dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Nutcracker: Marie, the Nutcracker, Fritz, Godfather Drosselmeier, the Mouse King and his mice,
// the tin soldiers, the Prince and a few props (the Christmas tree, the walnut), drawn once here and
// placed in each picture with a transform (place); flip with scale(-1 1). The build only draws files
// named <n>.mjs, so this file is not a picture. Standing characters have their feet at y = 0 and
// look at us.

export { at, compose, dot, f, limb, merge, oval, place };

const Z = (d) => `${d}Z`;

/** An arm (limb along pts) in a sleeve of colour c, with a round hand of radius r. */
export function arm(pts, c, o, r, hand = PAL.rose, ho = 0.6) {
  const n = pts.length;
  const [x, y] = pts[n - 1];
  const [px, py] = pts[n - 2];
  const l = Math.hypot(x - px, y - py);
  const k = Math.min(0.8, (r * 0.75) / l);
  const d = limb([...pts.slice(0, -1), [f(x - (x - px) * k), f(y - (y - py) * k), pts[n - 1][2]]]);
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [...(c ? [{ c, o, d: Z(d) }] : []), { c: hand, o: ho, d: h }] };
}

/** A leg (limb along pts) with a shoe at the foot pointing to dir (-1 left, 1 right). */
function leg(pts, skin, shoe, dir, size = 1) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const s = oval(x + dir * 3 * size, y + 4 * size, 6.5 * size, 4 * size);
  return { lines: [d, s], washes: [...skin.map((w) => ({ ...w, d: Z(d) })), ...shoe.map((w) => ({ ...w, d: s }))] };
}

/**
 * Eyes and mouth: eyes at (±ex, ey), mouth at my. mood: 'happy', 'laugh' (eyes shut, mouth open),
 * 'shut' (beaming, eyes closed), 'sleep', 'wow' (eyes wide, mouth "o"), 'oh' (worried: brows up,
 * small "o"), 'peep' / 'peepL' (looking right / left), 'wink', 'cross' (eyes squeezed, effort).
 */
export function faceMarks({ mood, ex, ey, my, r = 1.8, w = 4 }) {
  const fine = [];
  const fills = [];
  const glints = [];
  const washes = [];
  const shut = (up) => `M${-ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0M${ex - 3} ${ey}q3 ${up ? -3.4 : 3} 6 0`;
  const eyes = (dx = 0, dy = 0, rr = r) => {
    fills.push(dot(-ex + dx, ey + dy, rr), dot(ex + dx, ey + dy, rr));
    glints.push(dot(-ex + dx - 0.5, ey + dy - 0.6, rr * 0.3), dot(ex + dx - 0.5, ey + dy - 0.6, rr * 0.3));
  };
  const grin = `M${-w - 1} ${my - 1}C${-w} ${my + 6.5} ${w} ${my + 6.5} ${w + 1} ${my - 1}C${w / 2} ${my} ${-w / 2} ${my} ${-w - 1} ${my - 1}Z`;
  if (mood === 'laugh') {
    fine.push(shut(true), grin);
    washes.push({ c: PAL.red, o: 0.75, d: grin });
  } else if (mood === 'shut') {
    fine.push(shut(true), `M${-w} ${my}q${w} 5 ${2 * w} 0`);
  } else if (mood === 'sleep') {
    fine.push(shut(false), `M-1.5 ${my + 1}q1.5 1.2 3 0`);
  } else if (mood === 'wow' || mood === 'oh') {
    eyes(0, 0, r + 0.4);
    fine.push(
      mood === 'oh'
        ? `M${-ex - 3} ${ey - 4}q3 -2.6 6 -1M${ex + 3} ${ey - 4}q-3 -2.6 -6 -1`
        : `M${-ex - 3} ${ey - 5}q3 -2.4 6 0M${ex - 3} ${ey - 5}q3 -2.4 6 0`,
    );
    fills.push(oval(0, my + 1.5, 2, 2.6));
  } else if (mood === 'wink') {
    fills.push(dot(-ex, ey, r));
    glints.push(dot(-ex - 0.5, ey - 0.6, r * 0.3));
    fine.push(`M${ex - 3} ${ey}q3 -3 6 0`, `M${-w} ${my}q${w} 5 ${2 * w} 0`);
  } else if (mood === 'cross') {
    fine.push(`M${-ex - 3} ${ey - 2}L${-ex + 2} ${ey}L${-ex - 3} ${ey + 2}M${ex + 3} ${ey - 2}L${ex - 2} ${ey}L${ex + 3} ${ey + 2}`);
    fine.push(`M${-w} ${my + 1}q${w} -2 ${2 * w} 0`);
  } else {
    const [dx, dy] = mood === 'peep' ? [1.3, 0] : mood === 'peepL' ? [-1.3, 0] : mood === 'up' ? [0.8, -1] : [0, 0];
    eyes(dx, dy);
    fine.push(`M${-w} ${my}q${w} 5 ${2 * w} 0`);
  }
  return { fine, fills, glints, washes };
}

// =============================================================================================
// MARIE (feet at 0,0), about 100 tall, a big round head (centre at KID_HEAD): long loose brown hair
// down to her shoulders, a long white nightdress with a frill at the hem, bare feet or little rose
// slippers. Arms are limb centrelines from the shoulders (±13,-60).
// =============================================================================================
export const KID_HEAD = [0, -80];
export const M_ARMS = {
  down: [
    [[-13, -60, 7], [-16, -50, 6.5], [-17, -40, 6]],
    [[13, -60, 7], [16, -50, 6.5], [17, -40, 6]],
  ],
};

const kidFace = 'M-13 -3C-13.6 9 -7 15 0 15C7 15 13.6 9 13 -3';
const kidFaceFill = `${kidFace}C10 -12 -10 -12 -13 -3Z`;
const kidNose = 'M0.5 3c1.6 1.2 1.6 2.4 -0.5 2.8';

export function marieHead({ mood = 'happy' } = {}) {
  const top = 'M-14 1C-16 -12 -8 -19 0 -19C8 -19 16 -12 14 1C12 -8 5 -12 -2 -10C-8 -11 -12 -6 -14 1Z';
  const lockL = 'M-13.6 -2C-17 6 -19 16 -21 26C-17 28.5 -12 28 -9 25C-11 18 -12.5 10 -12.6 4';
  const lockR = 'M13.6 -2C17 6 19 16 21 26C17 28.5 12 28 9 25C11 18 12.5 10 12.6 4';
  const m = faceMarks({ mood, ex: 4.6, ey: 1, my: 8, w: 3.6 });
  return {
    lines: [kidFace, top, lockL, lockR],
    fine: [kidNose, 'M-17 8q-1 8 -2 14M17 8q1 8 2 14M-4 -16q-3 3 -4 7', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: kidFaceFill },
      { c: PAL.terracotta, o: 0.75, d: top + Z(lockL) + Z(lockR) },
      { c: PAL.grey, o: 0.5, d: top + Z(lockL) + Z(lockR) },
      { c: PAL.rose, o: 0.6, d: dot(-8, 7, 2.3) + dot(8, 7, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}

/**
 * Marie. arms: two limb centrelines (see M_ARMS). slippers: 'both', 'one' (only her left foot, on
 * our right, keeps one), 'none'. white: paint the nightdress paper-white over what is behind her
 * (turn it off when something stands in front of her). folds: the fold lines down the front.
 * feet: [left dx, right dx, lift of right foot]. upper: only the part above y = -36 (sitting up in bed).
 */
export function marie({ mood = 'happy', tilt = 0, arms = M_ARMS.down, slippers = 'both', white = true, folds = true, feet = [0, 0, 0], upper = false } = {}) {
  const dress = upper
    ? 'M-6 -65C-13 -63 -15 -57 -15 -50C-16 -44 -17 -40 -17.6 -36M6 -65C13 -63 15 -57 15 -50C16 -44 17 -40 17.6 -36'
    : 'M-6 -65C-13 -63 -15 -57 -15 -50C-18 -36 -21 -22 -24 -8C-8 -5 8 -5 24 -8C21 -22 18 -36 15 -50C15 -57 13 -63 6 -65';
  const dressFill = upper ? 'M-6 -65C-13 -63 -15 -57 -15 -50C-16 -44 -17 -40 -17.6 -36L17.6 -36C17 -40 16 -44 15 -50C15 -57 13 -63 6 -65Z' : Z(dress);
  const hem = 'M-24 -8C-21 -5 -18 -8 -15 -5.5C-12 -3.5 -9 -7 -5 -5C-2 -3.5 2 -3.5 5 -5C9 -7 12 -3.5 15 -5.5C18 -8 21 -5 24 -8';
  const collar = 'M-6 -65C-5 -60 5 -60 6 -65';
  const [dl, dr, lift] = feet;
  const footL = oval(-8 + dl, -2, 6, 3.6);
  const footR = oval(8 + dr, -2 - lift, 6, 3.6);
  const slip = slippers === 'both' ? footL + footR : slippers === 'one' ? footR : '';
  const bare = slippers === 'both' ? '' : slippers === 'one' ? footL : footL + footR;
  return merge(
    upper
      ? {}
      : {
      lines: [footL, footR],
      washes: [
        ...(slip ? [{ c: PAL.rose, o: 0.9, d: slip }, { c: PAL.red, o: 0.35, d: slip }] : []),
        ...(bare ? [{ c: PAL.rose, o: 0.45, d: bare }] : []),
      ],
    },
    {
      lines: [dress],
      fine: upper
        ? [collar, 'M-2 -60l0 7']
        : [hem, collar, folds ? 'M-8 -46q-3 16 -6 34M7 -44q2 14 4 30M0 -40l0 26' : 'M-12 -30q-2 10 -4 18M12 -30q2 10 4 18', 'M-2 -60l0 7'],
      whites: white ? [upper ? dressFill : dressFill + Z(hem)] : [],
      washes: white ? [] : [{ c: PAL.grey, o: 0.08, d: dressFill }],
    },
    ...arms.map((a) => arm(a, PAL.rose, 0.3, 4)),
    // short puffed sleeves
    ...arms.map((a) => {
      const [x, y] = a[0];
      const s = Math.sign(x);
      const d = `M${x - s * 5} ${y - 3}C${x + s * 4} ${y - 5} ${x + s * 7} ${y + 2} ${x + s * 5} ${y + 8}C${x + s * 1} ${y + 10} ${x - s * 3} ${y + 8} ${x - s * 4} ${y + 6}`;
      return { lines: [d], whites: white ? [Z(d)] : [] };
    }),
    place(marieHead({ mood }), `translate(${KID_HEAD[0]} ${KID_HEAD[1]}) rotate(${tilt})`),
  );
}

// =============================================================================================
// THE NUTCRACKER (feet at 0,0), a wooden man about 170 tall (place him smaller as a toy): a tall
// black hat with a golden band and badge, a big square wooden face with white bushy eyebrows, a
// round rosy nose, a white moustache, a big square chin framed by a white beard, a red jacket with
// golden buttons and a black belt, slate trousers and black boots. From picture 4 on he wears Marie's
// white ribbon: a band under his chin and up both cheeks, tied in a bow at the side of his head.
// Arms from the shoulders (±17,-82).
// =============================================================================================
export const NC_ARMS = {
  down: [
    [[-17, -82, 9], [-22, -68, 8.5], [-23, -56, 8]],
    [[17, -82, 9], [22, -68, 8.5], [23, -56, 8]],
  ],
  // his right arm (on our left) holding the sword up high
  sword: [
    [[-17, -82, 9], [-28, -96, 8.5], [-32, -114, 8]],
    [[17, -82, 9], [22, -68, 8.5], [23, -56, 8]],
  ],
};

const ncHat = 'M-13 -132C-14 -145 -14 -158 -12 -170L12 -170C14 -158 14 -145 13 -132Z';
const ncBrim = 'M-17 -133C-6 -130 6 -130 17 -133L17 -128C6 -125 -6 -125 -17 -128Z';
const ncBand = 'M-13.5 -142C-5 -140 5 -140 13.5 -142L13.6 -136C5 -134 -5 -134 -13.6 -136Z';
const ncFace = 'M-15 -128L15 -128L15 -104L-15 -104Z';
const ncChin = 'M-12 -104L12 -104L12 -88C12 -86 10 -85 8 -85L-8 -85C-10 -85 -12 -86 -12 -88Z';
const ncBeard = 'M-15 -110C-19 -98 -17 -86 -10 -81C-4 -78 4 -78 10 -81C17 -86 19 -98 15 -110';
const ncTache = 'M0 -106C-4 -112 -13 -112 -17 -103C-14 -99 -7 -99 0 -101.5C7 -99 14 -99 17 -103C13 -112 4 -112 0 -106Z';
const ncBrows = 'M-11 -122q4 -4 8 -1M3 -123q4 -3 8 1';
const ncJacket = 'M-15 -86C-19 -76 -20 -60 -21 -42L21 -42C20 -60 19 -76 15 -86C8 -88 -8 -88 -15 -86Z';
const ncBelt = 'M-20.4 -55C-7 -53 7 -53 20.4 -55L20.6 -49C7 -47 -7 -47 -20.6 -49Z';
const ncLegs = 'M-14 -43L-3 -43L-3 -12L-14 -12ZM3 -43L14 -43L14 -12L3 -12Z';
const ncBoots = 'M-15 -14L-2.5 -14L-2.5 0L-20 0C-21 -3 -19 -6 -15 -7ZM15 -14L2.5 -14L2.5 0L20 0C21 -3 19 -6 15 -7Z';
const ncButtons = [-79, -71, -63].map((y) => dot(-6, y, 1.6) + dot(6, y, 1.6)).join('');

/** The white ribbon: a band under the chin and up both cheeks to the hat, tied in a bow at the side
 * of his head (on our right). tucked: only the cheeks (his chin is under the quilt). */
export function ribbon({ tucked = false } = {}) {
  const band = tucked
    ? `${limb([[-16, -101, 5.5], [-16.5, -116, 5.5], [-16, -130, 5.5]])}Z${limb([[16, -101, 5.5], [16.5, -116, 5.5], [16, -130, 5.5]])}`
    : limb([[-16, -130, 5.5], [-16.5, -110, 5.5], [-14, -88, 5.5], [-6, -79, 5.5], [6, -79, 5.5], [14, -88, 5.5], [16.5, -110, 5.5], [16, -130, 5.5]]);
  const bow = 'M18 -129C22 -141 35 -143 33 -133C32 -127 24 -127 18 -129ZM18 -129C28 -127 36 -119 30 -115C25 -112 20 -120 18 -129Z';
  const tails = 'M18 -127C17 -120 18 -114 16 -108L20 -110C21 -116 20 -121 19 -127ZM19 -128C24 -128 29 -127 34 -124L33 -128C28 -130 24 -130 19 -129Z';
  const knot = oval(18, -129, 3.2, 3);
  return { lines: [band, bow], fine: [knot, tails, 'M30 -134q-4 1 -8 4M28 -118q-3 -3 -6 -8'], whites: [Z(band) + bow + knot + tails] };
}

/**
 * The Nutcracker. arms: see NC_ARMS. jaw: how far his chin hangs open (picture 3). withRibbon: Marie's
 * ribbon (picture 4 on). head: only the head and hat; 'tucked' leaves out his chin and beard, hidden
 * under a blanket or quilt. nut: something fills his open mouth (no dark gap). sword: a little wooden sword in the hand of his first arm.
 */
export function nutcracker({ mood = 'happy', arms = NC_ARMS.down, jaw = 0, nut = false, withRibbon = false, sword = false, head = false } = {}) {
  const chinD = jaw ? place({ lines: [ncChin] }, `translate(0 ${jaw})`).lines[0] : ncChin;
  const beardD = jaw ? place({ lines: [ncBeard] }, `translate(0 ${jaw})`).lines[0] : ncBeard;
  const eyes =
    mood === 'wink'
      ? { fills: [dot(-7, -116, 2.4)], glints: [dot(-7.7, -116.8, 0.8)], fine: ['M3 -116q4 -3.5 8 0'] }
      : mood === 'shut'
        ? { fills: [], glints: [], fine: ['M-11 -116q4 -3.5 8 0M3 -116q4 -3.5 8 0'] }
        : mood === 'sleep'
          ? { fills: [], glints: [], fine: ['M-11 -117q4 3.5 8 0M3 -117q4 3.5 8 0'] }
          : mood === 'wow'
            ? { fills: [dot(-7, -116, 2.8), dot(7, -116, 2.8)], glints: [dot(-7.8, -117, 0.9), dot(6.2, -117, 0.9)], fine: [] }
            : { fills: [dot(-7, -116, 2.4), dot(7, -116, 2.4)], glints: [dot(-7.7, -116.8, 0.8), dot(6.3, -116.8, 0.8)], fine: [] };
  // mouth: a smile along the top of the chin (or a dark gap when the jaw hangs open)
  const mouth = jaw ? `M-12 -104L12 -104L12 ${-104 + jaw}L-12 ${-104 + jaw}Z` : 'M-10 -103.5C-5 -100 5 -100 10 -103.5';
  const tucked = head === 'tucked';
  const headPart = {
    lines: tucked ? [ncFace, ncHat, ncBrim] : [ncFace, chinD, ncHat, ncBrim, beardD],
    fine: [ncBand, ncTache, ncBrows, ...(jaw && !nut ? [mouth] : []), 'M-15 -124q-4 6 -1 12M15 -124q4 6 1 12', ...eyes.fine],
    washes: [
      { c: PAL.ochre, o: 0.35, d: tucked ? ncFace : ncFace + chinD },
      { c: PAL.rose, o: 0.4, d: tucked ? ncFace : ncFace + chinD },
      { c: PAL.rose, o: 0.85, d: dot(0, -110, 3.6) + dot(-10, -108, 2.6) + dot(10, -108, 2.6) },
      { c: PAL.ink, o: 0.88, d: ncHat + ncBrim },
      { c: PAL.ochre, o: 0.95, d: ncBand + dot(0, -154, 4) },
      ...(tucked ? [] : [{ c: PAL.grey, o: 0.2, d: Z(beardD) }]),
      ...(jaw && !nut ? [{ c: PAL.ink, o: 0.8, d: mouth }] : []),
    ],
    whites: [ncTache],
    fills: [...eyes.fills, dot(0, -110, 0.01)],
    glints: [...eyes.glints, dot(-1.2, -111.4, 1)],
  };
  if (head) return merge(headPart, withRibbon ? ribbon({ tucked }) : {});
  const hand = arms[0][arms[0].length - 1];
  const swordPart = sword
    ? (() => {
        const blade = limb([[hand[0] + 1, hand[1] - 3, 4.6], [hand[0] + 7, hand[1] - 44, 4], [hand[0] + 11, hand[1] - 72, 2.2]]);
        const guard = `M${hand[0] - 7} ${hand[1] - 2}L${hand[0] + 8} ${hand[1] - 5}`;
        return { lines: [blade], fine: [], once: [guard], washes: [{ c: PAL.grey, o: 0.7, d: Z(blade) }, { c: PAL.ochre, o: 0.9, d: oval(hand[0] + 0.5, hand[1] - 3, 7.5, 2.4) }] };
      })()
    : {};
  return merge(
    {
      lines: [ncLegs, ncBoots, ncJacket],
      fine: [ncBelt, 'M0 -86L0 -55', 'M-6 -86l6 6l6 -6'],
      washes: [
        { c: PAL.slate, o: 0.6, d: ncLegs },
        { c: PAL.ink, o: 0.85, d: ncBoots },
        { c: PAL.red, o: 0.85, d: ncJacket },
        { c: PAL.ink, o: 0.85, d: ncBelt },
        { c: PAL.ochre, o: 0.95, d: ncButtons + oval(0, -52, 3.6, 3.2) },
      ],
    },
    swordPart,
    ...arms.map((a) => arm(a, PAL.red, 0.85, 5.2, PAL.ochre, 0.6)),
    headPart,
    withRibbon ? ribbon() : {},
  );
}

// =============================================================================================
// FRITZ (feet at 0,0), Marie's big brother, about 118 tall: short spiky brown hair, a green jumper,
// slate short trousers, long grey socks and terracotta shoes. Head at FR_HEAD (drawn 1.05 bigger);
// arms from the shoulders (±15,-74).
// =============================================================================================
export const FR_HEAD = [0, -96];
export const FR_ARMS = {
  down: [
    [[-15, -74, 8], [-19, -62, 7.5], [-20, -50, 7]],
    [[15, -74, 8], [19, -62, 7.5], [20, -50, 7]],
  ],
};
export function fritzHead({ mood = 'happy' } = {}) {
  const hair = 'M-14 0C-16 -12 -8 -19 0 -19C9 -19 16 -12 14 0C12 -5 9 -8 6 -5C4 -9 0 -9 -2 -5C-5 -9 -11 -7 -14 0Z';
  const spikes = 'M-9 -16L-11 -23L-4 -18L-2 -25L3 -18L8 -24L9 -15';
  const m = faceMarks({ mood, ex: 4.6, ey: 1, my: 8, w: 3.8 });
  return {
    lines: [kidFace, hair],
    fine: [spikes, 'M-13 0q-4.5 0 -3 6M13 0q4.5 0 3 6', kidNose, 'M-6 3l1 0M-8 5l1 0M6 4l1 0', ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: kidFaceFill },
      { c: PAL.terracotta, o: 0.85, d: hair + Z(spikes) },
      { c: PAL.slate, o: 0.45, d: hair + Z(spikes) },
      { c: PAL.rose, o: 0.6, d: dot(-8, 7, 2.3) + dot(8, 7, 2.3) },
      ...m.washes,
    ],
    fills: m.fills,
    glints: m.glints,
  };
}
export function fritz({ mood = 'happy', tilt = 0, arms = FR_ARMS.down, legs = 'stand' } = {}) {
  const body = 'M-7 -79C-15 -77 -18 -70 -18 -60C-18 -54 -18 -48 -17.5 -42C-6 -39 6 -39 17.5 -42C18 -48 18 -54 18 -60C18 -70 15 -77 7 -79Z';
  const shorts = 'M-17.5 -44C-18 -38 -18 -32 -17 -28L-2 -28L0 -36L2 -28L17 -28C18 -32 18 -38 17.5 -44C6 -41 -6 -41 -17.5 -44Z';
  const L =
    legs === 'push'
      ? [
          { pts: [[-9, -30, 8.5], [-14, -16, 8], [-19, -8, 7.5]], dir: -1 },
          { pts: [[9, -30, 8.5], [10, -16, 8], [11, -8, 7.5]], dir: 1 },
        ]
      : [
          { pts: [[-9, -30, 8.5], [-9.5, -18, 8], [-10, -8, 7.5]], dir: -1 },
          { pts: [[9, -30, 8.5], [9.5, -18, 8], [10, -8, 7.5]], dir: 1 },
        ];
  return merge(
    ...L.map((l) => leg(l.pts, [{ c: PAL.grey, o: 0.45 }], [{ c: PAL.terracotta, o: 0.85 }, { c: PAL.grey, o: 0.3 }], l.dir)),
    {
      lines: [body, shorts],
      fine: ['M-7 -79C-4 -75 4 -75 7 -79', 'M-17 -46C-6 -43 6 -43 17 -46', 'M-12 -70l4 3M10 -66l4 -3'],
      washes: [
        { c: PAL.green, o: 0.85, d: body },
        { c: PAL.slate, o: 0.75, d: shorts },
      ],
    },
    ...arms.map((a) => arm(a, PAL.green, 0.85, 4.5)),
    place(fritzHead({ mood }), `translate(${FR_HEAD[0]} ${FR_HEAD[1]}) rotate(${tilt}) scale(1.05)`),
  );
}

// =============================================================================================
// GODFATHER DROSSELMEIER (feet at 0,0), a funny little old man about 124 tall: a fluffy white wig of
// glass threads (with a sky-blue shimmer), a black patch over his right eye (on our left) with its
// string, a big rosy nose, a long black coat with tails, an ochre waistcoat with a golden watch chain,
// slate stockings and black buckled shoes. Head at DR_HEAD (drawn 1.15 bigger); arms from (±18,-86).
// =============================================================================================
export const DR_HEAD = [0, -106];
export const DR_ARMS = {
  down: [
    [[-18, -86, 9], [-23, -72, 8.5], [-25, -58, 8]],
    [[18, -86, 9], [23, -72, 8.5], [25, -58, 8]],
  ],
};
export function drossHead({ mood = 'happy' } = {}) {
  const face = 'M-12 -5C-13 8 -7 15 0 15C7 15 13 8 12 -5C9 -12 -9 -12 -12 -5Z';
  const wig = 'M-12 -6C-18 -8 -21 -2 -19 4C-24 6 -24 14 -18 15C-18 20 -12 21 -11 17C-13 10 -13 2 -12 -4ZM12 -6C18 -8 21 -2 19 4C24 6 24 14 18 15C18 20 12 21 11 17C13 10 13 2 12 -4Z';
  const top = 'M-13 -4C-17 -14 -10 -21 -2 -20C2 -24 10 -22 12 -16C16 -14 16 -8 13 -4C8 -9 -8 -9 -13 -4Z';
  const patch = oval(-5, 0, 4.4, 4);
  const string = 'M-9 -2L-12.5 -5M-1 -3L10 -10';
  const nose = oval(1, 5, 3.6, 3.2);
  const eyeR = mood === 'wink' ? { fine: ['M2 0q3 -3 6 0'], fills: [], glints: [] } : { fine: ['M2 -4q3 -2 6 0'], fills: [dot(5, 0, 1.9)], glints: [dot(4.4, -0.6, 0.6)] };
  return {
    lines: [face, top, wig],
    fine: [string, patch, 'M-5 11C-2 14 4 14 7 10', 'M-15 3q2 3 0 6M15 3q-2 3 0 6M-6 -13q3 -2 6 0M4 -14q3 -1 5 1', ...eyeR.fine],
    washes: [
      { c: PAL.rose, o: 0.35, d: face },
      { c: PAL.sky, o: 0.35, d: top + wig },
      { c: PAL.grey, o: 0.2, d: top + wig },
      { c: PAL.ink, o: 0.92, d: patch },
      { c: PAL.rose, o: 0.95, d: nose },
      { c: PAL.red, o: 0.25, d: nose },
      { c: PAL.rose, o: 0.5, d: dot(9, 8, 2.4) },
    ],
    fills: eyeR.fills,
    glints: [...eyeR.glints, dot(-6.2, -1.4, 0.9)],
  };
}
export function drosselmeier({ mood = 'happy', tilt = 0, arms = DR_ARMS.down } = {}) {
  const coat = 'M-11 -91C-20 -88 -24 -80 -24 -68C-25 -54 -27 -40 -28 -26C-20 -22 -14 -24 -10 -30L-9 -46L9 -46L10 -30C14 -24 20 -22 28 -26C27 -40 25 -54 24 -68C24 -80 20 -88 11 -91Z';
  const vest = 'M-9 -88L-9 -46L9 -46L9 -88C4 -84 -4 -84 -9 -88Z';
  const legs = 'M-9 -46L-2 -46L-3 -6L-9 -6ZM2 -46L9 -46L9 -6L3 -6Z';
  const shoes = 'M-3 -7L-3 0L-17 0C-17 -4 -13 -7 -9 -7ZM3 -7L3 0L17 0C17 -4 13 -7 9 -7Z';
  const chain = 'M-8 -60C-4 -54 2 -54 8 -62';
  return merge(
    {
      lines: [legs, shoes, coat],
      fine: [vest, 'M-8 -46L8 -46', 'M-14 -86L-9 -76M14 -86L9 -76'],
      once: [chain],
      washes: [
        { c: PAL.slate, o: 0.7, d: legs },
        { c: PAL.ink, o: 0.85, d: shoes },
        { c: PAL.ink, o: 0.72, d: coat },
        { c: PAL.ochre, o: 0.9, d: vest },
        { c: PAL.ochre, o: 0.95, d: oval(-5, 2.5, 2.4, 1.2) + oval(5, 2.5, 2.4, 1.2) },
      ],
      fills: [dot(0, -80, 1.2), dot(0, -72, 1.2), dot(0, -64, 1.2)],
      glints: [dot(-5, 2.5, 0.9), dot(5, 2.5, 0.9)],
    },
    ...arms.map((a) => arm(a, PAL.ink, 0.72, 4.8)),
    place(drossHead({ mood }), `translate(${DR_HEAD[0]} ${DR_HEAD[1]}) rotate(${tilt}) scale(1.15)`),
  );
}

// =============================================================================================
// THE MOUSE KING (feet at 0,0), a big round grey mouse about 150 tall (more silly than scary): big
// round ears with rosy insides, a pointed snout with a rosy nose and whiskers, big shiny eyes, a red
// royal cape, a long curly tail, and seven little golden crowns piled up on his head (4, 2, 1). Arms from the
// shoulders (±20,-82). mood: 'cross' (shouting orders), 'ow' (eyes squeezed, after the slipper).
// crowns: 'on', or 'fly' (knocked off: the picture places them itself, see crown()).
// =============================================================================================
export const MK_ARMS = {
  down: [
    [[-20, -82, 9], [-27, -68, 8], [-28, -56, 7]],
    [[20, -82, 9], [27, -68, 8], [28, -56, 7]],
  ],
  orders: [
    [[-20, -82, 9], [-33, -94, 8], [-38, -114, 7]],
    [[20, -82, 9], [27, -68, 8], [28, -56, 7]],
  ],
};

/** One little golden crown, its base centred at (0,0), 12 wide. */
export function crown(s = 1) {
  const d = `M${-6 * s} 0L${-6 * s} ${-7 * s}L${-3 * s} ${-3.5 * s}L0 ${-9 * s}L${3 * s} ${-3.5 * s}L${6 * s} ${-7 * s}L${6 * s} 0Z`;
  return { fine: [d], washes: [{ c: PAL.ochre, o: 0.95, d }, { c: PAL.ochre, o: 0.6, d }, { c: PAL.terracotta, o: 0.2, d }], fills: [dot(0, -9 * s - 1.2, 1.2 * s)] };
}
// a little tower of crowns on his head: four, then two, then one (centres of their bases, in head units)
export const MK_CROWNS = [[-19.5, -26, -8], [-6.5, -29, -3], [6.5, -29, 3], [19.5, -26, 8], [-6.8, -41, -4], [6.8, -41, 4], [0, -53, 0]];

export function mouseKingHead({ mood = 'cross' } = {}) {
  // head centred at (0,0): a round face narrowing to a snout at the bottom
  const headD = 'M-24 -6C-26 -22 -14 -30 0 -30C14 -30 26 -22 24 -6C22 6 12 18 0 24C-12 18 -22 6 -24 -6Z';
  const earL = 'M-17 -24C-30 -26 -42 -36 -40 -48C-38 -60 -22 -60 -16 -50C-13 -44 -13 -32 -17 -24Z';
  const earR = 'M17 -24C30 -26 42 -36 40 -48C38 -60 22 -60 16 -50C13 -44 13 -32 17 -24Z';
  const innerL = 'M-19 -30C-29 -33 -36 -40 -34 -48C-32 -54 -23 -54 -20 -47C-18 -42 -18 -36 -19 -30Z';
  const innerR = 'M19 -30C29 -33 36 -40 34 -48C32 -54 23 -54 20 -47C18 -42 18 -36 19 -30Z';
  const nose = oval(0, 22, 4.2, 3.4);
  const whiskers = 'M-6 14L-30 8M-6 17L-31 18M-6 20L-28 27M6 14L30 8M6 17L31 18M6 20L28 27';
  const eyes =
    mood === 'ow'
      ? { fine: ['M-14 -8L-6 -5L-14 -2M14 -8L6 -5L14 -2', 'M-6 9C-3 14 3 14 6 9C3 11 -3 11 -6 9Z'], fills: [], glints: [] }
      : {
          fine: mood === 'cross' ? ['M-15 -15L-5 -13M15 -15L5 -13', 'M-6 8C-4 15 4 15 6 8C3 10 -3 10 -6 8Z'] : ['M-5 10q5 4 10 0'],
          fills: [oval(-9, -5, 3.6, 4.6), oval(9, -5, 3.6, 4.6)],
          glints: [dot(-10, -7, 1.3), dot(8, -7, 1.3)],
        };
  return {
    lines: [earL, earR, headD],
    fine: [innerL, innerR, whiskers, ...eyes.fine],
    washes: [
      { c: PAL.grey, o: 0.85, d: earL + earR + headD },
      { c: PAL.slate, o: 0.25, d: earL + earR + headD },
      { c: PAL.rose, o: 0.85, d: innerL + innerR },
      { c: PAL.rose, o: 0.95, d: nose },
      { c: PAL.rose, o: 0.5, d: dot(-15, 6, 3) + dot(15, 6, 3) },
      ...(mood === 'cross' || mood === 'ow' ? [{ c: PAL.red, o: 0.6, d: 'M-6 9C-3 14 3 14 6 9C3 11 -3 11 -6 9Z' }] : []),
    ],
    whites: [oval(-9, -5, 5.2, 6.2) + oval(9, -5, 5.2, 6.2)].filter(() => mood !== 'ow'),
    fills: [...eyes.fills, nose],
    glints: [...eyes.glints, dot(-1.4, 20.8, 1)],
  };
}

export function mouseKing({ mood = 'cross', arms = MK_ARMS.orders, crowns = 'on', tilt = 0 } = {}) {
  const body = 'M-20 -86C-32 -80 -36 -60 -34 -40C-32 -24 -22 -12 0 -12C22 -12 32 -24 34 -40C36 -60 32 -80 20 -86C8 -90 -8 -90 -20 -86Z';
  const belly = 'M-14 -70C-20 -58 -20 -36 -12 -24C-6 -18 6 -18 12 -24C20 -36 20 -58 14 -70C6 -74 -6 -74 -14 -70Z';
  const cape = 'M-22 -88C-38 -80 -46 -50 -48 -8C-40 -4 -36 -8 -34 -14C-36 -40 -34 -70 -22 -84ZM22 -88C38 -80 46 -50 48 -8C40 -4 36 -8 34 -14C36 -40 34 -70 22 -84Z';
  const collar = 'M-24 -90C-14 -82 14 -82 24 -90C20 -96 -20 -96 -24 -90Z';
  const feet = oval(-14, -5, 11, 5) + oval(14, -5, 11, 5);
  const legs = 'M-22 -20C-24 -14 -20 -8 -14 -8M22 -20C24 -14 20 -8 14 -8';
  const tail = 'M30 -20C50 -16 62 -4 58 8C54 18 40 14 44 4C46 -2 52 0 52 4';
  const ch = crowns === 'on' ? merge(...MK_CROWNS.map(([x, y, r]) => place(crown(1.05), `translate(${x} ${y}) rotate(${r})`))) : {};
  return merge(
    {
      lines: [tail, feet, body, cape, collar],
      fine: [belly, legs, 'M-12 -6l0 -2M-16 -6l0 -2M12 -6l0 -2M16 -6l0 -2'],
      washes: [
        { c: PAL.rose, o: 0.6, d: limb([[30, -20, 3], [50, -16, 3], [60, -4, 2.5], [56, 10, 2.5], [44, 8, 2]]) + 'Z' },
        { c: PAL.grey, o: 0.85, d: body + feet },
        { c: PAL.slate, o: 0.25, d: body },
        { c: PAL.red, o: 0.85, d: cape },
        { c: PAL.ochre, o: 0.9, d: collar },
      ],
      whites: [belly],
    },
    ...arms.map((a) => arm(a, PAL.grey, 0.85, 5, PAL.rose, 0.7)),
    place(merge(mouseKingHead({ mood }), ch), `translate(0 -118) rotate(${tilt})`),
  );
}

/** A little running mouse facing right, its belly at (0,0), about 40 long with its tail. */
export function mouse({ look = 'ahead' } = {}) {
  const body = 'M-14 0C-16 -10 -6 -15 4 -13C10 -12 14 -8 18 -4C20 -2 19 1 16 1L-12 2C-14 2 -14 1 -14 0Z';
  const ear = 'M4 -12C2 -20 10 -22 11 -15C11 -12 8 -11 6 -11Z';
  const tail = 'M-14 -1C-22 -2 -26 -8 -32 -6C-36 -4 -34 1 -30 0';
  const feet = 'M-8 2l-2 3M-4 2l-1 3M8 2l1 3M12 1l2 3';
  return {
    lines: [body, tail],
    fine: [ear, feet, 'M19 -3L26 -6M19 -2L26 -1'],
    washes: [
      { c: PAL.grey, o: 0.85, d: body },
      { c: PAL.slate, o: 0.25, d: body },
      { c: PAL.rose, o: 0.8, d: ear },
    ],
    fills: [dot(look === 'back' ? 10 : 12, -7, 1.6), dot(19.2, -3, 1.4)],
    glints: [dot(11.5, -7.6, 0.5)],
  };
}

// =============================================================================================
// TIN SOLDIERS (feet at 0,0), about 70 tall: a tall black shako with a red plume, a red jacket with a
// white cross-belt, slate trousers, black boots, a rifle on the shoulder (on our right). The drummer
// carries a white drum with a zigzag cord instead.
// =============================================================================================
export function tinSoldier({ drummer = false, look = 0 } = {}) {
  const hat = 'M-6 -56C-7 -62 -7 -67 -6 -72L6 -72C7 -67 7 -62 6 -56Z';
  const plume = 'M-2 -72C-3 -76 -1 -79 0 -80C1 -79 3 -76 2 -72Z';
  const face = oval(0, -50, 5.5, 6);
  const jacket = 'M-8 -44C-9 -38 -10 -32 -10 -26L10 -26C10 -32 9 -38 8 -44C4 -46 -4 -46 -8 -44Z';
  const belt = 'M-8 -43L-5 -44L9 -29L6 -27Z';
  const legs = 'M-8 -27L-1 -27L-1 -6L-8 -6ZM1 -27L8 -27L8 -6L1 -6Z';
  const boots = 'M-8.5 -8L-1 -8L-1 0L-11 0C-11 -3 -10 -5 -8.5 -5ZM8.5 -8L1 -8L1 0L11 0C11 -3 10 -5 8.5 -5Z';
  const dx = look * 1;
  const base = {
    lines: [legs, boots, jacket, face, hat],
    fine: drummer ? [plume] : [plume, belt],
    washes: [
      { c: PAL.slate, o: 0.7, d: legs },
      { c: PAL.ink, o: 0.85, d: boots + hat },
      { c: PAL.red, o: 0.85, d: jacket + plume },
      { c: PAL.rose, o: 0.35, d: face },
      { c: PAL.rose, o: 0.7, d: dot(-3, -48, 1.3) + dot(3, -48, 1.3) },
      { c: PAL.ochre, o: 0.95, d: dot(0, -64, 2) },
    ],
    whites: drummer ? [] : [belt],
    fills: [dot(-2 + dx, -51, 1), dot(2 + dx, -51, 1)],
  };
  if (drummer) {
    const drum = 'M-11 -40C-11 -45 11 -45 11 -40L11 -24C11 -20 -11 -20 -11 -24Z';
    const rim = 'M-11 -40C-11 -35 11 -35 11 -40';
    const zig = 'M-11 -36L-6 -23L-1 -36L4 -23L9 -36';
    return merge(
      base,
      {
        lines: [drum],
        fine: [rim, zig],
        whites: [drum],
      },
      arm([[-8, -42, 4.5], [-14, -44, 4], [-13, -51, 3.6]], PAL.red, 0.85, 2.4),
      arm([[8, -42, 4.5], [14, -44, 4], [13, -51, 3.6]], PAL.red, 0.85, 2.4),
      { fine: ['M-13 -51L-3 -40M13 -51L4 -40'], fills: [dot(-3, -40, 1.4), dot(4, -40, 1.4)] },
    );
  }
  const rifle = limb([[12, -30, 3], [12, -66, 2.4]]);
  return merge(
    base,
    { lines: [rifle], washes: [{ c: PAL.terracotta, o: 0.7, d: `${rifle}Z` }, { c: PAL.grey, o: 0.4, d: `${rifle}Z` }] },
    arm([[-8, -42, 4.5], [-10, -36, 4], [-11, -30, 3.6]], PAL.red, 0.85, 2.4),
    arm([[8, -42, 4.5], [11, -38, 4], [12, -33, 3.6]], PAL.red, 0.85, 2.4),
  );
}

// =============================================================================================
// THE PRINCE (feet at 0,0), the Nutcracker turned into a boy, about 120 tall: brown hair, a little
// golden crown, Marie's white ribbon under his chin and tied in a bow at the side of his head, the
// Nutcracker's red jacket with golden buttons and black belt, slate trousers and black boots. Head at
// PR_HEAD (drawn 1.1 bigger); arms from the shoulders (±15,-76). lean: bows his body forward (degrees,
// around his hips).
// =============================================================================================
export const PR_HEAD = [0, -98];
export const PR_ARMS = {
  down: [
    [[-15, -76, 8], [-19, -64, 7.5], [-20, -52, 7]],
    [[15, -76, 8], [19, -64, 7.5], [20, -52, 7]],
  ],
};
export function princeHead({ mood = 'happy' } = {}) {
  const hair = 'M-14 2C-16 -12 -8 -19 0 -19C9 -19 16 -12 14 2C12 -6 8 -10 2 -9C-2 -12 -10 -8 -14 2Z';
  const cr = 'M-8 -17L-9 -26L-4.5 -21L0 -28L4.5 -21L9 -26L8 -17C3 -18.5 -3 -18.5 -8 -17Z';
  const band = limb([[-14, -10, 4], [-15.5, 0, 4], [-11, 12, 4], [0, 16.5, 4], [11, 12, 4], [15.5, 0, 4], [14, -10, 4]]);
  const bow = 'M15 -10C18 -19 27 -21 26 -14C25 -9 19 -9 15 -10ZM15 -10C22 -9 28 -3 24 0C20 2 17 -4 15 -10Z';
  const m = faceMarks({ mood, ex: 4.8, ey: 0, my: 7, w: 3.6 });
  return {
    lines: [kidFace, hair, band],
    fine: [cr, bow, oval(15, -10, 2.4, 2.2), 'M15 -8C15 -3 16 1 14 5M16 -9C20 -9 24 -8 27 -6', kidNose, ...m.fine],
    washes: [
      { c: PAL.rose, o: 0.3, d: kidFaceFill },
      { c: PAL.terracotta, o: 0.8, d: hair },
      { c: PAL.grey, o: 0.5, d: hair },
      { c: PAL.ochre, o: 0.95, d: cr },
      { c: PAL.rose, o: 0.6, d: dot(-8, 6, 2.3) + dot(8, 6, 2.3) },
      ...m.washes,
    ],
    whites: [Z(band) + bow],
    fills: m.fills,
    glints: m.glints,
  };
}
export function prince({ mood = 'happy', arms = PR_ARMS.down, lean = 0, tilt = 0 } = {}) {
  const legs = 'M-11 -44L-2 -44L-2 -12L-11 -12ZM2 -44L11 -44L11 -12L2 -12Z';
  const boots = 'M-12 -14L-1.5 -14L-1.5 0L-17 0C-18 -3 -16 -6 -12 -7ZM12 -14L1.5 -14L1.5 0L17 0C18 -3 16 -6 12 -7Z';
  const jacket = 'M-8 -81C-15 -79 -17 -72 -17 -62C-17 -54 -18 -46 -18 -38L18 -38C18 -46 17 -54 17 -62C17 -72 15 -79 8 -81Z';
  const belt = 'M-17.4 -50C-6 -48 6 -48 17.4 -50L17.6 -45C6 -43 -6 -43 -17.6 -45Z';
  const buttons = [-74, -67, -60].map((y) => dot(-5, y, 1.4) + dot(5, y, 1.4)).join('');
  const T = `rotate(${lean} 0 -44)`;
  const upper = merge(
    {
      lines: [jacket],
      fine: [belt, 'M0 -81L0 -50', 'M-6 -81l6 5l6 -5'],
      washes: [
        { c: PAL.red, o: 0.85, d: jacket },
        { c: PAL.ink, o: 0.85, d: belt },
        { c: PAL.ochre, o: 0.95, d: buttons + oval(0, -47, 3, 2.8) },
      ],
    },
    ...arms.map((a) => arm(a, PAL.red, 0.85, 4.5)),
    place(princeHead({ mood }), `translate(${PR_HEAD[0]} ${PR_HEAD[1]}) rotate(${tilt}) scale(1.1)`),
  );
  return merge(
    {
      lines: [legs, boots],
      washes: [
        { c: PAL.slate, o: 0.6, d: legs },
        { c: PAL.ink, o: 0.85, d: boots },
      ],
    },
    lean ? place(upper, T) : upper,
  );
}

// =============================================================================================
// PROPS
// =============================================================================================
/** The Christmas tree, its trunk foot at (0,0), about 230 tall: three tiers, candles, golden apples
 * and a golden star on top. lit: candle flames. */
export function christmasTree({ lit = true } = {}) {
  const t1 = 'M0 -226C-16 -200 -34 -178 -52 -160C-30 -156 30 -156 52 -160C34 -178 16 -200 0 -226Z';
  const t2 = 'M0 -180C-24 -150 -48 -124 -72 -104C-40 -98 40 -98 72 -104C48 -124 24 -150 0 -180Z';
  const t3 = 'M0 -128C-30 -94 -64 -64 -96 -40C-50 -32 50 -32 96 -40C64 -64 30 -94 0 -128Z';
  const trunk = 'M-9 -36L-9 -4L9 -4L9 -36';
  const pot = 'M-26 -14L26 -14L22 4L-22 4Z';
  const star = 'M0 -248L4 -238L15 -238L6 -231L9 -220L0 -227L-9 -220L-6 -231L-15 -238L-4 -238Z';
  const apples = [[-24, -120], [28, -132], [-46, -64], [10, -78], [50, -58], [-10, -170], [18, -188], [-60, -50]];
  const candles = [[-40, -164], [36, -166], [-56, -108], [0, -108], [58, -108], [-80, -44], [-20, -44], [32, -44], [80, -44]];
  const candleD = candles.map(([x, y]) => `M${x - 2} ${y}L${x - 2} ${y - 10}L${x + 2} ${y - 10}L${x + 2} ${y}Z`).join('');
  const flames = candles.map(([x, y]) => `M${x} ${y - 11}C${x - 3} ${y - 14} ${x - 1} ${y - 18} ${x} ${y - 20}C${x + 1} ${y - 18} ${x + 3} ${y - 14} ${x} ${y - 11}Z`).join('');
  const garland = 'M-40 -154C-20 -146 10 -150 40 -158M-62 -96C-30 -86 20 -90 64 -102M-84 -34C-40 -24 30 -26 86 -36';
  return {
    lines: [t3, t2, t1, trunk, pot],
    fine: [star, candleD, garland, ...apples.map(([x, y]) => dot(x, y, 4.6)), 'M-20 -14L-18 4M0 -14L0 4M20 -14L18 4'],
    once: lit ? [flames] : [],
    washes: [
      { c: PAL.green, o: 0.85, d: t1 + t2 + t3 },
      { c: PAL.slate, o: 0.15, d: t3 },
      { c: PAL.terracotta, o: 0.8, d: Z(trunk) },
      { c: PAL.red, o: 0.8, d: pot },
      { c: PAL.ochre, o: 0.95, d: star + apples.map(([x, y]) => dot(x, y, 4.6)).join('') },
      ...(lit ? [{ c: PAL.ochre, o: 0.95, d: flames }, { c: PAL.ochre, o: 0.35, d: candles.map(([x, y]) => dot(x, y - 15, 9)).join('') }] : []),
    ],
    whites: [candleD],
    glints: apples.map(([x, y]) => dot(x - 1.5, y - 1.5, 1.1)),
  };
}

/** A present, its bottom centre at (0,0), w wide and h tall, in colour c with a ribbon in r. */
export function present(w, h, c, r) {
  const box = `M${-w / 2} ${-h}L${w / 2} ${-h}L${w / 2} 0L${-w / 2} 0Z`;
  const band = `M-3 ${-h}L3 ${-h}L3 0L-3 0Z`;
  const bow = `M0 ${-h}C-4 ${-h - 9} -12 ${-h - 9} -10 ${-h - 3}C-8 ${-h} -3 ${-h} 0 ${-h}ZM0 ${-h}C4 ${-h - 9} 12 ${-h - 9} 10 ${-h - 3}C8 ${-h} 3 ${-h} 0 ${-h}Z`;
  return { lines: [box], fine: [band, bow], washes: [{ c, o: 0.75, d: box }, { c: r, o: 0.9, d: band + bow }] };
}

/** The enormous walnut, centred at (0,0), about 36 wide (sy squashes it). */
export function walnut(s = 1, sy = s) {
  const shell = oval(0, 0, 18 * s, 15 * sy);
  const seam = `M${-18 * s} 0C${-8 * s} ${-3 * sy} ${8 * s} ${3 * sy} ${18 * s} 0`;
  const wrinkles = `M${-10 * s} ${-9 * sy}q4 ${3 * sy} 2 ${7 * sy}M${2 * s} ${-12 * sy}q-3 ${4 * sy} 1 ${8 * sy}M${10 * s} ${-8 * sy}q3 ${3 * sy} 1 ${6 * sy}M${-8 * s} ${4 * sy}q3 ${2 * sy} 2 ${6 * sy}M${6 * s} ${4 * sy}q-2 ${3 * sy} 1 ${6 * sy}`;
  return { lines: [shell], fine: [seam, wrinkles], washes: [{ c: PAL.ochre, o: 0.75, d: shell }, { c: PAL.terracotta, o: 0.6, d: shell }] };
}
