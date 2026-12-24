import { PAL } from '../lib.mjs';
import { limb, oval } from '../stone-soup/characters.mjs';
import {
  MOLE_ARMS,
  MOLE_HEAD,
  RAT_ARMS,
  RAT_HEAD,
  at,
  boat,
  compose,
  dot,
  f,
  merge,
  mole,
  moleHead,
  oar,
  place,
  rat,
  ratHead,
  twinkle,
} from '../toad-and-the-open-road/characters.mjs';

// The River Bank: the Mole, the Water Rat and the little blue boat come from Mr Toad and the Open
// Road (the same characters, drawn once there); this file adds what this earlier chapter needs: the
// Mole popping out of the ground, the Mole and the Rat sitting down or swimming, the old rabbit,
// the Otter's head and the big wicker picnic basket. Standing characters have their feet at y = 0
// and face us. The build only draws files named <n>.mjs, so this file is not a picture.
// Original designs, retold from Kenneth Grahame's The Wind in the Willows.

export { MOLE_ARMS, MOLE_HEAD, RAT_ARMS, RAT_HEAD, at, boat, compose, dot, f, limb, merge, mole, moleHead, oar, oval, place, rat, ratHead, twinkle };

const Z = (d) => `${d}Z`;
const mirror = (pts) => pts.map(([x, y, w]) => [-x, y, w]);
const MOLE_FUR = [
  { c: PAL.slate, o: 0.8 },
  { c: PAL.ink, o: 0.16 },
];
const RAT_FUR = [
  { c: PAL.grey, o: 0.85 },
  { c: PAL.terracotta, o: 0.32 },
];

/** A limb along pts with a round paw of radius r at its end (as the Toad story draws them). */
export function arm(pts, fills, { r = 3.6, hand = { c: PAL.rose, o: 0.55 } } = {}) {
  const d = limb(pts);
  const [x, y] = pts[pts.length - 1];
  const h = dot(x, y, r);
  return { lines: [d], fine: [h], washes: [...fills.map((w) => ({ ...w, d: Z(d) })), { ...hand, d: h }] };
}
/** The Mole's pink spade paws, with little claws. */
export const molePaw = (pts) => {
  const [x, y] = pts[pts.length - 1];
  return merge(arm(pts, MOLE_FUR, { r: 4.4, hand: { c: PAL.rose, o: 0.85 } }), {
    fine: [`M${f(x - 2.6)} ${f(y + 3.4)}l-0.6 2M${f(x)} ${f(y + 4.2)}l0 2M${f(x + 2.6)} ${f(y + 3.4)}l0.6 2`],
  });
};
export const ratPaw = (pts) => arm(pts, RAT_FUR, { r: 3.4 });

// ---------------------------------------------------------------------------------------------
// The Mole popping up out of the ground (pop!): his head, his shoulders and both paws thrown up in
// the air. The body is open at the bottom, at y = -30, where the scene draws the earth. paint: white
// splashes of whitewash on his black fur (he has been spring-cleaning).
const popBody = 'M-18 -30C-17 -40 -14 -46 -13 -50C-13 -60 -7 -65 0 -65C7 -65 13 -60 13 -50C14 -46 17 -40 18 -30';
export function molePop({ mood = 'happy', look = 0, paint = true } = {}) {
  const head = moleHead({ mood, look });
  const fill = Z(`${popBody}L18 -26L-18 -26`);
  const washes = head.washes.map((w, i) => (i < 2 ? { ...w, d: fill } : w));
  const arms = [
    [
      [-14, -40, 6],
      [-24, -50, 5.5],
      [-28, -64, 5],
    ],
    [
      [14, -40, 6],
      [24, -50, 5.5],
      [28, -64, 5],
    ],
  ];
  const splashes = paint ? [dot(-9, -35, 1.5), oval(9, -33, 2.2, 1.3), dot(5, -61, 1.1)] : [];
  return merge({ ...head, lines: [popBody], washes, whites: [...head.whites, ...splashes] }, ...arms.map(molePaw));
}

