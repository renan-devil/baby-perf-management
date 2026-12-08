import { PAL, hatch, transformPath, tufts } from '../lib.mjs';
import { G_ARMS, at, click, compose, girl, place } from './characters.mjs';

// The Seven Ravens, 4: the Glass Mountain, tall, smooth and shining. The key is lost, so the little
// sister wiggles her little finger into the keyhole of its small arched door, and click! the door
// opens a crack, with a glimmer of warm light inside.
const GT = 'translate(172 266) scale(1.4)';
const [fx, fy] = at(36, -46, GT); // her fingertip, in the keyhole

const mountain = 'M40 262C70 222 100 190 124 156C136 140 146 134 156 124C176 94 198 52 224 24C234 14 248 14 256 24C274 48 288 78 302 104C312 96 324 98 332 110C354 150 374 212 392 262';
const mountainFill = `${mountain}Z`;
const facets = 'M240 16C232 60 226 110 206 158M256 24C264 70 284 116 316 160M302 104C306 130 320 160 340 190M156 124C152 150 140 180 116 210';
// glassy shine: long pale streaks down the slopes
const shine = 'M226 40C220 70 212 98 198 126C206 98 216 70 226 40ZM234 36C230 56 226 72 220 86C226 70 230 54 234 36ZM270 56C278 80 288 100 302 122C288 102 276 80 270 56ZM168 118C160 140 148 160 132 180C146 158 158 138 168 118ZM330 126C340 150 350 176 358 200C346 178 336 152 330 126Z';
const sparkle = (x, y, s) => `M${x - s} ${y}L${x + s} ${y}M${x} ${y - s * 1.4}L${x} ${y + s * 1.4}`;
const sparkles = [sparkle(210, 96, 6), sparkle(300, 150, 7), sparkle(160, 160, 5), sparkle(270, 34, 5), sparkle(350, 222, 5), sparkle(120, 222, 4)].join('');

// the little arched door at the foot, and its keyhole by the left edge
const door = 'M216 262L216 192C216 164 264 164 264 192L264 262';
const doorFill = `${door}Z`;
// the door is open a crack on its right side: a dark sliver with warm light inside
const crack = 'M256 262L256 181C259 183 262 187 264 192L264 262Z';
const planks = 'M244 168L244 262';
// the keyhole, under her fingertip
const keyhole = (x, y) => `M${x - 3} ${y - 2}C${x - 3} ${y - 7} ${x + 3} ${y - 7} ${x + 3} ${y - 2}C${x + 3} ${y} ${x + 1.5} ${y + 1} ${x + 1.5} ${y + 2}L${x + 3} ${y + 8}L${x - 3} ${y + 8}L${x - 1.5} ${y + 2}C${x - 1.5} ${y + 1} ${x - 3} ${y} ${x - 3} ${y - 2}Z`;
const ground = 'M10 264C110 258 280 258 392 264';

export default compose({
  title: 'The Glass Mountain',
  seed: 7704,
  washes: [
    { c: PAL.sky, o: 0.5, d: mountainFill },
    { c: PAL.grey, o: 0.3, d: mountainFill },
    { c: PAL.sky, o: 0.4, d: 'M256 24C264 70 284 116 316 160C340 196 366 230 392 262L300 262C290 200 272 120 256 24Z' },
    { c: PAL.slate, o: 0.2, d: 'M256 24C264 70 284 116 316 160C340 196 366 230 392 262L300 262C290 200 272 120 256 24Z' },
    { c: PAL.terracotta, o: 0.7, d: doorFill },
    { c: PAL.ochre, o: 0.95, d: crack },
    { c: PAL.grey, o: 0.45, d: 'M8 264C110 258 280 258 394 264C396 280 390 292 376 296C260 302 130 302 24 296C12 290 6 278 8 264Z' },
  ],
  whites: shine,
  lines: [mountain, door, ground],
  fine: [facets, planks, crack, hatch(20, 282, 380, 286, 10, 6, 168, 9), tufts([[40, 272], [380, 274]], 8, 2)],
  once: `<path d="${sparkles}"/><path d="${transformPath(click(11, 21), `translate(${fx + 7} ${fy}) rotate(-30)`)}"/><path d="M272 196l10 -6M274 216l12 0M272 236l10 6"/>`,
  fills: `<path d="${keyhole(fx + 7, fy + 2)}"/>`,
  parts: [place(girl({ legs: 'stand', mood: 'happy', tilt: 6, arms: G_ARMS.finger }), GT)],
});
