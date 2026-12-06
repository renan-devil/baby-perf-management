import { PAL } from '../lib.mjs';
import { arm, face, leg } from '../rapunzel/characters.mjs';
import { dot, f, limb, merge, oval, place } from '../stone-soup/characters.mjs';

// The Steadfast Tin Soldier: the one-legged tin soldier, the paper dancer, the paper castle with its
// mirror pond and wax swans, the black goblin in the snuffbox, the little boy, his little sister, the
// two street boys, the water rat, the big fish, the cook and the paper boat, shared by the ten
// pictures. Each is drawn once here and placed in each picture with a transform (place). The build
// only draws files named <n>.mjs, so this file is not a picture. Standing figures have their feet at
// y = 0 and look at us.

export { compose, place, merge, at, dot, oval, limb } from '../rapunzel/characters.mjs';
export { moon, star } from '../rapunzel/characters.mjs';

// ---------------------------------------------------------------------------------------------
// The tin soldier (the bottom of his round tin stand at 0,0), about 145 tall: a tall black hat with a
// red plume and a golden badge, a little moustache, a red jacket with a white cross-belt and golden
// buttons, ONE blue trouser leg (on our left: there is nothing under the right side of his jacket),
// a black boot, and his rifle held upright against his shoulder on our right.
const sBase = 'M-17 -7C-17 -12 17 -12 17 -7L17 -2C17 3 -17 3 -17 -2Z';
const sBaseTop = 'M-17 -7C-17 -2 17 -2 17 -7';
const sLeg = limb([[-6, -49, 11], [-6, -30, 10.5], [-6, -16, 10]]);
const sBoot = 'M-11.5 -19L-0.5 -19L-0.5 -12C3 -12 5 -11 5 -8L-11.5 -8Z';
const sJacket = 'M-13 -84C-15 -72 -17 -58 -17 -46L17 -46C17 -58 15 -72 13 -84C6 -87 -6 -87 -13 -84Z';
const sBelt = 'M-13 -82L-9 -84L15 -50L11 -47Z';
const sCollar = 'M-8 -85C-4 -81 4 -81 8 -85';
const sHem = 'M-17 -50L17 -50';
const sButtons = [dot(-1, -76, 1.4), dot(-1, -68, 1.4), dot(-1, -60, 1.4)].join('');
const sFace = oval(0, -93, 8.5, 9);
const sHat = 'M-10 -99C-11 -110 -11 -121 -10 -132L10 -132C11 -121 11 -110 10 -99Z';
const sPeak = 'M-11 -99C-4 -96 4 -96 11 -99L12 -102C4 -99 -4 -99 -12 -102Z';
const sPlume = 'M-3.5 -132C-5 -138 -2 -143 0 -146C2 -143 5 -138 3.5 -132Z';
const sTache = 'M0 -88.5C-2 -90 -5 -89.5 -6 -87C-4 -88 -2 -87.5 0 -87.5C2 -87.5 4 -88 6 -87C5 -89.5 2 -90 0 -88.5Z';
const sRifle = limb([[18.5, -58, 3.4], [17.5, -128, 2.8]]);
const sStock = 'M15.5 -64L21.5 -64L23 -50C20 -48 16 -48 14 -50Z';
const sArmR = [[13, -81, 7], [19, -70, 6.5], [18.5, -60, 6]]; // up to the rifle (our right)
const sArmL = [[-13, -81, 7], [-17, -68, 6.5], [-18, -55, 6]]; // straight down at his side

// his twenty-four brothers have two legs: the same leg and boot again, on our right
const sLeg2 = limb([[6, -49, 11], [6, -30, 10.5], [6, -16, 10]]);
const sBoot2 = 'M0.5 -19L11.5 -19L11.5 -12C15 -12 17 -11 17 -8L0.5 -8Z';

/** The tin soldier. look: where his eyes turn (-1 to 1). boat: only what shows above the paper boat's
 * rim (no leg, no stand). twoLegs: one of his brothers, who have both legs. */
