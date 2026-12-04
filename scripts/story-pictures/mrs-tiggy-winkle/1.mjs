import { PAL, hatch, tufts } from '../lib.mjs';
import { compose, lucie, place } from './characters.mjs';

// The Tale of Mrs. Tiggy-winkle, 1 (cover): little Lucie, in her blue dress and white pinafore,
// climbs the steep path up the green hill behind the farm, looking everywhere for her lost
// handkerchiefs. Far below, the little farm at the foot of the hill.

// The hillside rising steeply to the right, with the path running up along it
const hill = 'M70 300C120 262 170 228 220 196C270 164 330 126 400 104';
const hillFill = `${hill}L400 300Z`;
const pathEdge = 'M118 300C170 266 226 238 262 214C300 190 350 158 400 136';
const pathFill = `${hill}L400 136C350 158 300 190 262 214C226 238 170 266 118 300Z`;

// Far below: the valley floor and the little farm, two tiny houses and a round tree
const valley = 'M0 262C30 258 60 262 96 266';
const houses = 'M14 262L14 246L26 238L38 246L38 262M44 262L44 250L54 243L64 250L64 262';
const roofs = 'M12 247L26 237L40 247ZM42 251L54 242L66 251Z';
const tree = 'M78 262L78 248M70 248C66 238 74 230 80 234C86 230 92 238 88 246C86 250 72 252 70 248Z';

// Clouds, a bird, and puffs of breath as she climbs
const clouds = 'M40 70C36 60 48 54 56 60C60 50 76 50 80 60C90 58 94 70 86 74C70 76 50 76 40 70ZM150 46C148 40 156 36 162 40C166 34 176 36 178 42C184 42 186 50 180 52C170 54 156 54 150 46Z';
const bird = 'M110 100q5 -5 10 0q5 -5 10 0';
const puffs = 'M274 86c3 -5 9 -4 9 1c4 -1 6 4 2 6c-3 2 -8 1 -9 -1M288 72c2 -4 7 -3 7 1c3 0 3 5 0 5';

export default compose({
  title: 'Lucie climbs the steep path up the hill',
  seed: 141,
  washes: [
    { c: PAL.green, o: 0.5, d: hillFill },
    { c: PAL.ochre, o: 0.45, d: pathFill },
    { c: PAL.green, o: 0.3, d: 'M0 262C30 258 60 262 96 266L70 300L0 300Z' },
    { c: PAL.sky, o: 0.35, d: clouds },
    { c: PAL.terracotta, o: 0.7, d: roofs },
    { c: PAL.ochre, o: 0.25, d: 'M14 262L14 246L26 238L38 246L38 262ZM44 262L44 250L54 243L64 250L64 262Z' },
    { c: PAL.green, o: 0.7, d: 'M70 248C66 238 74 230 80 234C86 230 92 238 88 246C86 250 72 252 70 248Z' },
  ],
  lines: [hill, valley, houses],
  fine: [
    pathEdge,
    roofs,
    tree,
    clouds,
    bird,
    puffs,
    'M24 254l0 -5l5 0l0 5ZM52 256l0 -5l5 0l0 5Z',
    hatch(300, 240, 390, 190, 10, 7, 160, 4),
    hatch(220, 280, 330, 230, 9, 7, 160, 9),
    tufts([[330, 152], [372, 130], [240, 196], [112, 270], [176, 236]], 9, 6),
  ],
  parts: [place(lucie({ pose: 'climb' }), 'translate(222 199) scale(1.45)')],
});
