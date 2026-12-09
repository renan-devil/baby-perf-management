import { PAL, hatch, tufts } from '../lib.mjs';
import { J_ARMS, J_LEGS, burst, compose, jack, limb, merge, oval, place } from './characters.mjs';

// Lazy Jack, 3: Jack carries the baker's big ginger tomcat home in his hands, held up high, and the
// cross cat does not like it one bit: its fur stands on end, it hisses and it scratches Jack's
// hands. Ouch! The same Jack as on the cover, both arms up. The cat is drawn in Jack's own
// coordinates (his hands at ±29, -140 once lifted by 12) and placed with him.
const J = 'translate(190 286) scale(1.24)';

function tomcat() {
  // body between Jack's hands, fur bristling along the back
  const body =
    'M-34 -146C-38 -158 -30 -170 -18 -170L-14 -176L-10 -170L-4 -177L0 -170L6 -176L10 -169L16 -174L20 -167C30 -166 36 -158 34 -146C30 -136 18 -134 0 -134C-18 -134 -30 -136 -34 -146Z';
  const head = 'M30 -168C28 -180 38 -188 48 -187C58 -186 64 -178 62 -168C60 -158 52 -154 46 -154C38 -154 31 -159 30 -168Z';
  const ears = 'M33 -178L30 -194L42 -186M54 -186L64 -194L62 -178';
  const tail = limb([[-32, -150, 9], [-44, -164, 10], [-48, -182, 10], [-44, -198, 9]]);
  const tailFluff = 'M-38 -160l-6 -2M-46 -172l-6 0M-48 -186l-6 2M-40 -158l4 -6M-42 -176l6 -2M-40 -192l6 0';
  const legs = [
    limb([[24, -140, 8], [32, -134, 7], [34, -124, 6.5]]),
    limb([[-22, -140, 8.5], [-30, -132, 7.5], [-34, -122, 7]]),
  ];
  const claws = 'M31 -121l-1 4M34 -120l0 4M37 -121l1 4M-37 -119l-1 4M-34 -118l0 4M-31 -119l1 4';
  const stripes = 'M-24 -168l2 10M-12 -172l1 12M2 -172l0 12M14 -170l-1 11M-30 -156l6 2M26 -160l-4 4M40 -184l2 5M47 -187l0 5M54 -186l-2 5';
  // hissing face: slanted cross eyes, an open mouth with two fangs, whiskers
  const mouth = 'M40 -166C40 -154 54 -154 54 -166C50 -163 44 -163 40 -166Z';
  const fangs = 'M42 -164l1.5 4l1.5 -4M49 -164l1.5 4l1.5 -4';
  const brows = 'M37 -178l7 3M58 -178l-7 3';
  const whiskers = 'M38 -166l-14 -2M38 -164l-13 3M56 -166l13 -3M56 -164l12 3';
  const coat = `${body}${head}${tail}Z${legs.map((d) => `${d}Z`).join('')}`;
  return {
    lines: [tail, ...legs, body, head, ears],
    fine: [tailFluff, claws, stripes, mouth, fangs, brows, whiskers, 'M45 -168l2 2l2 -2'],
    washes: [
      { c: PAL.ochre, o: 0.95, d: coat },
      { c: PAL.terracotta, o: 0.45, d: coat },
      { c: PAL.rose, o: 0.7, d: 'M33 -180L31 -191L39 -185ZM56 -185L62 -191L60 -180Z' },
      { c: PAL.red, o: 0.8, d: mouth },
    ],
    whites: [oval(42, -172, 3.4, 2.6), oval(53, -172, 3.4, 2.6)],
    fills: [oval(42, -172, 1, 2.2), oval(53, -172, 1, 2.2), oval(47, -166, 1.8, 1.2)],
  };
}

// red scratches on Jack's hands and little bursts of "ouch"
const scratches = {
  fine: ['M-32 -132l8 6M-30 -136l8 6M22 -132l8 6M24 -136l8 6'],
  washes: [{ c: PAL.red, o: 0.9, d: 'M-32 -132l8 6l-1 1l-8 -6ZM-30 -136l8 6l-1 1l-8 -6ZM22 -132l8 6l-1 1l-8 -6ZM24 -136l8 6l-1 1l-8 -6Z' }],
};

const cat = merge(tomcat(), scratches, {
  fine: [burst(-27, -128, 12, 20, 7, 3, 100), burst(27, -128, 12, 20, 7, 6, -60)],
});

export default compose({
  title: 'Lazy Jack: the tomcat',
  seed: 67,
  washes: [
    { c: PAL.green, o: 0.3, d: 'M0 272C80 268 160 274 240 271C300 269 350 272 400 270L400 300L0 300Z' },
  ],
  lines: ['M0 276C80 272 160 278 240 275C300 273 350 276 400 274'],
  fine: [
    hatch(20, 290, 380, 292, 10, 7, 165, 4),
    tufts([[30, 274], [110, 276], [300, 274], [372, 274]], 9, 5),
  ],
  parts: [
    place(jack({ mood: 'ouch', tilt: -12, arms: J_ARMS.high, legs: J_LEGS.wobble }), J),
    place(cat, `${J} translate(0 -12)`),
  ],
});