// ---------------------------------------------------------------------------------------------
// The Mole sitting down (on the bank, in the boat, in the armchair): his body as in the Toad story,
// with the soles of his feet turned towards us. upper: no feet (hidden in a boat).
const moleSoles = oval(-9, -11, 5.4, 6.4) + oval(9, -11, 5.4, 6.4);
const moleToes = 'M-12 -15l-0.6 -2M-9 -16l0 -2M-6 -15l0.6 -2M12 -15l0.6 -2M9 -16l0 -2M6 -15l-0.6 -2';
export function moleSit({ mood = 'happy', look = 0, arms = MOLE_ARMS.down, feet = true, wow = false } = {}) {
  const parts = [mole({ mood, look, arms, upper: true })];
  if (feet) parts.push({ fine: [moleSoles, moleToes], washes: [{ c: PAL.rose, o: 0.85, d: moleSoles }] });
  if (wow) parts.push(moleWow());
  return merge(...parts);
}
/** The Mole's eyes gone round with wonder, and little surprise marks over his head. */
export const moleWow = () => ({
  fine: [dot(-5.5, -55, 3.4), dot(5.5, -55, 3.4), 'M-16 -70l-4 -5M0 -71l0 -7M16 -70l4 -5'],
  whites: [dot(-5.5, -55, 3.4), dot(5.5, -55, 3.4)],
});

// The Rat sitting down: the Toad story's Rat without legs, the soles of his feet towards us.
const ratSoles = oval(-9, -13, 5, 7) + oval(9, -13, 5, 7);
export function ratSit({ mood = 'happy', look = 0, arms = RAT_ARMS.down, feet = true } = {}) {
  return merge(
    rat({ mood, look, arms, upper: true }),
    feet ? { fine: [ratSoles], washes: [{ c: PAL.rose, o: 0.55, d: ratSoles }] } : {},
  );
}

// ---------------------------------------------------------------------------------------------
// Heads and shoulders in the water (waterline at y = -44, which the scene draws).
const ratShoulders = 'M-9 -62C-17 -59 -22 -53 -24 -44M9 -62C17 -59 22 -53 24 -44';
const ratVestTop = 'M-13 -58C-17 -53 -19 -48 -20 -44L-4 -44L0 -50L4 -44L20 -44C19 -48 17 -53 13 -58C8 -60 -8 -60 -13 -58Z';
/** The Rat swimming. laugh: eyes shut and a wide-open laughing mouth. */
export function ratSwim({ laugh = false, look = 0, arms = [] } = {}) {
  const head = ratHead({ mood: laugh ? 'smile' : 'happy', look });
  const extra = { fine: [], washes: [] };
  if (laugh) {
    const mouth = 'M-6 -68C-5 -60 5 -60 6 -68C2 -66.5 -2 -66.5 -6 -68Z';
    extra.fine.push(mouth, 'M-19 -86q-3 -4 -1 -8M19 -86q3 -4 1 -8M-23 -80q-4 -3 -4 -7M23 -80q4 -3 4 -7');
    extra.washes.push({ c: PAL.red, o: 0.75, d: mouth });
  }
  return merge(
    {
      lines: [ratShoulders],
      washes: [
        ...RAT_FUR.map((w) => ({ ...w, d: 'M-9 -62C-17 -59 -22 -53 -24 -44L24 -44C22 -53 17 -59 9 -62Z' })),
        { c: PAL.red, o: 0.72, d: ratVestTop },
      ],
      fine: ['M-13 -58C-17 -53 -19 -48 -20 -44M13 -58C17 -53 19 -48 20 -44M-4 -44L0 -50L4 -44'],
    },
    ...arms.map(ratPaw),
    head,
    extra,
  );
}

