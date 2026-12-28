import { PAL, rng } from '../lib.mjs';
import { hedgehog } from '../hare-and-hedgehog/characters.mjs';
import { teacup } from '../mrs-tiggy-winkle/characters.mjs';
import { drip, otterHead } from '../river-bank/characters.mjs';
import { shakeMarks } from '../toad-and-the-open-road/characters.mjs';
import {
  BADGER_ARMS,
  MOLE_ARMS,
  RAT_ARMS,
  arm,
  at,
  badger,
  badgerHead,
  bareTree,
  candle,
  compose,
  dot,
  f,
  flakeField,
  flame,
  footprints,
  glow,
  lantern,
  limb,
  merge,
  mole,
  moleScarf,
  moleSit,
  oval,
  place,
  rat,
  ratSit,
} from '../wild-wood/characters.mjs';

// Mr Badger: the morning after The Wild Wood. Badger, the Mole and the Rat are the very ones from
// The Wild Wood (and, before it, The River Bank and Mr Toad and the Open Road); the little hedgehogs
// are the Hedgehog from The Hare and the Hedgehog, smaller; the teacups come from Mrs Tiggy-Winkle.
// This file adds what this chapter needs: the whole Otter (only his head peeped out of the river in
// The River Bank), Badger sitting down, Badger's wooden spoon, his kitchen (beam, hams, fireplace,
// table), armchairs, the rug, his storerooms, the old stone arches, brambles and buttered toast.
// Standing characters have their feet at y = 0 and face us. The build only draws files named <n>.mjs,
// so this file is not a picture. Original designs, retold from Kenneth Grahame's The Wind in the Willows.

export {
  BADGER_ARMS,
  MOLE_ARMS,
  RAT_ARMS,
  at,
  badger,
  badgerHead,
  bareTree,
  candle,
  compose,
  dot,
  drip,
  f,
  flakeField,
  flame,
  footprints,
  glow,
  lantern,
  limb,
  merge,
  mole,
  moleScarf,
  moleSit,
  oval,
  place,
  rat,
  ratSit,
  shakeMarks,
  teacup,
};

const Z = (d) => `${d}Z`;
const mirror = (pts) => pts.map(([x, y, w]) => [-x, y, w]);

// ---------------------------------------------------------------------------------------------
// The Otter: big, sleek and brown, with the broad head of The River Bank (small round ears, a pale
// muzzle, a big dark nose and long whiskers), a pale chest, short strong legs with webbed feet and a
// long thick tail curling out behind him. mood: 'happy' (eyes open) or 'smile' (eyes shut, beaming).
const OTTER_FUR = [
  { c: PAL.terracotta, o: 0.6 },
  { c: PAL.slate, o: 0.45 },
];
const OT_HEAD = 'translate(0 -62) scale(0.8)';
const otBody = 'M-15 -66C-24 -60 -27 -40 -24 -16C-17 -10 17 -10 24 -16C27 -40 24 -60 15 -66';
const otChest = 'M-9 -60C-12 -48 -12 -30 -8 -20C-4 -17 4 -17 8 -20C12 -30 12 -48 9 -60Z';
const otShine = 'M-19 -52C-22 -42 -22 -32 -20 -24C-19 -32 -18.6 -42 -17 -51Z';
const otLeg = [
  [-10, -18, 9.4],
  [-11, -8, 8.6],
  [-11, -3, 8],
];
const otLegs = [limb(otLeg), limb(mirror(otLeg))];
const otFeet = oval(-14, -2, 8.6, 3.2) + oval(14, -2, 8.6, 3.2);
const otToes = 'M-20 -1l0 2M-15 -0.4l0 2M-10 -1l0 2M20 -1l0 2M15 -0.4l0 2M10 -1l0 2';
// the long thick tail, curling out on the ground to his right (our left)
const otTail = limb([
  [-16, -18, 11],
  [-32, -9, 10],
  [-48, -4, 8],
  [-60, -5, 5.6],
  [-68, -12, 3.2],
]);
export const OTTER_HEAD = at(0, -18, OT_HEAD);
export const OTTER_ARMS = {
  down: [
    [
      [-15, -58, 8],
      [-24, -42, 7.4],
      [-25, -31, 7],
    ],
    [
      [15, -58, 8],
      [24, -42, 7.4],
      [25, -31, 7],
    ],
  ],
  // the left paw waving high, the right one reaching out wide to the right (to hug someone)
  hug: [
    [
      [-15, -58, 8],
      [-30, -62, 7.4],
      [-36, -80, 7],
    ],
    [
      [15, -58, 8],
      [36, -60, 7.4],
      [56, -60, 7],
    ],
  ],
  // the right paw waving goodbye
  wave: [
    [
      [-15, -58, 8],
      [-24, -42, 7.4],
      [-25, -31, 7],
    ],
    [
      [15, -58, 8],
      [29, -63, 7.4],
      [33, -80, 7],
    ],
  ],
  // paws together in his lap (sitting, listening)
  lap: [
    [
      [-15, -58, 8],
      [-22, -40, 7.4],
      [-8, -30, 7],
    ],
    [
      [15, -58, 8],
      [22, -40, 7.4],
      [8, -30, 7],
    ],
  ],
};
const otterPaw = (pts) => arm(pts, OTTER_FUR, { r: 4.4, hand: { c: PAL.terracotta, o: 0.5 } });