export function soldier({ look = 0, boat = false, twoLegs = false } = {}) {
  const dx = look * 1.4;
  const legs = twoLegs ? [sLeg, sLeg2] : [sLeg];
  const boots = twoLegs ? sBoot + sBoot2 : sBoot;
  const lower = boat
    ? {}
    : {
        lines: [sBase, ...legs, boots],
        fine: [sBaseTop],
        washes: [
          { c: PAL.grey, o: 0.7, d: sBase },
          { c: PAL.sky, o: 0.95, d: legs.map((l) => `${l}Z`).join('') },
          { c: PAL.slate, o: 0.45, d: legs.map((l) => `${l}Z`).join('') },
          { c: PAL.ink, o: 0.85, d: boots },
        ],
      };
  return merge(
    lower,
    {
      lines: [sJacket, sRifle, sStock],
      fine: [sCollar, sHem, sBelt],
      washes: [
        { c: PAL.red, o: 0.82, d: sJacket },
        { c: PAL.grey, o: 0.8, d: `${sRifle}Z` },
        { c: PAL.terracotta, o: 0.85, d: sStock },
        { c: PAL.ochre, o: 0.95, d: sButtons },
      ],
      whites: [sBelt],
    },
    arm(sArmR, PAL.red, 0.82, 3.6),
    arm(sArmL, PAL.red, 0.82, 3.6),
    {
      lines: [sFace, sHat, sPeak],
      fine: [sPlume, sTache],
      washes: [
        { c: PAL.rose, o: 0.3, d: sFace },
        { c: PAL.rose, o: 0.7, d: dot(-5.5, -90, 2) + dot(5.5, -90, 2) },
        { c: PAL.ink, o: 0.85, d: sHat },
        { c: PAL.ink, o: 0.9, d: sPeak },
        { c: PAL.red, o: 0.9, d: sPlume },
        { c: PAL.ochre, o: 0.95, d: dot(0, -113, 3.2) },
        { c: PAL.ink, o: 0.7, d: sTache },
      ],
      fills: [dot(-3.4 + dx, -94.5, 1.6), dot(3.4 + dx, -94.5, 1.6)],
      glints: [dot(-3.9 + dx, -95.1, 0.5), dot(2.9 + dx, -95.1, 0.5), dot(-1, -114, 0.9)],
    },
  );
}

// ---------------------------------------------------------------------------------------------
// The paper dancer (the tip of her toe at 0,0), about 112 tall: a white muslin dress with a wide
// skirt, her arms held out wide, a blue ribbon over her shoulder with a shining golden spangle as big
// as her face, dark hair in a bun. She stands on the tip of one toe; the other leg is lifted so high
// behind her that it cannot be seen at all, so she looks one-legged, just like the soldier.
const dLeg = limb([[1, -44, 6], [1, -24, 5], [1.5, -7, 3.6], [1.5, 0, 2.4]]);
const dSkirt = 'M-8 -66C-20 -60 -33 -51 -40 -43C-28 -38 -12 -37 0 -37C12 -37 28 -38 40 -43C33 -51 20 -60 8 -66Z';
const dFrill = 'M-40 -43C-36 -39 -31 -41 -28 -39C-24 -37 -19 -40 -15 -38C-11 -36 -6 -39 -2 -37C2 -36 7 -39 11 -37C15 -36 20 -39 24 -38C28 -37 33 -40 40 -43';
const dFolds = 'M-6 -60C-12 -52 -16 -46 -20 -40M6 -60C10 -52 14 -46 18 -40M0 -62L0 -40';
const dBodice = 'M-7 -82C-8 -75 -8 -70 -8 -65L8 -65C8 -70 8 -75 7 -82C3 -84 -3 -84 -7 -82Z';
const dRibbon = 'M-8 -82L-5 -84L8 -67L4 -66Z';
const dFace = oval(0, -93, 7.5, 8);
const dHair = 'M-8 -94C-9 -101 -4 -102 0 -102C4 -102 9 -101 8 -94C6 -98 3 -97 0 -99C-3 -97 -6 -98 -8 -94Z';
const dBun = dot(0, -105, 4.2);
const spangle = (x, y, s) =>
  `M${f(x)} ${f(y - s)}L${f(x + s * 0.32)} ${f(y - s * 0.32)}L${f(x + s)} ${f(y)}L${f(x + s * 0.32)} ${f(y + s * 0.32)}L${f(x)} ${f(y + s)}L${f(x - s * 0.32)} ${f(y + s * 0.32)}L${f(x - s)} ${f(y)}L${f(x - s * 0.32)} ${f(y - s * 0.32)}Z`;
export const D_ARMS = {
  out: [
    [[-6, -80, 4.6], [-20, -85, 4.2], [-33, -93, 3.8]],
    [[6, -80, 4.6], [20, -85, 4.2], [33, -93, 3.8]],
  ],
  // flying: arms flung up and back
  fly: [
    [[-6, -80, 4.6], [-17, -92, 4.2], [-24, -106, 3.8]],
    [[6, -80, 4.6], [18, -90, 4.2], [30, -98, 3.8]],
  ],
};

