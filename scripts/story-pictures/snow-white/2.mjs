import { PAL, hatch, rays } from '../lib.mjs';
import { QU_ARMS, compose, dot, oval, place, queen, snowHead } from './characters.mjs';

// Snow White, 2: in her castle, the proud Queen stands before her magic mirror, and the mirror shows
// Snow White's face.
const floor = 'M0 262C100 258 200 264 300 260C340 258 370 261 400 260';
const MX = 284;
const MY = 128;
const frame = oval(MX, MY, 62, 82);
const glass = oval(MX, MY, 48, 67);
const knobs = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
  const a = (i / 8) * Math.PI * 2;
  return dot(MX + Math.cos(a) * 55, MY + Math.sin(a) * 75, 3.2);
}).join('');
const cord = `M${MX} ${MY - 82}L${MX - 22} 20L${MX + 22} 20Z`;
const curtain = 'M0 0L60 0C56 40 66 90 54 140C46 180 60 220 50 262L0 262Z';

export default compose({
  title: 'The Queen before her magic mirror, which shows Snow White',
  seed: 7302,
  washes: [
    { c: PAL.grey, o: 0.25, d: `${floor}L400 300L0 300Z` },
    { c: PAL.slate, o: 0.15, d: `${floor}L400 300L0 300Z` },
    { c: PAL.red, o: 0.55, d: curtain },
    { c: PAL.ochre, o: 0.9, d: frame + glass, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.25, d: frame + glass, rule: 'evenodd' },
    { c: PAL.sky, o: 0.55, d: glass },
  ],
  after: [{ c: PAL.ochre, o: 0.9, d: knobs }],
  lines: [floor, frame, glass, curtain],
  fine: [
    oval(MX, MY, 55, 75),
    `M${MX} ${MY - 82}L${MX - 22} 20L${MX + 22} 20Z`,
    dot(MX, 18, 3),
    'M20 0C18 60 24 120 16 200M36 0C34 70 40 150 32 262',
    rays(MX, MY, 92, 104, 14, 5),
    'M256 76l14 -10M250 90l8 -6M310 176l10 -8',
    hatch(10, 280, 390, 290, 12, 7, 160, 3),
    'M220 40l0 8M216 44l8 0M352 214l0 8M348 218l8 0M350 60l0 6M347 63l6 0',
  ],
  parts: [
    place(snowHead({ mood: 'happy' }), `translate(${MX} ${MY + 4}) scale(2.1)`),
    place(queen({ mood: 'cross', tilt: 6, arms: QU_ARMS.hips }), 'translate(130 284) scale(1.4)'),
  ],
});