function otterFace({ mood, look }) {
  const head = otterHead({ look });
  if (mood !== 'smile') return place(head, OT_HEAD);
  return place({ ...head, fills: [], glints: [], fine: [...head.fine, 'M-13 -24q4 -4.4 8 0M5 -24q4 -4.4 8 0'] }, OT_HEAD);
}

/** The Otter standing. snowy: snow on his fur and flying off him as he shakes himself (shake, shake!). */
export function otter({ mood = 'happy', look = 0, arms = OTTER_ARMS.down, snowy = false } = {}) {
  const body = {
    lines: [...otLegs, otTail, otBody],
    fine: [otFeet, otToes, 'M-23 -36l-3 -1M24 -30l3 -1'],
    washes: [
      ...OTTER_FUR.map((w) => ({ ...w, d: Z(otBody) + otLegs.map(Z).join('') + Z(otTail) + otFeet })),
      { c: PAL.ochre, o: 0.5, d: otChest },
    ],
    whites: [otShine],
  };
  const parts = [body, ...arms.map(otterPaw), otterFace({ mood, look })];
  if (snowy) {
    parts.push({
      whites: [dot(-20, -46, 2.6), dot(14, -40, 2.2), dot(-8, -26, 2), dot(20, -22, 2.4), dot(-4, -88, 2.4), dot(10, -84, 1.8), dot(40, -8, 2.2)],
      fine: [shakeMarks(0, -76, 30), drip(-44, -56), drip(46, -30), drip(-40, -24)],
      washes: [{ c: PAL.sky, o: 0.8, d: drip(-44, -56) + drip(46, -30) + drip(-40, -24) }],
    });
  }
  return merge(...parts);
}

/** The Otter sitting on the floor: no legs, the soles of his webbed feet towards us, his tail curled round. */
export function otterSit({ mood = 'happy', look = 0, arms = OTTER_ARMS.lap } = {}) {
  const soles = oval(-11, -12, 6, 7) + oval(11, -12, 6, 7);
  const tail = limb([
    [18, -16, 10],
    [34, -8, 9],
    [48, -4, 7],
    [60, -6, 5],
    [68, -12, 3],
  ]);
  return merge(
    {
      lines: [tail, otBody],
      fine: [soles, 'M-14 -16l0 3M-11 -17l0 3M-8 -16l0 3M14 -16l0 3M11 -17l0 3M8 -16l0 3'],
      washes: [...OTTER_FUR.map((w) => ({ ...w, d: Z(otBody) + Z(tail) })), { c: PAL.ochre, o: 0.5, d: otChest }, { c: PAL.terracotta, o: 0.5, d: soles }],
    },
    ...arms.map(otterPaw),
    otterFace({ mood, look }),
  );
}

// ---------------------------------------------------------------------------------------------
// The two little hedgehogs: the Hedgehog of The Hare and the Hedgehog (side on, facing right, feet
// at y = 0, about 75 tall), standing and bowing politely (bow, bow): tipped forward from his feet.
// side: 1 faces right, -1 faces left. Scale them in the scene.
export function hedgehogBow({ side = 1, bow = 24 } = {}) {
  const h = hedgehog({ arm: 'down', eye: 'happy', mouth: 'smile' });
  return place(h, `scale(${side} 1) rotate(${bow})`);
}