/** The paper dancer. arms: from D_ARMS. look: where her eyes turn (-1 to 1). */
export function dancer({ arms = D_ARMS.out, look = 0 } = {}) {
  const dx = look * 1.2;
  const eyes = {
    fills: [dot(-3 + dx, -93.5, 1.4), dot(3 + dx, -93.5, 1.4)],
    glints: [dot(-3.4 + dx, -94, 0.45), dot(2.6 + dx, -94, 0.45)],
    fine: ['M-2.8 -89q2.8 2.6 5.6 0'],
  };
  return merge(
    {
      lines: [dLeg],
      washes: [{ c: PAL.rose, o: 0.45, d: `${dLeg}Z` }],
    },
    ...arms.map((a) => arm(a, PAL.rose, 0.45, 2.8)),
    {
      lines: [dSkirt, dBodice, dFace],
      fine: [dFrill, dFolds, dRibbon, dHair, dBun],
      whites: [dSkirt],
      washes: [
        { c: PAL.sky, o: 0.22, d: dSkirt },
        { c: PAL.rose, o: 0.12, d: dBodice },
        { c: PAL.sky, o: 0.95, d: dRibbon },
        { c: PAL.rose, o: 0.3, d: dFace },
        { c: PAL.rose, o: 0.65, d: dot(-4.6, -90.5, 1.6) + dot(4.6, -90.5, 1.6) },
        { c: PAL.terracotta, o: 0.9, d: dHair + dBun },
        { c: PAL.ink, o: 0.35, d: dHair + dBun },
      ],
    },
    {
      fine: [spangle(1, -74, 6.5)],
      washes: [{ c: PAL.ochre, o: 0.95, d: spangle(1, -74, 6.5) }],
      glints: [dot(0, -75.5, 1.1)],
    },
    eyes,
  );
}

// ---------------------------------------------------------------------------------------------
// The paper castle (the middle of its base at 0,0), about 190 wide and 165 tall: a flat cut-out front
// with two pointed-roofed towers, battlements, little windows and a big arched door in the middle,
// where the dancer stands. The mirror pond with its two wax swans is drawn on its own (pond), to sit
// beside the castle.
const cWall = 'M-62 0L-62 -88L-50 -88L-50 -96L-38 -96L-38 -88L-26 -88L-26 -96L-14 -96L-14 -88L-2 -88L-2 -96L10 -96L10 -88L22 -88L22 -96L34 -96L34 -88L46 -88L46 -96L58 -96L58 -88L62 -88L62 0Z';
const cTowerL = 'M-94 0L-94 -118L-62 -118L-62 0Z';
const cTowerR = 'M62 0L62 -118L94 -118L94 0Z';
const cRoofL = 'M-99 -118L-78 -154L-57 -118Z';
const cRoofR = 'M57 -118L78 -154L99 -118Z';
const cFlag = 'M-78 -154L-78 -166L-66 -162L-78 -158';
export const C_DOOR = 'M-28 0L-28 -50C-28 -78 28 -78 28 -50L28 0Z';
const cWins = ['M-84 -98L-84 -88C-84 -82 -72 -82 -72 -88L-72 -98Z', 'M72 -98L72 -88C72 -82 84 -82 84 -88L84 -98Z', 'M-54 -76L-54 -64L-42 -64L-42 -76Z', 'M42 -76L42 -64L54 -64L54 -76Z', 'M-84 -54L-84 -42L-72 -42L-72 -54Z', 'M72 -54L72 -42L84 -42L84 -54Z'];
const cBricks = 'M-56 -40l9 0M-52 -18l9 0M44 -30l9 0M48 -12l9 0M-88 -20l9 0M74 -16l9 0M-10 -84l9 0M12 -80l9 0';

export function castle() {
  return {
    lines: [cTowerL, cTowerR, cWall, cRoofL, cRoofR, C_DOOR, ...cWins, cFlag],
    fine: [cBricks, 'M-62 -88L62 -88'],
    washes: [
      { c: PAL.grey, o: 0.3, d: `${cTowerL}${cTowerR}${cWall}` },
      { c: PAL.ochre, o: 0.2, d: `${cTowerL}${cTowerR}${cWall}` },
      { c: PAL.rose, o: 0.85, d: cRoofL + cRoofR },
      { c: PAL.red, o: 0.85, d: 'M-78 -166L-66 -162L-78 -158Z' },
      { c: PAL.sky, o: 0.4, d: C_DOOR },
      { c: PAL.sky, o: 0.8, d: cWins.join('') },
    ],
  };
}

