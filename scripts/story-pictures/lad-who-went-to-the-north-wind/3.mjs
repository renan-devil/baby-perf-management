import { PAL, hatch, transformPath, zed } from '../lib.mjs';
import { I_ARMS, I_LEGS, at, clothRoll, compose, dot, innkeeper, ladHead, oval, place } from './characters.mjs';

// The Lad who went to the North Wind, 3: night at the inn. The Lad is fast asleep in bed under his
// quilt, and the greedy innkeeper tiptoes away by candlelight with the magic tablecloth rolled up
// under his arm.
const I = 'translate(300 264) scale(1.42)';
const [cx, cy] = at(-34, -96, I); // the innkeeper's raised hand, holding the candle
const [rx, ry] = at(34, -62, I); // the rolled-up cloth, clamped under his other arm
const [fx, fy] = at(26, -10, I); // his lifted foot

// the bed, its headboard on the left; the Lad's head lies on the pillow
const headboard = 'M22 252L22 150C22 136 52 136 52 150L52 252';
const headboardLine = 'M22 252L22 150C22 136 52 136 52 150L52 166M52 210L52 252';
const frame = 'M52 212L196 212L196 252M52 230L196 230M190 212L196 200';
const pillow = 'M26 200C18 186 30 172 50 174C72 176 94 178 102 190C106 202 94 208 72 208C50 208 32 208 26 200Z';
// only the pillow's corners show around the Lad's head
const pillowEdge = 'M34 204C24 202 18 188 26 180M30 178C36 174 42 173 48 174M92 178C100 182 106 192 102 200';
const quilt = 'M102 180C118 170 150 168 176 176C188 180 196 190 198 212L96 212C94 200 96 188 102 180Z';
const quiltPatches = 'M128 173L130 212M158 172L161 212M98 194C120 190 160 190 196 196';
const H = 'translate(70 188) rotate(-78) scale(1.25)';

// the window, with the moon and stars outside
const W = 'translate(-30 -8)';
const win = transformPath('M168 40L248 40L248 118L168 118Z', W);
const bars = transformPath('M208 40L208 118M168 79L248 79', W);
const moon = transformPath('M232 52C222 54 220 70 230 74C222 76 214 68 216 60C218 52 226 48 232 52Z', W);

// the candle: a stub in a little dish, its flame and a warm glow
const candle = `M${cx - 3} ${cy - 2}L${cx - 3} ${cy - 14}L${cx + 3} ${cy - 14}L${cx + 3} ${cy - 2}`;
const dish = `M${cx - 8} ${cy - 2}C${cx - 6} ${cy + 3} ${cx + 6} ${cy + 3} ${cx + 8} ${cy - 2}Z`;
const flame = `M${cx} ${cy - 15}C${cx - 4} ${cy - 18} ${cx - 2} ${cy - 24} ${cx} ${cy - 28}C${cx + 2} ${cy - 24} ${cx + 4} ${cy - 18} ${cx} ${cy - 15}Z`;

export default compose({
  title: 'The innkeeper creeps off with the tablecloth',
  seed: 73,
  washes: [
    { c: PAL.slate, o: 0.26, rule: 'evenodd', d: `M8 20C120 10 280 12 392 22L394 262L6 262Z${pillow}` },
    { c: PAL.slate, o: 0.6, d: win },
    { c: PAL.ochre, o: 0.85, d: moon },
    { c: PAL.ochre, o: 0.3, d: oval(cx, cy - 18, 46, 42) },
    { c: PAL.terracotta, o: 0.7, rule: 'evenodd', d: `${headboard}Z${pillow}M52 212L196 212L196 252L52 252Z` },
    { c: PAL.ochre, o: 0.4, d: 'M8 262L394 262L394 290L8 290Z' },
    { c: PAL.rose, o: 0.75, d: quilt },
    { c: PAL.ochre, o: 0.6, d: 'M128 173L158 172L160 192L129 192Z' },
    { c: PAL.ochre, o: 0.9, d: flame },
  ],
  whites: `M${cx - 3} ${cy - 2}L${cx - 3} ${cy - 14}L${cx + 3} ${cy - 14}L${cx + 3} ${cy - 2}Z`,
  lines: [headboardLine, frame, pillowEdge, quilt, win, 'M8 262L394 262', candle, dish, flame],
  fine: [
    bars,
    moon,
    quiltPatches,
    transformPath('M184 56l0 6M181 59l6 0M196 96l0 5M193.5 98.5l5 0M228 100l0 4M226 102l4 0', W),
    zed(90, 150, 8),
    zed(100, 126, 11),
    zed(112, 98, 13),
    'M14 276L120 276M150 280L260 280M290 276L388 276',
    hatch(40, 266, 380, 266, 14, 5, 90, 7),
    `M${cx - 10} ${cy - 34}l-4 -5M${cx + 10} ${cy - 34}l4 -5M${cx} ${cy - 38}l0 -6`,
    // tiptoe marks behind his lifted foot
    `M${fx + 12} ${fy}q6 -4 12 0M${fx + 16} ${fy - 10}q6 -4 12 0`,
  ],
  parts: [
    place(ladHead({ mood: 'sleep' }), H),
    place(clothRoll(), `translate(${rx} ${ry}) rotate(74) scale(1.1)`),
    place(innkeeper({ mood: 'sly', arms: I_ARMS.sneak, legs: I_LEGS.tiptoe, toes: [-1, 1] }), I),
  ],
  glints: `<path d="${dot(cx - 1, cy - 21, 1)}"/>`,
});