/** The Mole in the water, soaked and miserable: sad brows, drips, his fur all spiky. */
export function moleSoaked({ look = 0, arms = [] } = {}) {
  const head = moleHead({ mood: 'happy', look });
  const sh = 'M-13 -48C-17 -46 -19 -45 -20 -40M13 -48C17 -46 19 -45 20 -40';
  return merge(
    {
      lines: [sh],
      washes: MOLE_FUR.map((w) => ({ ...w, d: 'M-13 -48C-17 -46 -19 -45 -20 -40L20 -40C19 -45 17 -46 13 -48Z' })),
    },
    ...arms.map(molePaw),
    head,
    {
      fine: ['M-10 -59L-3 -62.5M10 -59L3 -62.5', 'M-6 -66l-2 -5M0 -66l0 -6M6 -66l2 -5'],
      washes: [{ c: PAL.sky, o: 0.8, d: drip(-24, -44) + drip(22, -40) }],
    },
    { fine: [drip(-24, -44), drip(22, -40)] },
  );
}

/** A falling water drop with its tip at (x, y). */
export const drip = (x, y, s = 1) =>
  `M${f(x)} ${f(y)}C${f(x + 2.6 * s)} ${f(y + 4 * s)} ${f(x + 3.2 * s)} ${f(y + 6 * s)} ${f(x)} ${f(y + 7.4 * s)}C${f(x - 3.2 * s)} ${f(y + 6 * s)} ${f(x - 2.6 * s)} ${f(y + 4 * s)} ${f(x)} ${f(y)}Z`;

// ---------------------------------------------------------------------------------------------
// The old rabbit who keeps the gap in the hedge: sandy grey-brown, long ears with rosy insides,
// a white tummy, little round spectacles and a big pair of feet. arms: RABBIT_ARMS.
const RABBIT_FUR = [
  { c: PAL.ochre, o: 0.45 },
  { c: PAL.grey, o: 0.75 },
];
const rbHead = 'M-15 -80C-15 -92 -8 -97 0 -97C8 -97 15 -92 15 -80C15 -70 8 -64 0 -64C-8 -64 -15 -70 -15 -80Z';
const rbEars = 'M-7 -95C-14 -112 -15 -130 -9 -134C-3 -131 -1 -112 -2 -96M7 -95C14 -112 15 -130 9 -134C3 -131 1 -112 2 -96';
const rbEarFill = Z('M-7 -95C-14 -112 -15 -130 -9 -134C-3 -131 -1 -112 -2 -96') + Z('M7 -95C14 -112 15 -130 9 -134C3 -131 1 -112 2 -96');
const rbEarIn = 'M-6 -98C-11 -112 -11 -124 -9 -128C-6 -124 -5 -112 -4 -98ZM6 -98C11 -112 11 -124 9 -128C6 -124 5 -112 4 -98Z';
const rbBody = 'M-10 -66C-22 -60 -25 -36 -21 -14C-13 -9 13 -9 21 -14C25 -36 22 -60 10 -66';
const rbBelly = oval(0, -34, 10, 17);
const rbLegs = [
  limb([
    [-11, -18, 9],
    [-12, -8, 8],
    [-12, -4, 7.5],
  ]),
  limb(
    mirror([
      [-11, -18, 9],
      [-12, -8, 8],
      [-12, -4, 7.5],
    ]),
  ),
];
const rbFeet = oval(-16, -2.4, 10, 3.4) + oval(16, -2.4, 10, 3.4);
export const RABBIT_ARMS = {
  // "Stop!": the right paw held up, palm out; the left on his hip
  stop: [
    [
      [-14, -58, 6.5],
      [-25, -46, 6],
      [-17, -36, 5.5],
    ],
    [
      [14, -58, 6.5],
      [30, -66, 6],
      [36, -82, 5.5],
    ],
  ],
};
export const RABBIT_HEAD = [0, -80];
export function rabbit({ arms = RABBIT_ARMS.stop, look = 0 } = {}) {
  const eyes = [-6, 6].map((x) => [x + look * 1.2, -82]);
  const nose = 'M-2.6 -73L2.6 -73L0 -70Z';
  return merge(
    {
      lines: [...rbLegs, rbBody, rbEars, rbHead],
      fine: [
        rbFeet,
        rbEarIn,
        nose,
        'M0 -70L0 -68M-3.4 -66.4q3.4 2 3.4 -1.6q0 3.6 3.4 1.6',
        'M-4 -71L-17 -73M-4 -69.5L-16 -66M4 -71L17 -73M4 -69.5L16 -66',
        // spectacles and grey eyebrows
        dot(-6, -82, 4.4),
        dot(6, -82, 4.4),
        'M-1.6 -82.6q1.6 -1.4 3.2 0',
        'M-10 -89L-3 -88M10 -89L3 -88',
      ],
      washes: [
        ...RABBIT_FUR.map((w) => ({ ...w, d: Z(rbBody) + rbHead + rbEarFill + rbLegs.map(Z).join('') + rbFeet })),
        { c: PAL.rose, o: 0.6, d: rbEarIn + nose },
        { c: PAL.rose, o: 0.4, d: dot(-11, -73, 3) + dot(11, -73, 3) },
      ],
      whites: [rbBelly],
      fills: eyes.map(([x, y]) => dot(x, y, 1.8)),
      glints: eyes.map(([x, y]) => dot(x - 0.6, y - 0.6, 0.6)),
    },
    { fine: [rbBelly] },
    ...arms.map((pts) => arm(pts, RABBIT_FUR, { r: 4, hand: { c: PAL.grey, o: 0.6 } })),
  );
}