/** A wax swan swimming to the left (waterline middle at 0,0), about 22 long. */
export function swan() {
  const body = 'M-6 -2C-4 3 8 3 11 -5C8 -3 5 -4 3 -6C0 -3 -3 -2 -6 -2Z';
  const neck = limb([[-4, -2, 2.8], [-6, -8, 2.5], [-3, -13, 2.4], [-5, -15, 2.4]]);
  const beak = 'M-7 -15.5L-11 -14.2L-7 -13.2Z';
  return {
    lines: [body, neck],
    fine: [beak, 'M2 -3q3 -1 6 -3'],
    whites: [body, `${neck}Z`],
    washes: [{ c: PAL.terracotta, o: 0.9, d: beak }],
    fills: [dot(-4.6, -15.2, 0.7)],
  };
}

/** The mirror pond (its middle at 0,0), about 100 wide, with two wax swans. */
export function pond() {
  const d = oval(0, 0, 50, 11);
  return merge(
    {
      lines: [d],
      fine: ['M-30 6l14 0M8 -6l16 0'],
      washes: [{ c: PAL.sky, o: 0.75, d }, { c: PAL.slate, o: 0.25, d }],
      glints: ['M-40 -2C-28 -6 -16 -7 -6 -6C-16 -4 -28 -2 -40 0Z'],
    },
    place(swan(), 'translate(-12 2) scale(1.5)'),
    place(swan(), 'translate(26 4) scale(1.2)'),
  );
}

// ---------------------------------------------------------------------------------------------
// The snuffbox and the black goblin inside it (the middle of the box's bottom at 0,0). The box is a
// little terracotta box with its lid flung open behind; the goblin is a round black head with
// pointed ears, big white eyes under cross brows and a cross little mouth, a red ruff, and two thin
// arms, on a coiled spring. pop: how high the spring stands (0: shut in the box).
const bBox = 'M-24 -26L24 -26L24 0L-24 0Z';
const bBand = 'M-24 -20L24 -20M-24 -6L24 -6';
const bLid = 'M-24 -26L24 -26L30 -46L-18 -46Z';
export function snuffbox({ pop = 60, mood = 'cross' } = {}) {
  const box = {
    lines: [bBox],
    fine: [bBand, dot(0, -13, 2.4)],
    washes: [{ c: PAL.terracotta, o: 0.85, d: bBox }, { c: PAL.ochre, o: 0.9, d: dot(0, -13, 2.4) }],
  };
  const lid = { lines: [bLid], washes: [{ c: PAL.terracotta, o: 0.65, d: bLid }, { c: PAL.ochre, o: 0.3, d: bLid }] };
  if (!pop) {
    return merge(box, { lines: ['M-26 -26L26 -26L26 -31L-26 -31Z'], washes: [{ c: PAL.terracotta, o: 0.7, d: 'M-26 -26L26 -26L26 -31L-26 -31Z' }] });
  }
  // the spring: a zigzag coil from the box up to the goblin's ruff
  const top = -26 - pop;
  let spring = 'M0 -26';
  const n = 7;
  for (let i = 1; i <= n; i++) spring += `L${i % 2 ? 9 : -9} ${f(-26 - (pop * (i - 0.5)) / n)}`;
  spring += `L0 ${f(top)}`;
  const ruff = `M-16 ${top}C-12 ${top - 6} -6 ${top - 2} 0 ${top - 6}C6 ${top - 2} 12 ${top - 6} 16 ${top}C10 ${top + 5} -10 ${top + 5} -16 ${top}Z`;
  const hy = top - 20;
  const head = `M-15 ${hy}C-15 ${hy - 12} -8 ${hy - 17} 0 ${hy - 17}C8 ${hy - 17} 15 ${hy - 12} 15 ${hy}C15 ${hy + 11} 8 ${hy + 16} 0 ${hy + 16}C-8 ${hy + 16} -15 ${hy + 11} -15 ${hy}Z`;
  const ears = `M-13 ${hy - 6}L-26 ${hy - 18}L-14 ${hy + 1}ZM13 ${hy - 6}L26 ${hy - 18}L14 ${hy + 1}Z`;
  const eyes = dot(-6, hy - 2, 4.6) + dot(6, hy - 2, 4.6);
  const brows = `M-12 ${hy - 10}L-2 ${hy - 6}M12 ${hy - 10}L2 ${hy - 6}`;
  const mouth = mood === 'cross' ? `M-6 ${hy + 9}C-3 ${hy + 6} 3 ${hy + 6} 6 ${hy + 9}C3 ${hy + 7.5} -3 ${hy + 7.5} -6 ${hy + 9}Z` : `M-6 ${hy + 7}C-3 ${hy + 11} 3 ${hy + 11} 6 ${hy + 7}C3 ${hy + 9} -3 ${hy + 9} -6 ${hy + 7}Z`;
  const armL = limb([[-12, top + 2, 4], [-26, top - 4, 3.6], [-34, top - 16, 3.2]]);
  const armR = limb([[12, top + 2, 4], [26, top - 4, 3.6], [34, top - 16, 3.2]]);
  const hands = dot(-35, top - 18, 3.6) + dot(35, top - 18, 3.6);
  return merge(lid, {
    lines: [spring, armL, armR, ruff, head, ears],
    fine: [hands],
    washes: [
      { c: PAL.ink, o: 0.82, d: `${armL}Z${armR}Z${hands}` },
      { c: PAL.red, o: 0.85, d: ruff },
      { c: PAL.ink, o: 0.85, d: head + ears },
    ],
    whites: [eyes, mouth, `M-8 ${hy - 12}C-5 ${hy - 14} -1 ${hy - 15} 2 ${hy - 15}C-1 ${hy - 13} -5 ${hy - 12} -8 ${hy - 10}Z`],
    fills: [dot(-5, hy - 1.4, 2), dot(5, hy - 1.4, 2)],
    once: [brows],
  }, box);
}

