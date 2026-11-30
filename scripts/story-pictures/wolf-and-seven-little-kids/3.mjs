import { PAL, hatch } from '../lib.mjs';
import { W_ARMS, at, compose, dot, limb, oval, place, wolf } from './characters.mjs';

// The Wolf and the Seven Little Kids, 3: at the bakery. The wolf holds out his big black paw, and
// the round little baker, trembling, shakes white flour all over it from his scoop.
const floor = 'M0 262L400 262';
const shelf = 'M156 56L276 56M166 56L166 66M266 56L266 66';
const loaves = oval(180, 46, 14, 9) + oval(215, 45, 16, 10) + oval(250, 46, 14, 9);
const loafMarks = 'M172 44l4 -5M180 44l4 -5M207 43l4 -6M216 43l4 -6M242 44l4 -5M250 44l4 -5';

// The baker (feet at 0,0), round and frightened
const bLegs = 'M-12 -30L-12 -6M12 -30L12 -6';
const bShoes = 'M-22 0C-22 -6 -8 -8 -6 -2L-6 0ZM22 0C22 -6 8 -8 6 -2L6 0Z';
const bBody = oval(0, -60, 34, 36);
const bApron = 'M-22 -82C-28 -62 -28 -42 -20 -30C-8 -25 8 -25 20 -30C28 -42 28 -62 22 -82C8 -78 -8 -78 -22 -82Z';
const bHead = oval(0, -112, 16, 17);
const bHat = 'M-14 -124C-24 -126 -26 -142 -16 -146C-16 -158 0 -162 4 -152C12 -160 26 -150 18 -140C26 -134 22 -124 14 -124';
const bBand = 'M-15 -124L15 -124L15 -130L-15 -130Z';
const bEyes = oval(-6, -114, 4.4, 5) + oval(6, -114, 4.4, 5);
const bFace = 'M-11 -124Q-7 -128 -3 -124M3 -124Q7 -128 11 -124M-9 -105C-5 -108 -2 -107 0 -105C2 -107 5 -108 9 -105';
const bMouth = oval(0, -100, 3, 3.6);
const bArmL = limb([[-26, -84, 11], [-40, -98, 10], [-54, -110, 9]]);
const bArmR = limb([[26, -84, 11], [38, -98, 10], [44, -116, 9]]);
const bHands = dot(-56, -112, 5) + dot(45, -119, 5);
const scoop = 'M-82 -120C-84 -108 -70 -100 -58 -106L-54 -118C-62 -116 -74 -118 -82 -120Z';
const fright = 'M26 -134l6 -5M30 -124l8 -1M-26 -134l-6 -5';
const drops = 'M-22 -122c-3 4 -3 7 0 7c3 0 3 -3 0 -7ZM24 -112c-3 4 -3 7 0 7c3 0 3 -3 0 -7Z';
const BT = 'translate(322 262) scale(1.25)';
const B = (d) => place({ lines: [d] }, BT).lines[0];

const WT = 'translate(96 262) scale(1.3)';
const reach = [[[-12, -94, 12], [-24, -80, 11], [-32, -64, 10], [-34, -54, 9]], [[10, -96, 12], [30, -92, 11], [50, -90, 10], [66, -90, 9]]];
const [px, py] = at(66, -90, WT);

// flour: a cloud, falling specks and white patches on the paw
const cloud = `M${px - 6} ${py - 10}C${px - 4} ${py - 26} ${px + 18} ${py - 30} ${px + 26} ${py - 18}C${px + 42} ${py - 22} ${px + 52} ${py - 4} ${px + 40} ${py + 6}C${px + 40} ${py + 18} ${px + 10} ${py + 22} ${px + 2} ${py + 12}C${px - 12} ${py + 12} ${px - 16} ${py - 4} ${px - 6} ${py - 10}Z`;
const specks = [
  [px + 50, py - 34], [px + 40, py - 26], [px + 54, py - 22], [px + 32, py - 16], [px + 44, py - 12], [px + 22, py - 22],
  [px + 12, py - 14], [px + 28, py - 6], [px + 6, py + 16], [px + 20, py + 18], [px + 34, py + 12], [px - 8, py + 8],
  [218, 118], [214, 124], [221, 126], [210, 130], [216, 133], [206, 136], [212, 140], [222, 136], [202, 128],
].map(([x, y]) => dot(x, y, 1.6)).join('');
const flourPatches = `M${px + 4} ${py - 8}C${px + 10} ${py - 12} ${px + 20} ${py - 12} ${px + 24} ${py - 6}C${px + 18} ${py - 2} ${px + 10} ${py - 2} ${px + 4} ${py - 8}Z` + dot(px + 12, py + 2, 3) + dot(px + 22, py + 4, 2.4);

export default compose({
  title: 'The baker sprinkles flour on the paw',
  seed: 103,
  washes: [
    { c: PAL.terracotta, o: 0.35, d: 'M0 262L400 262L400 300L0 300Z' },
    { c: PAL.ochre, o: 0.7, d: loaves },
    { c: PAL.ochre, o: 0.5, d: 'M156 56L276 56L276 62L156 62Z' },
    // baker
    { c: PAL.sky, o: 0.55, d: B(bBody + bArmL + 'Z' + bArmR + 'Z') },
    { c: PAL.rose, o: 0.45, d: B(bHead + bHands) },
    { c: PAL.ochre, o: 0.6, d: B(scoop) },
    { c: PAL.slate, o: 0.6, d: B('M-15 -30L-9 -30L-9 -4L-15 -4ZM9 -30L15 -30L15 -4L9 -4Z') },
    { c: PAL.ink, o: 0.8, d: B(bShoes) },
    { c: PAL.red, o: 0.7, d: B(bMouth) },
    { c: PAL.sky, o: 0.7, d: B(drops) },
    { c: PAL.grey, o: 0.4, d: cloud },
  ],
  whites: B(bApron + bHat + bEyes) + flourPatches,
  lines: [floor, shelf, loaves, B(bBody), B(bHead), B(bHat), B(bArmL), B(bArmR), B(bLegs), B(scoop)],
  fine: [
    loafMarks,
    hatch(20, 282, 380, 282, 12, 8, 175, 9),
    B(bApron),
    B(bBand),
    B(bEyes),
    B(bFace),
    B(bMouth),
    B(bHands),
    B(fright),
    B(drops),
    B(bShoes),
    B('M-24 -46C-18 -40 -12 -40 -8 -46'),
  ],
  once: `<path d="${specks}" stroke-width="1.2"/>`,
  fills: `<path d="${B(dot(-7, -113, 1.6) + dot(5, -113, 1.6))}"/>`,
  parts: [place(wolf({ arms: reach, eyes: 'open', mouth: 'grin' }), WT)],
});