// ---------------------------------------------------------------------------------------------
// The Otter's broad, glistening head popping up out of the water (waterline at y = 0, which the
// scene draws): sleek brown fur, small round ears, a pale muzzle, a big dark nose and long whiskers.
const otHead = 'M-25 -2C-28 -20 -16 -36 0 -36C16 -36 28 -20 25 -2';
const otFill = Z(`${otHead}L25 0L-25 0`);
const otEars = dot(-19, -29, 4.6) + dot(19, -29, 4.6);
const otMuzzle = oval(0, -11, 12, 8);
const otNose = 'M-5 -17C-5 -20 5 -20 5 -17C5 -14 2 -13 0 -13C-2 -13 -5 -14 -5 -17Z';
export function otterHead({ look = 0 } = {}) {
  const eyes = [-9, 9].map((x) => [x + look * 1.2, -24]);
  return {
    lines: [otEars, otHead],
    fine: [otMuzzle, otNose, 'M0 -13L0 -9M-5 -7q5 3 10 0', 'M-9 -12L-26 -15M-9 -10L-25 -6M9 -12L26 -15M9 -10L25 -6'],
    washes: [
      { c: PAL.terracotta, o: 0.6, d: otFill + otEars },
      { c: PAL.slate, o: 0.45, d: otFill + otEars },
      { c: PAL.ochre, o: 0.45, d: otMuzzle },
      { c: PAL.ink, o: 0.6, d: otNose },
    ],
    whites: ['M-12 -33C-6 -35.6 2 -35.6 6 -34C2 -33.4 -6 -32.6 -12 -33Z', 'M13 -31C16 -30 18 -28 19 -26C16 -27 14 -28.6 13 -31Z'],
    fills: eyes.map(([x, y]) => dot(x, y, 2.2)),
    glints: eyes.map(([x, y]) => dot(x - 0.7, y - 0.7, 0.7)),
  };
}

// ---------------------------------------------------------------------------------------------
// The big, fat wicker picnic basket (bottom centre at 0,0), about 70 wide. open: the lid thrown
// back and good things peeping out (a ginger-beer bottle, a French roll, a chicken leg).
const bkBody = 'M-34 -38L34 -38C33 -24 31 -10 28 0L-28 0C-31 -10 -33 -24 -34 -38Z';
const bkWeave =
  'M-33.6 -29L33.6 -29M-32.6 -20L32.6 -20M-31 -11L31 -11M-22 -38L-19 0M-11 -38L-9.6 0M0 -38L0 0M11 -38L9.6 0M22 -38L19 0';