// ---------------------------------------------------------------------------------------------
// Children. A child standing (feet at 0,0), about 110 tall, head at (0, -88). who: 'boy' (the little
// boy: chestnut hair, green jersey, slate shorts), 'girl' (his little sister: golden pigtails with
// red bows, a rose dress), 'cap' and 'curly' (the two street boys: an ochre jersey and a slate cap;
// a sky jersey and dark curls).
export const C_HEAD = [0, -88];
const cFace = oval(0, 0, 11, 11.5);
const HAIR = {
  boy: 'M-11.5 1C-13 -9 -7 -14 0 -14C7 -14 13 -9 11.5 1C10 -4 7 -7 4 -8C2 -5 -3 -6 -5 -9C-7 -6 -9 -3 -11.5 1Z',
  girl: 'M-11.5 2C-13 -9 -7 -14 0 -14C7 -14 13 -9 11.5 2C10 -3 7 -7 1 -9C-3 -6 -8 -4 -11.5 2Z',
  curly: 'M-12 2C-16 -2 -14 -8 -10 -9C-10 -14 -4 -16 0 -14C4 -16 10 -14 10 -9C14 -8 16 -2 12 2C10 -3 7 -6 3 -7C0 -5 -4 -5 -6 -8C-8 -5 -10 -2 -12 2Z',
};
const CAP = 'M-12 -4C-13 -12 -7 -16 0 -16C7 -16 13 -12 12 -4C6 -6 -6 -6 -12 -4ZM10 -5C15 -6 20 -5 21 -3C17 -2 13 -2 10 -3Z';
const PIGTAILS = 'M-11 -2C-18 0 -20 8 -17 14C-14 10 -12 5 -10 2ZM11 -2C18 0 20 8 17 14C14 10 12 5 10 2Z';
const BOWS = 'M-12 -3L-17 -8L-17 -1ZM-12 -3L-8 -8L-8 0ZM12 -3L17 -8L17 -1ZM12 -3L8 -8L8 0Z';

export function childHead({ who = 'boy', mood = 'happy' } = {}) {
  const hair = who === 'cap' ? HAIR.boy : HAIR[who];
  const hairC = who === 'girl' ? PAL.ochre : who === 'curly' ? PAL.ink : PAL.terracotta;
  const out = merge(
    {
      lines: [cFace],
      fine: [hair],
      washes: [
        { c: hairC, o: who === 'curly' ? 0.6 : 0.85, d: hair },
        { c: PAL.rose, o: 0.28, d: cFace },
        { c: PAL.rose, o: 0.7, d: dot(-6.5, 5, 2.2) + dot(6.5, 5, 2.2) },
      ],
    },
    face(mood),
  );
  if (who === 'girl') {
    out.lines.push(PIGTAILS);
    out.fine.push(BOWS);
    out.washes.push({ c: PAL.ochre, o: 0.85, d: PIGTAILS }, { c: PAL.red, o: 0.85, d: BOWS });
  }
  if (who === 'cap') {
    out.lines.push(CAP);
    out.washes.push({ c: PAL.slate, o: 0.8, d: CAP });
  }
  return out;
}

