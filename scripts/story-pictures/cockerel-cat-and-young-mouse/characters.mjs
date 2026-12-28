import { PAL } from '../lib.mjs';
import { cockerel as baseCockerel } from '../cockerel-and-jewel/characters.mjs';
import { cat as baseCat, mouse as baseMouse } from '../belling-the-cat/characters.mjs';
import { dot, merge, oval, place } from '../stone-soup/characters.mjs';

// The Cockerel, the Cat and the Young Mouse: the cockerel is the one from The Cockerel and the Jewel
// (feet at 0,0, facing right), the little grey mouse and the striped cat come from Belling the Cat.
// This file only adds the poses this story needs (the cockerel flapping his wings, the cat awake with
// kind or half-closed green eyes, the mouse peeping or running) and the stone wall with the mouse
// hole. The build only draws files named <n>.mjs, so this is not a picture.

export { compose, dot, merge, place } from '../stone-soup/characters.mjs';
export { farmyard, GROUND_Y, straw } from '../cockerel-and-jewel/characters.mjs';

/** The Cockerel. wings: 'down' (strutting, as in The Cockerel and the Jewel) or 'up' (flapping hard). */
export function cockerel({ wings = 'down' } = {}) {
  const c = baseCockerel({ mood: 'crow' });
  if (wings === 'down') return c;
  // take away the folded wing (its marks are fine[0], its outline the last fine path, its ochre wash)
  const folded = c.fine[c.fine.length - 1];
  c.fine = c.fine.slice(1, -1);
  c.washes = c.washes.filter((w) => w.d !== folded);
  const near = 'M-6 -27C-22 -34 -36 -50 -42 -74C-36 -70 -32 -70 -30 -66C-26 -70 -22 -68 -20 -62C-16 -64 -12 -60 -12 -56C-6 -54 -2 -46 0 -38C2 -32 -2 -27 -6 -27Z';
  const far = 'M-4 -32C-12 -46 -14 -70 -8 -92C-4 -86 -2 -86 0 -82C2 -84 6 -82 6 -78C8 -78 10 -74 8 -70C6 -58 4 -44 2 -32Z';
  // little flap marks round the wing tips
  const flaps = 'M-50 -70q-4 -6 -2 -12M-48 -58q-6 -2 -8 -8M-14 -98q4 -4 10 -4M2 -96q4 0 8 4';
  const quills = 'M-34 -64L-18 -42M-24 -60L-10 -40M-14 -54L-4 -38';
  return merge(
    { lines: [far], washes: [{ c: PAL.ochre, o: 0.6, d: far }, { c: PAL.terracotta, o: 0.4, d: far }] },
    c,
    { lines: [near], fine: [quills, flaps], washes: [{ c: PAL.ochre, o: 0.75, d: near }, { c: PAL.terracotta, o: 0.3, d: near }] },
  );
}

/** The Cat (lying in the sun, facing left, tail curled round). eyes: 'open' (big kind green eyes) or 'half' (half-closed, watching). */
export function cat({ eyes = 'open' } = {}) {
  const c = baseCat();
  const closed = 'M-90 -26q6 5 12 0M-64 -26q6 5 12 0';
  const mouth = 'M-71 -14q-3 4 -7 1M-71 -14q3 4 7 1';
  c.fine = c.fine.map((d) => (d.startsWith(closed) ? mouth : d));
  const eyesAt = [-84, -58];
  if (eyes === 'open') {
    const shapes = eyesAt.map((x) => `M${x - 7} -27C${x - 4} -33 ${x + 4} -33 ${x + 7} -27C${x + 4} -22 ${x - 4} -22 ${x - 7} -27Z`).join('');
    c.washes.push({ c: PAL.green, o: 0.95, d: shapes });
    c.fine.push(shapes);
    c.fills.push(...eyesAt.map((x) => oval(x + 0.5, -27, 1.4, 3.6)));
    c.glints = [...(c.glints ?? []), ...eyesAt.map((x) => dot(x - 1.5, -28.6, 0.9))];
  } else {
    // a heavy lid across the top: only a sliver of green shows below it
    const lids = eyesAt.map((x) => `M${x - 7.5} -27.5Q${x} -29.5 ${x + 7.5} -27.5`).join('');
    const shapes = eyesAt.map((x) => `M${x - 7} -27.5Q${x} -29 ${x + 7} -27.5C${x + 4} -23 ${x - 4} -23 ${x - 7} -27.5Z`).join('');
    c.washes.push({ c: PAL.green, o: 0.95, d: shapes });
    c.fine.push(shapes);
    c.lines.push(lids);
    c.fills.push(...eyesAt.map((x) => `M${x - 1.2} -28L${x + 1.6} -28L${x + 1} -24.6L${x - 0.6} -24.6Z`));
  }
  return c;
}

/** The little grey mouse. pose: 'peep' (standing, eyes wide) or 'run' (leaning forward, tail streaming). */
export function mouse({ pose = 'peep' } = {}) {
  if (pose === 'peep') return baseMouse({ coat: 'grey', mood: 'wow', tail: false });

  const m = place(baseMouse({ coat: 'grey', mood: 'wow', arms: 'hold' }), 'rotate(32 0 -6)');
  // speed lines behind her and two little puffs of dust under her feet
  return merge(m, { fine: ['M-34 -40l-18 1M-40 -28l-22 0M-34 -16l-16 0', 'M-26 4c-6 -6 -14 -4 -14 2M-40 6c-4 -5 -10 -3 -10 2'] });
}

/** Inside the peeping mouse's outline (two ovals that do not touch), to leave out of the dark hole. */
export const MOUSE_INSIDE = oval(-2, -25, 17, 20) + oval(11, -63, 15, 8.5);

// The stone wall on the left with the mouse hole at its foot (picture coordinates, ground at 248).
export const HOLE = 'M22 249C22 216 38 198 56 198C74 198 90 216 90 249Z';
/**
 * The wall. inside: path data left out of the dark hole (so the mouse in it keeps her colours);
 * rim: 'full', or 'left' (the arch's ink stops where the peeping mouse hides its right side).
 */
export function wall({ inside = '', rim = 'full' } = {}) {
  const outline = 'M-4 124C20 118 48 122 70 118C86 116 100 120 110 126C108 164 112 212 110 249';
  const stones =
    'M0 156C30 152 60 158 86 154C96 152 104 156 110 158M0 190C24 186 40 192 58 188M80 186C92 184 102 188 110 190M44 122C42 134 44 146 42 156M88 120C86 132 88 144 86 154M22 156C24 166 22 178 24 188M66 156C64 168 66 178 64 188M8 190C10 204 8 216 10 230';
  const body = `${outline}L110 249L-4 249Z`;
  return {
    lines: [outline, rim === 'full' ? HOLE.replace(/Z$/, '') : 'M22 249C22 216 38 198 56 198C62 198 66 199 70 201'],
    fine: [stones],
    washes: [
      { c: PAL.grey, o: 0.7, d: body },
      { c: PAL.ochre, o: 0.2, d: body },
      { c: PAL.slate, o: 0.9, d: HOLE + inside, rule: 'evenodd' },
      { c: PAL.ink, o: 0.2, d: HOLE + inside, rule: 'evenodd' },
    ],
  };
}
