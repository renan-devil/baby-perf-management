import { PAL, hatch, transformPath, zed } from '../lib.mjs';
import { TOM_ARMS, TOM_LEGS, at, compose, cow, hay, place, tom } from './characters.mjs';

// Tom Thumb, 7: at dawn, in the barn, the brown-and-white cow munches the armful of hay the cook has
// given her, and little Tom, still fast asleep, is lying in the very mouthful she is about to eat.
const COW = 'translate(156 276) scale(1.45)';
const [mx, my] = at(92, -80, COW);

// the mouthful of hay sticking out of her mouth, with Tom asleep in it
const clump = `M${mx - 6} ${my - 10}C${mx + 10} ${my - 26} ${mx + 56} ${my - 26} ${mx + 74} ${my - 8}C${mx + 84} ${my + 6} ${mx + 66} ${my + 26} ${mx + 38} ${my + 26}C${mx + 16} ${my + 26} ${mx} ${my + 16} ${mx - 6} ${my + 6}Z`;
// straws poking out round the edge of the mouthful (none across Tom)
const straws = [
  [4, -16, 20, -30], [20, -22, 30, -36], [58, -20, 74, -30], [72, -8, 90, -12], [78, 6, 94, 12],
  [66, 20, 80, 34], [44, 26, 50, 40], [22, 24, 16, 38], [6, 16, -2, 28],
].map(([a, b, c, d]) => `M${mx + a} ${my + b}L${mx + c} ${my + d}`).join('');
const TOM = `translate(${mx + 40} ${my + 14}) rotate(-8) scale(0.8)`;

// the barn: plank wall, a beam, the floor
const planks = [40, 90, 140, 190, 240, 290, 340].map((x) => `M${x} 0L${x} 40`).join('') + 'M80 60L80 120M110 60L110 110M370 140L370 200';
// the cow's body and head, cut out of the barn wall's wash so she stays white
const cowShape = transformPath(
  'M-58 -78C-62 -96 -48 -104 -20 -102C10 -100 34 -104 50 -96C62 -90 64 -70 58 -58C50 -46 30 -46 0 -46C-26 -46 -48 -46 -56 -56C-60 -62 -60 -70 -58 -78ZM54 -104C56 -114 68 -118 78 -114C86 -110 90 -100 96 -90C98 -80 92 -72 84 -72C74 -70 64 -76 58 -84C54 -90 53 -98 54 -104Z',
  COW,
);
const beam = 'M0 40L400 40L400 54L0 54Z';

export default compose({
  title: 'Tom Thumb: in the cow’s mouthful of hay',
  seed: 77,
  washes: [
    { c: PAL.ochre, o: 0.35, d: `M0 0L400 0L400 230L0 230Z${cowShape}`, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.3, d: `M0 0L400 0L400 230L0 230Z${cowShape}`, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.6, d: beam },
    { c: PAL.ochre, o: 0.45, d: 'M0 230L400 230L400 300L0 300Z' },
    // dawn light through a little window
    { c: PAL.paper, o: 0.9, d: 'M20 70L60 70L60 104L20 104Z' },
  ],
  whites: 'M20 70L60 70L60 104L20 104Z',
  lines: [beam, 'M0 230L400 230', 'M20 70L60 70L60 104L20 104ZM40 70L40 104M20 87L60 87'],
  fine: [planks, hatch(10, 262, 390, 266, 14, 8, 170, 9)],
  after: [{ c: PAL.ochre, o: 0.6, d: clump }],
  parts: [
    place(hay(130, 44), 'translate(330 296)'),
    place(cow(), COW),
    { lines: [clump], fine: [straws] },
    place(tom({ mood: 'sleep', arms: TOM_ARMS.fold, legs: TOM_LEGS.sit }), TOM),
    { once: [zed(mx + 58, my - 58, 7), zed(mx + 72, my - 74, 10)] },
  ],
});