const COL = {
  boy: { top: PAL.green, legs: PAL.slate },
  girl: { top: PAL.rose, legs: PAL.rose },
  cap: { top: PAL.ochre, legs: PAL.slate },
  curly: { top: PAL.sky, legs: PAL.grey },
};
export const C_ARMS = {
  down: [
    [[-11, -74, 7], [-17, -60, 6.5], [-19, -46, 6]],
    [[11, -74, 7], [17, -60, 6.5], [19, -46, 6]],
  ],
};
const cJersey = 'M-11 -77C-16 -70 -18 -56 -18 -42C-6 -39 6 -39 18 -42C18 -56 16 -70 11 -77';
const cDress = 'M-10 -77C-16 -68 -22 -50 -27 -30C-9 -26 9 -26 27 -30C22 -50 16 -68 10 -77';
export const C_LEGS = {
  stand: [
    [[-6, -42, 8], [-6, -22, 7.5], [-6, -5, 7]],
    [[6, -42, 8], [6, -22, 7.5], [6, -5, 7]],
  ],
  walk: [
    [[-6, -42, 8], [-10, -22, 7.5], [-14, -5, 7]],
    [[6, -42, 8], [9, -22, 7.5], [10, -5, 7]],
  ],
  // jumping up on tiptoe, reaching forward
  reach: [
    [[-6, -42, 8], [-10, -22, 7.5], [-16, -7, 7]],
    [[6, -42, 8], [10, -22, 7.5], [12, -4, 7]],
  ],
};

/** A child standing. who: 'boy', 'girl', 'cap' or 'curly'. upper: only above y = -40 (behind a table). */
export function child({ who = 'boy', mood = 'happy', arms = C_ARMS.down, legs = C_LEGS.stand, tilt = 0, upper = false } = {}) {
  const { top, legs: legC } = COL[who];
  const girl = who === 'girl';
  const body = girl ? cDress : cJersey;
  const fill = `${body}C4 -79 -4 -79 ${girl ? -10 : -11} -77Z`;
  const parts = [];
  if (!upper) {
    if (girl) {
      // her legs show under the dress
      const ls = legs.map((l) => l.map(([x, y, w]) => [x, Math.max(y, -30), w * 0.7]));
      parts.push(...ls.map((l, i) => leg(l, PAL.rose, PAL.red, i ? 1 : -1)));
    } else parts.push(...legs.map((l, i) => leg(l, legC, PAL.terracotta, i ? 1 : -1)));
  }
  const bodyPart = upper
    ? { lines: [girl ? 'M-10 -77C-15 -68 -18 -56 -20 -40M10 -77C15 -68 18 -56 20 -40' : 'M-11 -77C-16 -70 -18 -56 -18 -40M11 -77C16 -70 18 -56 18 -40'], washes: [{ c: top, o: 0.65, d: girl ? 'M-10 -77C-15 -68 -18 -56 -20 -40L20 -40C18 -56 15 -68 10 -77C4 -79 -4 -79 -10 -77Z' : 'M-11 -77C-16 -70 -18 -56 -18 -40L18 -40C18 -56 16 -70 11 -77C4 -79 -4 -79 -11 -77Z' }] }
    : { lines: [body], fine: girl ? ['M-9 -58C-2 -55 2 -55 9 -58'] : ['M-17 -46C-6 -43 6 -43 17 -46'], washes: [{ c: top, o: 0.65, d: fill }] };
  return merge(
    ...parts,
    bodyPart,
    { fine: ['M-6 -77C-3 -73 3 -73 6 -77'] },
    ...arms.map((a) => arm(a, top, 0.65, 4.4)),
    place(childHead({ who, mood }), `translate(${C_HEAD[0]} ${C_HEAD[1]}) rotate(${tilt})`),
  );
}

// ---------------------------------------------------------------------------------------------
// The cook (the middle of her waist at 0,0: she is seen from the waist up, behind her kitchen
// table), about 165 tall: a puffy white cap, a round rosy face, a sky-blue dress with rolled-up
// sleeves and a white apron bib. Head at (0, -122).
export const K_HEAD = [0, -122];
const kFace = oval(0, 0, 17, 18);
const kCap = 'M-19 -7C-26 -24 -12 -32 0 -30C12 -32 26 -24 19 -7C12 -11 -12 -11 -19 -7Z';
const kHair = 'M-17 -6C-19 0 -18 6 -16 9M17 -6C19 0 18 6 16 9';
const kBody = 'M-18 -102C-34 -98 -42 -84 -44 -60L-44 0L44 0L44 -60C42 -84 34 -98 18 -102';
const kBib = 'M-16 -70L16 -70L18 0L-18 0Z';
export function cookHead({ mood = 'surprised' } = {}) {
  return merge(
    {
      lines: [kFace, kCap],
      fine: [kHair, 'M-14 -14q4 -5 8 -2M0 -20q4 -4 8 0M8 -14q4 -4 8 0'],
      washes: [
        { c: PAL.rose, o: 0.32, d: kFace },
        { c: PAL.grey, o: 0.25, d: kCap },
        { c: PAL.terracotta, o: 0.6, d: 'M-17 -6C-19 0 -18 6 -16 9L-14 9C-15 4 -15 -2 -13 -7ZM17 -6C19 0 18 6 16 9L14 9C15 4 15 -2 13 -7Z' },
        { c: PAL.rose, o: 0.7, d: dot(-10, 7, 3.4) + dot(10, 7, 3.4) },
      ],
      whites: [kCap],
    },
    place(face(mood, 6.5, 8), 'scale(1.15)'),
  );
}
export function cook({ mood = 'surprised', arms, tilt = 0 } = {}) {
  return merge(
    {
      lines: [kBody, kBib],
      fine: ['M-16 -70L-12 -100M16 -70L12 -100', 'M-10 -103C-4 -98 4 -98 10 -103'],
      washes: [{ c: PAL.sky, o: 0.6, d: `${kBody}C6 -105 -6 -105 -18 -102Z` }],
      whites: [kBib],
    },
    ...arms.map((a) => arm(a, PAL.sky, 0.6, 7)),
    place(cookHead({ mood }), `translate(${K_HEAD[0]} ${K_HEAD[1]}) rotate(${tilt})`),
  );
}