const bkLid = 'M-37 -38C-37 -48 37 -48 37 -38Z';
const bkHandle = limb([
  [-24, -42, 4.4],
  [-18, -60, 4.4],
  [0, -66, 4.4],
  [18, -60, 4.4],
  [24, -42, 4.4],
]);
export function picnicBasket({ open = false } = {}) {
  if (!open) {
    return {
      lines: [bkBody, bkLid, bkHandle],
      fine: [bkWeave, 'M-30 -43L30 -43', 'M-3 -42L3 -42L3 -36L-3 -36Z'],
      washes: [
        { c: PAL.ochre, o: 0.82, d: bkBody + bkLid + Z(bkHandle) },
        { c: PAL.terracotta, o: 0.35, d: bkBody + bkLid + Z(bkHandle) },
        { c: PAL.terracotta, o: 0.3, d: bkBody },
      ],
    };
  }
  const lid = 'M-34 -38C-40 -50 -40 -66 -36 -74L-30 -73C-34 -64 -32 -50 -26 -38Z';
  const bottle = 'M8 -38L8 -58C8 -61 10 -62 11 -64L11 -70L15 -70L15 -64C16 -62 18 -61 18 -58L18 -38Z';
  const roll = oval(-10, -40, 12, 6);
  const leg = 'M20 -38C20 -48 30 -52 33 -46C35 -42 31 -38 26 -38Z';
  return {
    lines: [bkBody, lid],
    fine: [bkWeave, bottle, roll, 'M-16 -42l3 -3M-10 -43l3 -3M-4 -42l3 -3', leg, 'M30 -48l4 -4M32 -50l1 -4'],
    washes: [
      { c: PAL.ochre, o: 0.82, d: bkBody + lid },
      { c: PAL.terracotta, o: 0.35, d: bkBody + lid },
      { c: PAL.green, o: 0.6, d: bottle },
      { c: PAL.ochre, o: 0.75, d: roll },
      { c: PAL.terracotta, o: 0.5, d: roll + leg },
    ],
    glints: ['M10 -56L10 -44L11.6 -44L11.6 -56Z'],
  };
}

// ---------------------------------------------------------------------------------------------
// Water marks shared by the river pictures.
/** Little rings on the water around (x, y), of width w. */
export const rings = (x, y, w = 24) =>
  `M${f(x - w / 2)} ${f(y)}c${f(w * 0.25)} ${f(w * 0.16)} ${f(w * 0.75)} ${f(w * 0.16)} ${f(w)} 0M${f(x - w * 0.8)} ${f(y + 5)}c${f(w * 0.4)} ${f(w * 0.24)} ${f(w * 1.2)} ${f(w * 0.24)} ${f(w * 1.6)} 0`;
/** Short wavy ripples at the given points. */
export const ripples = (pts) => pts.map(([x, y, w = 22]) => `M${f(x)} ${f(y)}c${f(w / 3)} -3 ${f((w * 2) / 3)} -3 ${f(w)} 0`).join('');

/**
 * Spring flowers in the grass: [x, y, colour, size] for each, y at the foot of the stem. Each is a
 * ring of five round petals (each outlined) with an ochre heart, on a little stem with a leaf.
 */
export function flowers(list) {
  const fine = [];
  const washes = [];
  for (const [x, y, c, s = 1] of list) {
    const cy = y - 13 * s;
    let petals = '';
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      petals += dot(x + Math.cos(a) * 4 * s, cy + Math.sin(a) * 4 * s, 2.4 * s);
    }
    fine.push(`M${f(x)} ${f(y)}q1 ${f(-5 * s)} 0 ${f(-9 * s)}M${f(x + 0.4)} ${f(y - 4 * s)}q4 -2 ${f(6 * s)} ${f(-5 * s)}`, petals);
    washes.push({ c, o: 0.8, d: petals }, { c: PAL.ochre, o: 0.9, d: dot(x, cy, 1.8 * s) });
  }
  return { fine, washes };
}
