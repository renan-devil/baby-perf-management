import { PAL, hatch, paths, tufts } from '../lib.mjs';

// The Mountain That Rumbled, 1 (cover): the great mountain shakes and rumbles, a little woolly cloud
// sitting on its top like a hat, stones bouncing down its side and a small tree trembling at its foot.
const f1 = (n) => Math.round(n * 10) / 10;

// The mountain (shared with picture 2): a big rounded heap, its peak at about (204, 82).
export const ground = 'M0 254C60 252 120 256 200 254C280 252 340 256 400 253';
export const mountain = 'M34 254C64 236 92 196 120 158C142 128 164 100 184 86C196 78 212 78 224 86C246 102 268 132 290 166C314 202 340 236 370 254';
export const mountainWash = `${mountain}Z`;
// Rocky creases and ledges on its flanks.
export const creases =
  'M150 140C160 150 162 166 156 180M120 196C132 202 138 214 134 228M244 122C236 136 238 150 248 160M270 190C260 200 258 214 264 228M196 150C204 164 200 182 206 198M90 230C100 232 108 238 110 246M300 236C310 232 320 234 326 242';
// The cloud on its top, pulled down like a woolly hat, with a bobble on top.
export const hat = 'M158 98C146 92 148 76 162 74C164 60 182 54 194 60C204 50 224 52 228 64C242 62 252 76 244 88C248 96 240 104 228 102C208 108 180 108 158 98Z';
export const hatBrim = 'M160 96C180 102 208 102 236 96';
export const bobble = 'M200 54C192 52 190 42 196 38C200 32 210 34 212 40C218 42 216 52 208 54C206 56 202 56 200 54Z';
export const wool = 'M172 84c3-4 7-4 9 0M190 74c3-4 7-4 9 0M210 82c3-4 7-4 9 0M226 74c3-4 7-4 9 0M182 92c3-3 6-3 8 0M214 94c3-3 6-3 8 0';

/** A short arc of the ellipse (cx, cy, rx, ry) from angle a0 to a1 (degrees). */
export const arc = (cx, cy, rx, ry, a0, a1) => {
  const r = Math.PI / 180;
  const k = 1 / Math.cos(((a1 - a0) / 2) * r);
  const p = (a, s = 1) => `${f1(cx + Math.cos(a * r) * rx * s)} ${f1(cy + Math.sin(a * r) * ry * s)}`;
  return `M${p(a0)}Q${p((a0 + a1) / 2, k)} ${p(a1)}`;
};
// Wobble marks: pairs of short strokes beside each flank and over the hat, parallel to the outline.
const wobble = (x, y, dx, dy, nx, ny) =>
  [12, 21].map((o, i) => {
    const k = i ? 0.75 : 1;
    return `M${f1(x + nx * o - dx * k)} ${f1(y + ny * o - dy * k)}L${f1(x + nx * o + dx * k)} ${f1(y + ny * o + dy * k)}`;
  }).join('');
export const shakes =
  wobble(126, 150, -7, 8, -0.75, -0.66) + wobble(86, 206, -7, 9, -0.8, -0.6) +
  wobble(286, 160, 7, 9, 0.8, -0.6) + wobble(326, 216, 7, 8, 0.75, -0.66) +
  wobble(160, 66, -4, 8, -0.9, -0.4) + wobble(248, 66, 4, 8, 0.9, -0.4);
// Rumble: jagged little zigzags along the ground at its foot.
export const rumble = 'M18 270l6-5l6 5l6-5l6 5M362 270l6-5l6 5l6-5l6 5M170 272l6-5l6 5l6-5l6 5l6-5l6 5';

// Stones bouncing down the right-hand side.
const stone = (x, y, s) =>
  `M${f1(x - 7 * s)} ${f1(y + 2 * s)}C${f1(x - 8 * s)} ${f1(y - 5 * s)} ${f1(x - 2 * s)} ${f1(y - 8 * s)} ${f1(x + 4 * s)} ${f1(y - 6 * s)}C${f1(x + 9 * s)} ${f1(y - 4 * s)} ${f1(x + 9 * s)} ${f1(y + 4 * s)} ${f1(x + 4 * s)} ${f1(y + 7 * s)}C${f1(x - 2 * s)} ${f1(y + 9 * s)} ${f1(x - 6 * s)} ${f1(y + 7 * s)} ${f1(x - 7 * s)} ${f1(y + 2 * s)}Z`;
const stones = stone(298, 158, 1.2) + stone(332, 204, 1.4) + stone(372, 242, 1.1);
const bounces = 'M258 118C276 108 290 128 294 144M308 154C324 146 332 172 330 188M342 200C360 196 370 220 370 230';
const thuds = 'M298 176l-5 4M302 180l-1 6M346 222l-5 4M350 226l-1 6';

// A small round tree at the left foot, trembling.
const trunk = 'M58 254C60 240 60 228 62 216M68 254C66 240 66 228 66 216';
const crown = 'M40 206C30 196 36 178 52 180C54 166 74 162 82 174C96 172 100 190 92 198C94 210 80 216 70 212C60 220 44 216 40 206Z';
const treeShakes = arc(64, 196, 40, 34, 160, 190) + arc(64, 196, 48, 41, 165, 185);

export default {
  title: 'The Mountain That Rumbled',
  seed: 73,
  washes: [
    { c: PAL.slate, o: 0.55, d: mountainWash },
    { c: PAL.grey, o: 0.5, d: 'M120 158C142 128 164 100 184 86L204 96C190 140 170 200 160 254L34 254C64 236 92 196 120 158Z' },
    { c: PAL.green, o: 0.5, d: 'M0 250C40 248 70 240 84 232C120 240 160 236 200 240C250 236 300 242 330 234C350 244 380 250 400 249L400 282C300 290 100 286 0 282Z' },
    { c: PAL.green, o: 0.7, d: crown },
    { c: PAL.ochre, o: 0.6, d: 'M58 254C60 240 60 228 62 216L66 216C66 228 66 240 68 254Z' },
    { c: PAL.grey, o: 0.75, d: stones },
    { c: PAL.sky, o: 0.35, d: 'M158 98C180 108 208 108 228 102C240 104 248 96 244 88L240 92C220 98 190 100 160 92Z' },
    { c: PAL.rose, o: 0.7, d: bobble },
  ],
  whites: hat,
  lines: paths([ground, mountain, hat, bobble, trunk, crown, stones]),
  fine: paths([
    creases,
    hatBrim,
    wool,
    shakes,
    treeShakes,
    thuds,
    hatch(126, 170, 166, 112, 6, 9, 110, 5),
    hatch(250, 130, 290, 190, 6, 9, 70, 6),
    hatch(10, 266, 140, 266, 9, 6, 160, 7),
    hatch(240, 268, 340, 266, 7, 6, 160, 8),
    tufts([[110, 254], [146, 256], [256, 254], [306, 254], [24, 254]], 9, 4),
  ]),
  once: `<path d="${bounces}" stroke-dasharray="2 7"/><path d="${rumble}"/>`,
};