// ---------------------------------------------------------------------------------------------
// The water rat (his hind feet at 0,0), about 120 tall, standing up on his hind legs and facing left:
// grey fur, a long pointed snout with a pink nose and whiskers, round pink-lined ears, two big front
// teeth, a pale tummy and a long curly tail. He holds one paw up in front of him: "Stop!"
const rBody = 'M-10 -74C-24 -68 -28 -44 -26 -22C-24 -6 -14 2 0 2C14 2 22 -6 22 -22C22 -46 14 -68 2 -76Z';
const rBelly = 'M-14 -56C-20 -40 -20 -20 -12 -6C-4 0 4 -2 6 -10C0 -24 -2 -40 -6 -58Z';
const rHead = 'M2 -76C-6 -92 -22 -98 -42 -98C-50 -98 -54 -94 -50 -90C-38 -82 -22 -70 -10 -66C-4 -66 2 -70 2 -76Z';
const rEar = (x, y) => oval(x, y, 9, 10);
const rFeet = 'M-18 0C-28 0 -32 3 -28 5L-8 5L-8 0ZM6 0C-2 0 -4 3 -1 5L16 5L16 0Z';
export function rat({ mood = 'cross' } = {}) {
  const tail = limb([[18, -8, 5], [34, -3, 4], [50, -8, 3], [55, -22, 2.4], [46, -36, 1.8]]);
  const armUp = limb([[-10, -56, 7], [-30, -50, 6], [-48, -56, 5]]);
  const paw = 'M-45 -56C-52 -54 -57 -60 -55 -68C-54 -72 -51 -72 -50.5 -68C-51 -75 -47 -77 -45.5 -71C-45 -66 -42 -59 -45 -56Z';
  const armDown = limb([[0, -58, 7], [-6, -44, 6], [-14, -36, 5]]);
  const ears = rEar(-6, -88) + rEar(8, -82);
  const inner = oval(-6, -88, 5, 6) + oval(8, -82, 5, 6);
  const whiskers = 'M-44 -92L-62 -98M-44 -90L-64 -90M-44 -88L-60 -82';
  const teeth = 'M-36 -84L-36 -78L-32 -78L-32 -84';
  const eye = dot(-22, -90, 2.4);
  const brow = mood === 'cross' ? 'M-28 -97L-17 -94' : 'M-28 -96q5 -3 10 0';
  return {
    lines: [tail, rBody, ears, rHead, armUp, armDown, rFeet],
    fine: [whiskers, teeth, paw, rBelly, 'M-30 -88q4 2 8 0'],
    once: [brow],
    washes: [
      { c: PAL.grey, o: 0.85, d: `${rBody}${rHead}${ears}${armUp}Z${armDown}Z${paw}` },
      { c: PAL.slate, o: 0.35, d: `${rBody}${rHead}` },
      { c: PAL.rose, o: 0.75, d: `${inner}${tail}Z${paw}${dot(-51, -94, 3)}${rFeet}` },
    ],
    whites: [rBelly, teeth],
    fills: [eye, dot(-51, -94, 2.2)],
    glints: [dot(-22.8, -90.8, 0.8)],
  };
}