// ---------------------------------------------------------------------------------------------
// Mr Badger sitting in his armchair: his upper body, his gown over his knees and his old red slippers
// on the floor in front (feet at y = 0). arms: BADGER_ARMS or BADGER_SIT_ARMS.
export const BADGER_SIT_ARMS = {
  // both paws resting on the arms of the chair
  rest: [
    [
      [-24, -74, 13],
      [-38, -60, 12],
      [-46, -50, 11],
    ],
    [
      [24, -74, 13],
      [38, -60, 12],
      [46, -50, 11],
    ],
  ],
  // the left paw resting, the right one raised as he talks (a wise finger up)
  talk: [
    [
      [-24, -74, 13],
      [-38, -60, 12],
      [-46, -50, 11],
    ],
    [
      [24, -74, 13],
      [40, -64, 12],
      [42, -84, 11],
    ],
  ],
};
const bsLap = 'M-32 -46C-38 -36 -40 -26 -36 -18L-26 -16L-24 -2L24 -2L26 -16L36 -18C40 -26 38 -36 32 -46';
const bsSlippers = oval(-16, -3, 11, 4.6) + oval(16, -3, 11, 4.6);
export function badgerSit({ mood = 'happy', look = 0, arms = BADGER_SIT_ARMS.rest } = {}) {
  return merge(
    {
      lines: [bsLap],
      fine: ['M0 -42L0 -4', 'M-36 -18C-20 -14 -6 -14 0 -16M36 -18C20 -14 6 -14 0 -16', bsSlippers, 'M-22 -4q4 -3 8 0M10 -4q4 -3 8 0'],
      washes: [
        { c: PAL.terracotta, o: 0.72, d: Z(bsLap) },
        { c: PAL.red, o: 0.7, d: bsSlippers },
      ],
    },
    badger({ mood, look, arms, upper: true }),
  );
}

/** The space Badger takes up when he sits in an armchair (feet 6 below the chair's foot), for armchair({ hole }). */
export const BADGER_SEAT_HOLE = 'M-35 -50C-35 -70 -28 -80 -17 -80C-23 -90 -23 -112 -15 -120C-7 -126 7 -126 15 -120C23 -112 23 -90 17 -80C28 -80 35 -70 35 -50Z';

/** The space Badger takes up as he peeps out (badgerPeep), to leave the dark of the hole off him. */
export const BADGER_PEEP_HOLE =
  'M-31 -68C-31 -78 -24 -82 -18 -82C-23 -92 -23 -112 -15 -121C-7 -127 7 -127 15 -121C23 -112 23 -92 18 -82C22 -82 26 -81 30 -79C34 -86 36 -96 38 -104C40 -112 50 -112 50 -104C50 -94 46 -82 36 -72L31 -68Z';

/** Badger peeping out of a hole and waving: his head, shoulders and raised right paw (cut at y = -70). */
export function badgerPeep() {
  const sh = 'M-30 -70C-30 -78 -24 -82 -14 -82M14 -82C24 -82 30 -78 30 -70';
  const paw = arm(
    [
      [22, -78, 12],
      [40, -86, 11],
      [44, -106, 10],
    ],
    [{ c: PAL.terracotta, o: 0.72 }],
    { r: 5.6, hand: { c: PAL.ink, o: 0.55 } },
  );
  return merge(
    { lines: [sh], washes: [{ c: PAL.terracotta, o: 0.72, d: 'M-30 -70C-30 -78 -24 -82 -14 -82L14 -82C24 -82 30 -78 30 -70Z' }], fine: ['M-14 -82C-8 -76 -4 -72 0 -70C4 -72 8 -76 14 -82'] },
    paw,
    { fine: ['M50 -110q5 4 3 10M56 -114q7 6 4 15'] },
    badgerHead({ mood: 'happy', look: 1 }),
  );
}

