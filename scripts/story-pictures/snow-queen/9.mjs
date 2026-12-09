import { PAL } from '../lib.mjs';
import { at, compose, dot, gerda, kai, place } from './characters.mjs';

// The Snow Queen, 9: in the empty ice palace Kai sits still and stiff on the frozen lake, blue with
// cold, among his pieces of ice. Gerda has found him: she throws her arms around him and cries, and
// her warm tears fall on his chest, where they will melt the lump of ice in his heart.
const K = 'translate(170 334) scale(2.3)';
const G = 'translate(232 334) scale(2.3)';

// Gerda's warm tears, falling from her eyes onto Kai's chest, where the ice in his heart melts
const [ex, ey] = at(-4.6, -78, `${G} translate(0 -80) rotate(-12) translate(0 80)`);
const drop = (x, y, r = 2.6) => `M${x} ${y - r * 1.8}C${x + r * 0.4} ${y - r} ${x + r} ${y - r * 0.2} ${x + r} ${y + r * 0.3}C${x + r} ${y + r * 1.1} ${x - r} ${y + r * 1.1} ${x - r} ${y + r * 0.3}C${x - r} ${y - r * 0.2} ${x - r * 0.4} ${y - r} ${x} ${y - r * 1.8}Z`;
const tears = [drop(ex - 6, ey + 16, 3.4), drop(ex - 22, ey + 40, 4), drop(ex - 30, ey + 60, 4.4)].join('');
const [hx, hy] = at(4, -48, K);
const heart = `M${hx} ${hy + 6}C${hx - 10} ${hy - 1} ${hx - 6} ${hy - 9} ${hx} ${hy - 4}C${hx + 6} ${hy - 9} ${hx + 10} ${hy - 1} ${hx} ${hy + 6}Z`;

// the ice palace: tall shards on both sides, a frozen lake for a floor, little pieces of ice
const shard = (x, w, h, lean = 0) => `M${x} 254L${x + w / 2 + lean} ${254 - h}L${x + w} 254Z`;
const shardsL = [shard(-10, 50, 210, -6), shard(26, 40, 150, 4), shard(62, 36, 100, -2), shard(-20, 30, 90)].join('');
const shardsR = [shard(350, 56, 230, 6), shard(318, 42, 160, -4), shard(290, 34, 104, 2), shard(380, 30, 100)].join('');
const shine = 'M14 212L20 112M44 222L46 152M360 214L372 102M334 220L336 142M302 228L306 182';
const floor = 'M0 256C60 252 120 254 200 253C280 252 340 254 400 256';
const cracks = 'M40 284l30 -6l12 8l26 -4M300 286l24 -8l18 6l30 -6';
const pieces = ['M70 272l10 -8l12 4l-4 8Z', 'M96 288l8 -10l10 6l-6 8Z', 'M316 274l12 -6l8 8l-10 6Z', 'M346 290l6 -10l12 2l-2 10Z'].join('');
const icicles = 'M80 0L88 34L96 0M120 0L126 22L132 0M270 0L277 40L284 0M310 0L315 24L320 0M190 0L194 16L198 0';

export default compose({
  title: 'In the ice palace, Gerda hugs Kai and her warm tears fall on him',
  seed: 9109,
  washes: [
    { c: PAL.sky, o: 0.45, d: shardsL + shardsR },
    { c: PAL.slate, o: 0.18, d: shardsL + shardsR },
    { c: PAL.sky, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.45, d: icicles },
    { c: PAL.ochre, o: 0.55, d: heart },
    { c: PAL.rose, o: 0.6, d: heart },
    { c: PAL.sky, o: 0.75, d: pieces },
        { c: PAL.ochre, o: 0.25, d: `M${hx - 22} ${hy}C${hx - 22} ${hy - 20} ${hx + 22} ${hy - 20} ${hx + 22} ${hy}C${hx + 22} ${hy + 20} ${hx - 22} ${hy + 20} ${hx - 22} ${hy}Z` },
  ],
  whites: tears,
  lines: [shardsL, shardsR, floor, icicles],
  fine: [shine, cracks, pieces, tears, heart],
  glints: [dot(ex - 7, ey + 15, 0.9), dot(ex - 23.5, ey + 38.5, 1.1), dot(ex - 31.5, ey + 58.5, 1.2)].map((d) => `<path d="${d}"/>`).join(''),
  parts: [
    place(
      kai({
        mood: 'blank',
        cold: true,
        upper: true,
        arms: [
          [[-13, -60, 7], [-16, -50, 6.5], [-17, -40, 6]],
          [[13, -60, 7], [16, -50, 6.5], [17, -40, 6]],
        ],
      }),
      K,
    ),
    place(
      gerda({
        mood: 'cry',
        tilt: -12,
        upper: true,
        arms: [
          [[-13, -60, 7], [-26, -66, 6.5], [-38, -62, 6]],
          [[13, -60, 7], [16, -50, 6.5], [17, -40, 6]],
        ],
      }),
      G,
    ),
  ],
});
