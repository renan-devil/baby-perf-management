// The Dog in the Manger: the little brown Dog and the big Ox, drawn once here and placed in both
// pictures with transforms (paths / transformPath). The build only draws files named <n>.mjs, so
// this file is not a picture.

const f = (n) => Math.round(n * 10) / 10;

/** A round dot (eye, pupil, glint) as path data. */
export const dot = (x, y, r, ry = r) => `M${f(x - r)} ${f(y)}a${r} ${ry} 0 1 0 ${f(2 * r)} 0a${r} ${ry} 0 1 0 ${f(-2 * r)} 0Z`;

// ---------------------------------------------------------------------------------------------
// The Ox's head, in profile facing left, centre (0,0). Muzzle on the left, horns and ear behind.
export const oxHead =
  'M-46 6C-50 -6 -42 -16 -28 -18C-16 -20 -4 -28 10 -30C24 -32 34 -24 34 -10C34 4 26 16 12 22C0 28 -16 30 -30 28C-42 26 -46 18 -46 6Z';
export const oxMuzzle = 'M-46 6C-50 -6 -42 -16 -28 -18L-24 -16C-18 -4 -18 14 -24 28L-30 28C-42 26 -46 18 -46 6Z';
export const oxMuzzleLine = 'M-25 -16C-18 -4 -18 14 -24 27';
export const oxNostril = 'M-41 1c-2 -3 1 -6 4 -4';
export const oxMouth = 'M-45 16C-39 20 -33 20 -27 18';
export const oxHorns = 'M2 -28C-2 -42 -12 -50 -22 -50C-14 -46 -8 -38 -6 -27ZM20 -30C22 -42 30 -48 38 -47C32 -43 29 -37 28 -28';
export const oxEar = 'M31 -17C41 -23 50 -21 54 -15C47 -9 39 -7 32 -6';
export const oxForelock = 'M6 -29c-3 -6 1 -11 6 -8c1 -6 7 -7 9 -1';
export const oxEyeWhite = dot(2, -11, 5.2, 4.8);

// ---------------------------------------------------------------------------------------------
// The little brown Dog, lying down and facing right; (0,0) under the middle of his body.
export const dogBody = 'M-34 0C-46 -4 -46 -20 -34 -25C-20 -31 2 -31 16 -26C24 -23 26 -16 24 -10';
export const dogBodyShape = 'M-34 0C-46 -4 -46 -20 -34 -25C-20 -31 2 -31 16 -26C26 -22 28 -10 22 0Z';
export const dogTail = 'M-40 -18C-52 -22 -56 -34 -50 -42C-48 -36 -46 -28 -38 -24';
export const dogSpot = 'M-22 -29C-16 -22 -4 -22 2 -30C-6 -32 -16 -32 -22 -29Z';
export const dogPaws = 'M14 -6C26 -7 38 -7 46 -5C51 -3 50 2 45 2L16 2';
// his head (centre near (38,-32)), mouth shut
export const dogHead = 'M20 -30C20 -44 34 -50 44 -46C51 -43 53 -37 61 -35C66 -34 66 -27 62 -25C52 -21 40 -17 30 -19C22 -21 20 -24 20 -30Z';
// the same head growling: upper jaw lifted, lower jaw dropped
export const dogHeadGrowl =
  'M20 -30C20 -44 34 -50 44 -46C51 -43 53 -38 61 -36C66 -35 67 -30 63 -29L46 -28M47 -23L60 -23C63 -21 61 -17 57 -17C48 -15 38 -15 30 -18C22 -21 20 -24 20 -30';
export const dogMouthShape = 'M46 -28L63 -29L60 -23L47 -23Z';
export const dogTeeth = 'M48 -28l1.6 2.6l1.6 -2.7l1.6 2.7l1.6 -2.7l1.6 2.7l1.6 -2.8l1.6 2.6M50 -23l1.5 -2l1.5 2l1.5 -2l1.5 2';
export const dogEar = 'M30 -45C22 -47 15 -40 17 -29C18 -24 23 -25 25 -30C26 -35 28 -40 32 -42';
export const dogEarShape = 'M30 -45C22 -47 15 -40 17 -29C18 -24 23 -25 25 -30C26 -35 28 -40 32 -42Z';
export const dogNose = dot(63.5, -33, 2.4, 2);
