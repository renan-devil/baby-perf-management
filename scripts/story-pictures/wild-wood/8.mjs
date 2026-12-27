import { PAL, hatch } from '../lib.mjs';
import { bootScraper, compose, dot, flakeField, glow, lantern, merge, moleScarf, moleSit, moleWorry, oval, place, rat } from './characters.mjs';

// The Wild Wood, 8: the Mole sits in the snow rubbing his poor leg (ow!), and the Rat, who has dug
// in the snow with his paws (scrape, scrape), jumps up and dances with joy (hooray-oo-ray!): he has
// found what the Mole tripped on, an old iron boot-scraper. And where there's a boot-scraper,
// there's a door! Snow flies up around him; his lantern stands in the snow beside them.
const MT = 'translate(92 266) scale(1.85)';
const RT = 'translate(300 254) scale(1.65)';
const ST = 'translate(196 264) scale(2.1)';

// the Mole holds his sore foot with both paws
const moleArms = [
  [
    [-14, -40, 6],
    [-20, -30, 5.5],
    [-12, -20, 5],
  ],
  [
    [14, -40, 6],
    [18, -30, 5.5],
    [-4, -19, 5],
  ],
];
// the Rat: both paws up in the air, hooray!
const ratArms = [
  [
    [-14, -55, 6.5],
    [-27, -64, 6],
    [-31, -82, 5.5],
  ],
  [
    [14, -55, 6.5],
    [27, -64, 6],
    [31, -82, 5.5],
  ],
];
const hooray = 'M-40 -96l-6 -8M-28 -102l-2 -10M28 -102l2 -10M40 -96l6 -8M-46 -70l-9 -2M46 -70l9 -2';

// the hole the Rat has dug, the boot-scraper in it, and clumps of snow flying up
const pit = oval(196, 266, 58, 12);
const clumps = [
  [146, 200, 5],
  [166, 172, 4],
  [226, 170, 4.4],
  [240, 200, 3.6],
];
const ground = 'M0 222C100 216 300 226 400 218';
// the big snowy bank behind them (Badger's door is hidden in it)
const bank = 'M170 222C186 160 236 120 300 110C346 104 384 110 410 118L410 222Z';
const bankTop = 'M170 222C186 160 236 120 300 110C346 104 384 110 410 118';

export default compose({
  title: 'The boot-scraper',
  seed: 9408,
  washes: [
    { c: PAL.slate, o: 0.65, d: `M-10 -10L410 -10L410 222L-10 222Z${bank}`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.25, d: `M-10 -10L410 -10L410 222L-10 222Z${bank}`, rule: 'evenodd' },
    { c: PAL.sky, o: 0.3, d: bank },
    { c: PAL.sky, o: 0.3, d: `${ground}L410 310L-10 310Z` },
    { c: PAL.slate, o: 0.55, d: pit },
    ...glow(372, 236, 90, 0.32),
    { c: PAL.sky, o: 0.5, d: clumps.map(([x, y, r]) => dot(x, y, r)).join('') },
  ],
  lines: ['M0 222C60 218 130 222 172 221', bankTop],
  fine: [
    pit,
    clumps.map(([x, y, r]) => dot(x, y, r)).join(''),
    'M150 210l-4 6M168 182l-2 6M224 180l2 6M238 208l3 5',
    // ow! little marks by the Mole's sore foot
    'M48 230l-9 -4M50 244l-10 0M52 216l-7 -6',
    hatch(20, 294, 380, 296, 6, 5, 168, 88),
  ],
  parts: [
    place(bootScraper(), ST),
    place(merge(moleSit({ mood: 'happy', look: -1, arms: moleArms }), moleScarf(), moleWorry(), { fine: ['M-13 -12l3 -2'], washes: [{ c: PAL.red, o: 0.8, d: oval(-10, -11, 2.4, 1.4) }] }), MT),
    place(merge(rat({ mood: 'smile', arms: ratArms }), { fine: [hooray] }), RT),
    place(lantern(), 'translate(372 206) scale(1.25)'),
    flakeField(0, 6, 400, 100, 18, 81),
  ],
});
