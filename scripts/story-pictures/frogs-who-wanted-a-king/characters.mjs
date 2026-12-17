import { PAL } from '../lib.mjs';
import { dot, oval } from '../stone-soup/characters.mjs';

// The Frogs Who Wanted a King: the little pond frog and the lily pad, shared by the two pictures.
// Each is drawn once here and placed in each picture with a transform (place). The build only draws
// files named <n>.mjs, so this file is not a picture.

export { compose, place, dot, oval, limb } from '../stone-soup/characters.mjs';

// ---------------------------------------------------------------------------------------------
// The pond frog (sitting, facing us, bottom centre at 0,0), about 44 wide and 33 tall: a squat green
// dome with two eye bumps on top, a pale tummy, rosy cheeks, folded back legs and webbed feet.
const F_EYES = [[-8, -28.5], [8, -28.5]];
const EYE_R = 3.7;
const PUPIL_R = 1.9;
// the top of the head, from one side of the face to the other over the two eye bumps
const fTop = 'C-17 -27 -14 -33 -8 -33C-3 -33 -1 -30 -2 -27Q0 -26 2 -27C1 -30 3 -33 8 -33C14 -33 17 -27 14 -22';
const fBody = `M-18 0C-22 -8 -20 -17 -14 -22${fTop}C20 -17 22 -8 18 0C8 2.5 -8 2.5 -18 0Z`;
const fTummy = oval(0, -6, 9, 5.5);
const fHaunch = 'M-16 -3C-25 -4 -27 -13 -19 -17M16 -3C25 -4 27 -13 19 -17';
const fHaunchWash = 'M-16 -3C-25 -4 -27 -13 -19 -17C-18 -10 -17 -6 -16 -3ZM16 -3C25 -4 27 -13 19 -17C18 -10 17 -6 16 -3Z';
const fFeet = 'M-17 0L-26 1M-17 0L-25 4M-17 0L-20 5M17 0L26 1M17 0L25 4M17 0L20 5';
const fArms = 'M-8 -11C-9 -7 -9 -4 -8 0M8 -11C9 -7 9 -4 8 0M-11 1l3 -1l3 1M5 1l3 -1l3 1';
const fSpots = dot(-15, -12, 1.4) + dot(14, -9, 1.2) + dot(-10, -24, 1) + dot(11, -23, 1.1);
// the wide-open croaking mouth, and the little marks of the croak rising from it
const fMouth = 'M-8 -19C-5 -21 5 -21 8 -19C7 -12.5 -7 -12.5 -8 -19Z';
const fTongue = oval(0, -15, 3.2, 1.7);
const fCroak = 'M-7 -38l-3 -5M0 -40l0 -6M7 -38l3 -5';

function eyes(look) {
  const [lx, ly] = look;
  const whites = [];
  const fine = [];
  const fills = [];
  const glints = [];
  for (const [x, y] of F_EYES) {
    whites.push(dot(x, y, EYE_R));
    fine.push(dot(x, y, EYE_R));
    fills.push(dot(x + lx, y + ly, PUPIL_R));
    glints.push(dot(x + lx - 0.6, y + ly - 0.7, 0.55));
  }
  return { whites, fine, fills, glints };
}

/** The frog croaking up at the sky: mouth wide open, eyes turned up. */
export function frog({ look = [0, -1.6], croak = true } = {}) {
  const e = eyes(look);
  return {
    lines: [fBody, fHaunch],
    fine: [fArms, fFeet, fMouth, ...(croak ? [fCroak] : []), ...e.fine],
    washes: [
      { c: PAL.green, o: 0.85, d: fBody + fTummy + fMouth, rule: 'evenodd' },
      { c: PAL.green, o: 0.75, d: fHaunchWash },
      { c: PAL.ochre, o: 0.35, d: fTummy },
      { c: PAL.green, o: 0.6, d: fSpots },
      { c: PAL.red, o: 0.75, d: fMouth },
      { c: PAL.rose, o: 0.8, d: fTongue },
      { c: PAL.rose, o: 0.7, d: dot(-13, -19, 1.9) + dot(13, -19, 1.9) },
    ],
    whites: e.whites,
    fills: e.fills,
    glints: e.glints,
  };
}

// The same frog hiding in the water: only the top of the head shows above the surface (y = -19),
// with the eyes peeking out. worried: raised brows. pad: a lily pad perched on the head like a hat.
export const WATER_Y = -19;
const peekHead = `M-15.5 -19C-15.5 -20.5 -15 -21.3 -14 -22${fTop}C15 -21.3 15.5 -20.5 15.5 -19`;

export function peekingFrog({ look = [1.4, 0], worried = true, pad = true } = {}) {
  const e = eyes(look);
  const fine = [...e.fine];
  if (worried) fine.push('M-12 -35l6 -2.5M12 -35l-6 -2.5');
  const out = {
    lines: [peekHead],
    fine,
    washes: [{ c: PAL.green, o: 0.85, d: `${peekHead}Z` }],
    whites: e.whites,
    fills: e.fills,
    glints: e.glints,
  };
  if (pad) {
    const p = lilyPad(52, -36.5);
    out.lines.push(...p.lines);
    out.fine.push(...p.fine);
    out.washes.push(...p.washes);
    // worried brows would hide under the pad: draw them as little sweat drops beside it instead
    if (worried) out.fine.splice(out.fine.length - 1, 1, 'M-22 -27c-1.5 2 -1.5 3.5 0 4c1.5 -0.5 1.5 -2 0 -4Z');
  }
  return out;
}

// ---------------------------------------------------------------------------------------------
// A lily pad, w wide, centred at (0, y), seen from the side and drooping at the edges a little, with
// a notch cut out at the front and veins running from it.
export function lilyPad(w = 52, y = 0) {
  const r = w / 2;
  const d = `M${-r} ${y + 3}C${-r * 0.9} ${y - 4} ${-r * 0.45} ${y - 6} 0 ${y - 6}C${r * 0.45} ${y - 6} ${r * 0.9} ${y - 4} ${r} ${y + 3}C${r * 0.6} ${y + 1.5} ${r * 0.25} ${y + 1} ${r * 0.08} ${y + 1.2}L0 ${y - 2.5}L${-r * 0.08} ${y + 1.2}C${-r * 0.25} ${y + 1} ${-r * 0.6} ${y + 1.5} ${-r} ${y + 3}Z`;
  const veins = `M0 ${y - 2.5}L${-r * 0.6} ${y - 3}M0 ${y - 2.5}L${r * 0.6} ${y - 3}M0 ${y - 2.5}L${-r * 0.2} ${y - 5}M0 ${y - 2.5}L${r * 0.25} ${y - 5}`;
  return { lines: [d], fine: [veins], washes: [{ c: PAL.green, o: 0.7, d }] };
}