/** Badger's big wooden spoon, held at (0, 0) (the middle of its handle), bowl up. */
export function spoon() {
  const handle = limb([
    [0, 22, 4.4],
    [0, -14, 4.6],
    [0, -22, 5],
  ]);
  const bowl = oval(0, -34, 8.4, 12.4);
  return {
    lines: [handle, bowl],
    fine: [oval(0, -35, 5, 8)],
    washes: [
      { c: PAL.ochre, o: 0.85, d: Z(handle) + bowl },
      { c: PAL.terracotta, o: 0.35, d: Z(handle) + bowl },
      { c: PAL.ochre, o: 0.9, d: oval(0, -35, 5, 8) },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// Badger's kitchen (the one of The Wild Wood, 10): a warm ochre wall, a red-tiled floor (floor line at
// y = fy), the old beam across the ceiling with hams hanging from it and a shelf of shining plates.
const ham = (x, y) =>
  `M${x} ${y}C${x + 12} ${y + 4} ${x + 16} ${y + 26} ${x + 10} ${y + 38}C${x + 6} ${y + 46} ${x - 6} ${y + 46} ${x - 10} ${y + 38}C${x - 16} ${y + 26} ${x - 12} ${y + 4} ${x} ${y}Z`;
export function kitchen({ fy = 264, hams = [140, 250], plates = [12, 40], shelfY = 114, beam = true, gaps = [] } = {}) {
  const floorFill = `M0 ${fy}C100 ${fy - 2} 300 ${fy + 2} 400 ${fy}`;
  // the floor line, broken where someone stands in front of it (gaps: [[x0, x1], …])
  const cuts = [0, ...gaps.flat(), 400];
  let floor = '';
  for (let i = 0; i < cuts.length; i += 2) if (cuts[i + 1] > cuts[i]) floor += `M${cuts[i]} ${fy}L${cuts[i + 1]} ${fy}`;
  const beamD = 'M-10 24L410 24L410 38L-10 38Z';
  const hamD = hams.map((x, i) => ham(x, 50 - (i % 2) * 4)).join('');
  const bones = hams.map((x, i) => oval(x, 48 - (i % 2) * 4, 3.4, 3)).join('');
  const strings = hams.map((x, i) => `M${x} 38L${x} ${46 - (i % 2) * 4}`).join('');
  const marks = hams.map((x, i) => `M${x - 8} ${68 - (i % 2) * 4}q8 4 16 0`).join('');
  const plateD = plates.map((x) => dot(x, shelfY - 14, 12)).join('');
  const shelf = plates.length ? `M${plates[0] - 12} ${shelfY}L${plates[plates.length - 1] + 16} ${shelfY}` : '';
  return {
    lines: [floor, ...(beam ? [beamD] : []), ...(shelf ? [shelf] : [])],
    fine: [hamD, strings, marks, plateD, plates.map((x) => dot(x, shelfY - 14, 6)).join('')],
    washes: [
      { c: PAL.ochre, o: 0.32, d: `M-10 -10L410 -10L410 ${fy}L-10 ${fy}Z` },
      { c: PAL.terracotta, o: 0.4, d: `${floorFill}L410 310L-10 310Z` },
      ...(beam ? [{ c: PAL.terracotta, o: 0.65, d: beamD }, { c: PAL.slate, o: 0.2, d: beamD }] : []),
      { c: PAL.terracotta, o: 0.75, d: hamD },
      { c: PAL.rose, o: 0.5, d: hamD },
      ...(plates.length ? [{ c: PAL.sky, o: 0.55, d: plateD }] : []),
    ],
    whites: [bones],
  };
}

/**
 * Badger's big fireplace, bottom left of its opening at (0, 0) (the opening is 60 wide and 88 tall),
 * with a crackling fire and a warm glow. pot: a black porridge pot hanging over the fire. w: how far
 * the stone surround reaches to the right (it may run off the picture).
 */
export function fireplace({ pot = false, w = 84 } = {}) {
  const surround = `M-16 0L-16 -134L${w} -134L${w} 0Z`;
  const mantel = `M-24 -146L${w + 8} -146L${w + 8} -134L-24 -134Z`;
  const opening = 'M0 0L0 -88C0 -106 60 -106 60 -88L60 0Z';
  const fire = 'M6 -6C0 -26 10 -42 18 -50C18 -36 26 -34 28 -42C30 -58 38 -68 46 -76C44 -60 54 -52 54 -38C56 -24 54 -14 50 -6Z';
  const logs = 'M4 -2L56 -6L56 0L4 2Z';
  const potD = 'M12 -70C12 -50 48 -50 48 -70Z';
  const chain = 'M30 -96L30 -76M24 -76L36 -76';
  return {
    lines: [surround.replace(/Z$/, ''), mantel, opening, ...(pot ? [potD] : [])],
    fine: [fire, flame(30, -6, 22), 'M18 -64l-3 -8M40 -84l3 -8', logs, ...(pot ? [chain, 'M8 -70L52 -70', 'M22 -78q-3 -6 0 -10M34 -80q-3 -6 0 -10'] : [])],
    washes: [
      { c: PAL.grey, o: 0.6, d: surround + mantel },
      { c: PAL.ink, o: 0.75, d: opening + fire, rule: 'evenodd' },
      { c: PAL.ochre, o: 0.9, d: fire },
      { c: PAL.red, o: 0.55, d: fire },
      { c: PAL.terracotta, o: 0.8, d: logs },
      ...(pot ? [{ c: PAL.ink, o: 0.8, d: potD }] : []),
      ...glow(30, -44, 120, 0.3),
    ],
  };
}

/** The big kitchen table seen from the front: its top from x0 to x1 at height y, its front edge and legs. */
export function table(x0, x1, y, { h = 40 } = {}) {
  const top = `M${x0 + 12} ${y}L${x1 - 12} ${y}L${x1} ${y + 20}L${x0} ${y + 20}Z`;
  const edge = `M${x0} ${y + 20}L${x1} ${y + 20}L${x1} ${y + 30}L${x0} ${y + 30}Z`;
  const legs = [x0 + 12, x1 - 12].map((x) => `M${x - 4} ${y + 30}L${x + 4} ${y + 30}L${x + 4} ${y + 30 + h}L${x - 4} ${y + 30 + h}Z`).join('');
  return {
    lines: [top, edge, legs],
    washes: [
      { c: PAL.terracotta, o: 0.7, d: top + edge },
      { c: PAL.ochre, o: 0.45, d: top },
      { c: PAL.terracotta, o: 0.6, d: legs },
    ],
  };
}

/** A bowl (of porridge), base centre at (0, 0), 40 wide. steam: hot curls above it. */
export function bowl({ steam = true } = {}) {
  const b = 'M-20 -14C-18 2 18 2 20 -14Z';
  const top = oval(0, -14, 20, 4);
  return {
    lines: [b, ...(steam ? ['M-8 -22q-3 -5 0 -9q3 -4 0 -8M8 -22q-3 -5 0 -9q3 -4 0 -8M0 -24q-3 -5 0 -9'] : [])],
    fine: [top],
    washes: [
      { c: PAL.sky, o: 0.8, d: b },
      { c: PAL.ochre, o: 0.5, d: top },
    ],
    whites: [oval(0, -14, 16, 2.6)],
  };
}

/** The open front door of the kitchen (bottom centre at 0, 0), with snowy daylight outside. */
export function kitchenDoor({ snow = true } = {}) {
  const frame = 'M-34 0L-34 -112C-34 -134 34 -134 34 -112L34 0';
  const way = 'M-28 0L-28 -110C-28 -128 28 -128 28 -110L28 0Z';
  const leaf = 'M-28 0L-28 -110C-34 -118 -42 -122 -54 -122L-54 8Z';
  return {
    lines: [frame, way, leaf],
    fine: ['M-41 -112L-41 4', dot(-48, -56, 2.6)],
    washes: [
      { c: PAL.sky, o: 0.45, d: way },
      { c: PAL.green, o: 0.85, d: leaf },
      { c: PAL.slate, o: 0.3, d: leaf },
      { c: PAL.ochre, o: 0.9, d: dot(-48, -56, 2.6) },
      { c: PAL.grey, o: 0.7, d: `${frame}Z${way}`, rule: 'evenodd' },
    ],
    ...(snow ? { whites: ['M-28 -8C-14 -14 14 -14 28 -10L28 0L-28 0Z'] } : {}),
  };
}

// ---------------------------------------------------------------------------------------------
// Armchairs, seen from the front (bottom centre at 0, 0), w wide and h tall at the back, in colour c.
// hole: a rough outline of whoever sits in it, left unpainted so the chair's colour stays behind them.
export function armchair({ w = 120, h = 150, c = PAL.green, hole = '' } = {}) {
  const hw = w / 2;
  const back = `M${-hw + 8} -50L${-hw + 8} ${-h + 24}C${-hw + 8} ${-h - 6} ${hw - 8} ${-h - 6} ${hw - 8} ${-h + 24}L${hw - 8} -50`;
  const backFill = Z(`${back}L${-hw + 8} -50`);
  const armL = `M${-hw} -14L${-hw} -60C${-hw} -70 ${-hw + 18} -70 ${-hw + 18} -60L${-hw + 18} -14Z`;
  const armR = `M${hw} -14L${hw} -60C${hw} -70 ${hw - 18} -70 ${hw - 18} -60L${hw - 18} -14Z`;
  const skirt = `M${-hw} -14L${hw} -14L${hw - 2} -6L${-hw + 2} -6Z`;
  const legs = `M${-hw + 6} -6L${-hw + 8} 0M${hw - 6} -6L${hw - 8} 0`;
  return {
    lines: [back, armL, armR, skirt],
    fine: [legs, `M${-hw + 9} -62q0 -3 0 -4M${hw - 9} -62q0 -3 0 -4`],
    washes: [
      { c, o: 0.62, d: backFill + hole, rule: 'evenodd' },
      { c, o: 0.75, d: armL + armR + skirt },
      { c: PAL.slate, o: 0.18, d: armL + armR + skirt },
    ],
  };
}

/** A round rag rug on the floor, centre (0, 0), rx by ry, with rings of colour. */
export function rug(rx = 150, ry = 26, { outline = true } = {}) {
  return {
    fine: outline ? [oval(0, 0, rx, ry), oval(0, 0, rx * 0.78, ry * 0.76)] : [],
    washes: [
      { c: PAL.red, o: 0.45, d: oval(0, 0, rx, ry) },
      { c: PAL.ochre, o: 0.55, d: oval(0, 0, rx * 0.78, ry * 0.76) },
      { c: PAL.green, o: 0.35, d: oval(0, 0, rx * 0.5, ry * 0.5) },
    ],
  };
}

// ---------------------------------------------------------------------------------------------
// Badger's storerooms: wooden shelves of good things (each item's base centre at 0, 0).
export function apples(list) {
  const red = list.filter((a) => a[2] !== 'g');
  const green = list.filter((a) => a[2] === 'g');
  const d = (l) => l.map(([x, y]) => dot(x, y - 6, 6)).join('');
  return {
    fine: [d(list), list.map(([x, y]) => `M${x} ${y - 12}l1 -4`).join('')],
    washes: [
      { c: PAL.red, o: 0.75, d: d(red) },
      { c: PAL.green, o: 0.85, d: d(green) },
    ],
  };
}
export function honeyJar() {
  const jar = 'M-10 0C-14 -6 -14 -20 -9 -24L9 -24C14 -20 14 -6 10 0Z';
  const lid = 'M-10 -24L10 -24L10 -30L-10 -30Z';
  return {
    lines: [jar],
    fine: [lid, 'M-11 -30l3 3M-5 -30l3 3M1 -30l3 3M7 -30l3 3', 'M-6 -16L6 -16L6 -9L-6 -9Z'],
    washes: [
      { c: PAL.ochre, o: 0.95, d: jar },
      { c: PAL.terracotta, o: 0.3, d: jar },
      { c: PAL.red, o: 0.5, d: lid },
    ],
    whites: ['M-6 -16L6 -16L6 -9L-6 -9Z', 'M-8 -20L-7 -6L-5.6 -6L-6.4 -20Z'],
  };
}
export function sack() {
  const s = 'M-16 0C-20 -10 -18 -26 -10 -32L-12 -38L12 -38L10 -32C18 -26 20 -10 16 0Z';
  return {
    lines: [s],
    fine: ['M-11 -33L11 -33', 'M-6 -20l2 3M4 -12l2 3M6 -24l-2 3'],
    washes: [
      { c: PAL.ochre, o: 0.55, d: s },
      { c: PAL.grey, o: 0.5, d: s },
    ],
  };
}
/** A neat pile of firewood logs seen end on (bottom centre at 0, 0), rows of round log ends. */
export function woodpile(rows = 3, cols = 4, r = 7) {
  let ends = '';
  let rings = '';
  for (let j = 0; j < rows; j++) {
    const n = cols - j;
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * r * 2;
      const y = -r - j * r * 1.75;
      ends += dot(x, y, r);
      rings += dot(x, y, r * 0.45);
    }
  }
  return {
    fine: [ends, rings],
    washes: [
      { c: PAL.ochre, o: 0.75, d: ends },
      { c: PAL.terracotta, o: 0.5, d: ends },
    ],
  };
}
/** A pile of nuts (bottom centre at 0, 0). */
export function nuts(n = 7, seed = 3) {
  const r = rng(seed);
  let d = '';
  for (let i = 0; i < n; i++) {
    const row = i < 4 ? 0 : 1;
    const x = row ? (i - 5) * 8 + 2 : (i - 1.5) * 8;
    d += oval(x + (r() - 0.5) * 2, -4 - row * 6, 4, 3.4);
  }
  return { fine: [d], washes: [{ c: PAL.terracotta, o: 0.7, d }, { c: PAL.ochre, o: 0.5, d }] };
}

// ---------------------------------------------------------------------------------------------
// The old stone city under the ground: a stone pillar (foot centre at 0, 0, w wide and h tall) built
// of big blocks, with a plain capital at the top.
export function pillar({ w = 40, h = 200, seed = 1 } = {}) {
  const r = rng(seed);
  const hw = w / 2;
  const shaft = `M${-hw} 0L${-hw} ${-h + 14}M${hw} 0L${hw} ${-h + 14}`;
  const cap = `M${-hw - 8} ${-h + 14}L${hw + 8} ${-h + 14}L${hw + 6} ${-h}L${-hw - 6} ${-h}Z`;
  const base = `M${-hw - 6} 0L${hw + 6} 0L${hw + 6} -10L${-hw - 6} -10Z`;
  let joints = '';
  for (let y = -10 - 34; y > -h + 14; y -= 34) joints += `M${-hw} ${f(y + (r() - 0.5) * 3)}L${hw} ${f(y + (r() - 0.5) * 3)}`;
  const cracks = `M${-hw + 6} ${-h * 0.5}l6 8l-2 8M${hw - 8} ${-h * 0.3}l-4 6`;
  const fill = `M${-hw} 0L${-hw} ${-h + 14}L${hw} ${-h + 14}L${hw} 0Z`;
  return {
    lines: [shaft, cap, base],
    fine: [joints, cracks],
    washes: [
      { c: PAL.grey, o: 0.8, d: fill + cap + base },
      { c: PAL.ochre, o: 0.25, d: fill + cap + base },
      { c: PAL.slate, o: 0.3, d: `M${hw - 10} 0L${hw - 10} ${-h + 14}L${hw} ${-h + 14}L${hw} 0Z` },
    ],
  };
}
/** A round stone arch springing from (x0, y) to (x1, y), its band of wedge-shaped stones t thick. */
export function arch(x0, x1, y, t = 20) {
  const cx = (x0 + x1) / 2;
  const R = (x1 - x0) / 2;
  const inner = `M${x0} ${y}A${R} ${R} 0 0 1 ${x1} ${y}`;
  const outer = `M${x0 - t} ${y}A${R + t} ${R + t} 0 0 1 ${x1 + t} ${y}`;
  const band = `${outer}L${x1} ${y}A${R} ${R} 0 0 0 ${x0} ${y}Z`;
  let wedges = '';
  for (let i = 1; i < 9; i++) {
    const a = Math.PI - (i / 9) * Math.PI;
    wedges += `M${f(cx + Math.cos(a) * R)} ${f(y - Math.sin(a) * R)}L${f(cx + Math.cos(a) * (R + t))} ${f(y - Math.sin(a) * (R + t))}`;
  }
  return {
    lines: [inner, outer],
    fine: [wedges],
    washes: [
      { c: PAL.grey, o: 0.8, d: band },
      { c: PAL.ochre, o: 0.25, d: band },
    ],
  };
}
/** An old tree root hanging down from (x, y), wriggling, len long, with little side rootlets. */
export function root(x, y, len, seed = 1) {
  const r = rng(seed);
  const pts = [];
  for (let i = 0; i <= 5; i++) pts.push([x + Math.sin(i * 1.3 + seed) * 7 + (r() - 0.5) * 4, y + (len * i) / 5, 7 * (1 - i / 6) + 1.2]);
  const d = limb(pts);
  let hairs = '';
  for (let i = 1; i < 5; i++) {
    const [px, py] = pts[i];
    const s = i % 2 ? 1 : -1;
    hairs += `M${f(px)} ${f(py)}q${f(s * 6)} 2 ${f(s * 10)} ${f(8 + r() * 6)}`;
  }
  return { lines: [d], fine: [hairs], washes: [{ c: PAL.terracotta, o: 0.7, d: Z(d) }, { c: PAL.ink, o: 0.25, d: Z(d) }] };
}

// ---------------------------------------------------------------------------------------------
// Brambles: arching thorny stems (dark red-brown) with a few dark winter leaves, rooted at (0, 0).
// size scales the clump; seed varies it; side: which way the stems lean (1 right, -1 left).
export function brambles({ size = 1, seed = 1, side = 1, snow = true } = {}) {
  const r = rng(seed * 31 + 7);
  const stems = [];
  let thorns = '';
  let leaves = '';
  const caps = [];
  for (let i = 0; i < 5; i++) {
    const dir = (i % 2 ? 1 : -1) * (i === 4 ? side : 1);
    const spread = (34 + r() * 30) * size;
    const hgt = (38 + r() * 30) * size;
    const pts = [
      [(i - 2) * 3 * size, 0, 4 * size],
      [dir * spread * 0.2, -hgt * 0.8, 3.4 * size],
      [dir * spread * 0.55, -hgt, 2.8 * size],
      [dir * spread * 0.9, -hgt * 0.72, 2.2 * size],
      [dir * spread * 1.1, -hgt * 0.22, 1.6 * size],
    ];
    stems.push(limb(pts));
    for (let k = 1; k < 5; k++) {
      const [x, y] = pts[k];
      thorns += `M${f(x)} ${f(y - 1.6 * size)}l${f(dir * 2 * size)} ${f(-3.4 * size)}M${f(x - dir * 4 * size)} ${f(y + 1.4 * size)}l${f(-dir * 2.6 * size)} ${f(2.6 * size)}`;
    }
    const [lx, ly] = pts[3];
    const s = dir * size;
    if (i % 2 === 0) leaves += `M${f(lx)} ${f(ly)}c${f(3 * s)} ${f(-7 * size)} ${f(10 * s)} ${f(-8 * size)} ${f(13 * s)} ${f(-5 * size)}c${f(-3 * s)} ${f(6 * size)} ${f(-9 * s)} ${f(8 * size)} ${f(-13 * s)} ${f(5 * size)}Z`;
    if (snow) caps.push(oval(pts[2][0], pts[2][1] - 2.6 * size, 7 * size, 2.2 * size));
  }
  return {
    lines: stems,
    fine: [thorns, leaves],
    washes: [
      { c: PAL.terracotta, o: 0.75, d: stems.map(Z).join('') },
      { c: PAL.red, o: 0.35, d: stems.map(Z).join('') },
      { c: PAL.green, o: 0.8, d: leaves },
      { c: PAL.slate, o: 0.3, d: leaves },
    ],
    whites: caps,
  };
}

// ---------------------------------------------------------------------------------------------
// Tea at the Rat's: a plate of hot buttered toast (base centre at 0, 0) and a teacup held up by a paw.
export function toastPlate() {
  const plate = oval(0, 0, 22, 5);
  const slice = (x, y) => `M${x - 10} ${y}L${x - 10} ${y - 12}C${x - 10} ${y - 18} ${x - 4} ${y - 18} ${x - 2} ${y - 15}C${x + 2} ${y - 18} ${x + 10} ${y - 18} ${x + 10} ${y - 12}L${x + 10} ${y}Z`;
  const toast = slice(-7, -2) + slice(7, -3);
  const butter = 'M-12 -10L-4 -11L-3 -7L-11 -6ZM4 -11L12 -12L12 -8L4 -7Z';
  return {
    lines: [plate],
    fine: [toast, butter],
    washes: [
      { c: PAL.sky, o: 0.45, d: plate },
      { c: PAL.ochre, o: 0.9, d: toast },
      { c: PAL.terracotta, o: 0.5, d: toast },
      { c: PAL.ochre, o: 0.95, d: butter },
    ],
    whites: [butter],
  };
}