// ---------------------------------------------------------------------------------------------
// The big fish (the middle of its body at 0,0), about 240 long, swimming to the left with its mouth
// opened wide: an ochre-and-terracotta carp with a round eye, scales, fins and a forked tail.
const fUpper = 'M-104 -44C-76 -62 -20 -66 20 -58C50 -52 74 -34 84 -10';
const fLower = 'M-100 44C-70 58 -20 60 20 52C50 46 72 28 84 8';
const fMouth = 'M-104 -44C-88 -30 -70 -12 -52 -2C-70 8 -86 28 -100 44';
const fBody = `${fUpper}L84 8C72 28 50 46 20 52C-20 60 -70 58 -100 44C-86 28 -70 8 -52 -2C-70 -12 -88 -30 -104 -44Z`;
const fGape = 'M-104 -44C-88 -30 -70 -12 -52 -2C-70 8 -86 28 -100 44C-112 20 -114 -22 -104 -44Z';
const fLips = 'M-104 -44C-88 -30 -70 -12 -52 -2C-70 -10 -86 -26 -100 -40ZM-100 44C-86 28 -70 8 -52 -2C-70 12 -84 28 -96 40Z';
const fTail = 'M82 -8L124 -46C118 -20 118 20 124 46L82 8Z';
const fGill = 'M-30 -50C-20 -24 -20 22 -30 48';
const fFinTop = 'M-6 -64C4 -82 30 -84 44 -54';
const fFinLow = 'M0 30C8 46 22 52 34 46C26 40 18 34 14 28Z';
export function fish() {
  let scales = '';
  for (let x = -12; x < 70; x += 16) for (let y = -36 + ((x / 16) % 2) * 8; y < 36; y += 16) scales += `M${x} ${y}q5 6 0 12`;
  return {
    lines: [fUpper, fLower, fMouth, fTail, fFinTop, fGill],
    fine: [scales, fFinLow, 'M96 -18L112 -30M96 0L116 0M96 18L112 30', 'M4 -64L10 -76M18 -62L22 -76M30 -58L34 -70'],
    washes: [
      { c: PAL.ochre, o: 0.85, d: fBody },
      { c: PAL.terracotta, o: 0.55, d: `${fUpper}L84 -10C50 -30 -40 -36 -70 -20Z` },
      { c: PAL.terracotta, o: 0.8, d: `${fTail}${fFinTop}Z${fFinLow}` },
      { c: PAL.ink, o: 0.7, d: fGape },
      { c: PAL.red, o: 0.5, d: fGape },
      { c: PAL.rose, o: 0.9, d: fLips },
    ],
    whites: [dot(-50, -34, 9)],
    fills: [dot(-52, -34, 4.6)],
    glints: [dot(-53.5, -35.8, 1.4)],
  };
}

// ---------------------------------------------------------------------------------------------
// The newspaper boat (the middle of its rim at 0,0), about 100 long: a folded paper boat with high
// pointed ends, grey newspaper with lines of print. The soldier stands in it (soldier({ boat: true })
// placed with his hem near the rim).
const pHull = 'M-58 -28C-40 -6 40 -6 58 -28L40 14C14 20 -14 20 -40 14Z';
const pRim = 'M-58 -28C-40 -6 40 -6 58 -28';
const pFold = 'M-40 14L0 -8L40 14';
export function paperBoat() {
  const print = 'M-44 -10l10 0M-40 -4l12 0M-34 3l10 0M30 -10l12 0M28 -4l10 0M26 3l8 0M-12 10l24 0M-6 14l12 0';
  return {
    lines: [pHull],
    fine: [pRim, pFold, print],
    washes: [{ c: PAL.grey, o: 0.5, d: pHull }],
    whites: [pHull],
  };
}

/** A soldier riding in the paper boat: the boat placed at (0,0) with the soldier standing in it. */
export function soldierInBoat({ look = 0 } = {}) {
  return merge(place(soldier({ look, boat: true }), 'translate(0 34)'), paperBoat());
}

// ---------------------------------------------------------------------------------------------
// Little marks.

/** Wind lines: curly gusts blowing to the right from (x, y), each len long. */
export function gusts(list) {
  return list.map(([x, y, len]) => `M${x} ${y}C${x + len * 0.4} ${y - 4} ${x + len * 0.7} ${y + 4} ${x + len} ${y}C${x + len + 6} ${y - 3} ${x + len + 4} ${y - 10} ${x + len - 2} ${y - 8}`).join('');
}

/** Raindrops / water drops (a teardrop of size s at x, y). */
export const drop = (x, y, s = 1) => `M${f(x)} ${f(y - 6 * s)}C${f(x + 3 * s)} ${f(y - s)} ${f(x + 4 * s)} ${f(y + 3 * s)} ${f(x)} ${f(y + 4 * s)}C${f(x - 4 * s)} ${f(y + 3 * s)} ${f(x - 3 * s)} ${f(y - s)} ${f(x)} ${f(y - 6 * s)}Z`;

