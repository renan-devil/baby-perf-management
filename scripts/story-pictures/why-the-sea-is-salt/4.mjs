import { PAL } from '../lib.mjs';
import { ARMS, LEGS, MILL_SPOUT, at, captain, compose, grains, mill, place, waves } from './characters.mjs';

// Why the Sea Is Salt, 4: out at sea, the captain has forgotten the stopping words. On the deck of
// his ship the little mill sits on top of a mountain of white salt, still grinding, and the salt is
// up to the captain's knees as he throws up his arms.
const D = 232; // the deck
const K = `translate(104 ${D + 12}) scale(1.3)`;
const M = 'translate(262 150) scale(1.15)';
const [sx, sy] = at(...MILL_SPOUT, M);
const H = 150; // the horizon

// the mountain of salt, from the deck up to the mill and down again
const pile = `M40 ${D}C60 214 80 204 116 200C160 194 200 160 230 152C260 146 296 148 320 160C350 176 376 196 400 204L400 ${D}Z`;
const pileLine = `M40 ${D}C60 214 80 204 116 200C160 194 200 160 230 152M318 160C350 176 376 196 400 204`;
// the ship's side, curving under at the ends, with long planks and two round portholes
// little heaps of salt round the captain's legs
const heaps = 'M76 221q6 -10 15 -5q6 -8 14 -1q6 -7 14 0q6 -4 11 2';
const hull = `M-4 ${D}L404 ${D}L398 268C380 284 20 284 2 268Z`;
const planks = `M0 ${D + 16}C120 ${D + 18} 280 ${D + 18} 400 ${D + 16}M2 ${D + 32}C120 ${D + 35} 280 ${D + 35} 398 ${D + 32}M150 ${D}l0 16M330 ${D + 16}l0 16`;
const holes = 'M224 252a7 7 0 1 0 14 0a7 7 0 1 0 -14 0ZM300 252a7 7 0 1 0 14 0a7 7 0 1 0 -14 0Z';
const mast = `M24 ${D}L24 8`;
const sail = 'M28 16C60 30 70 70 66 110L28 110Z';
// salt pouring from the spout and down the slope
const pour = `M${sx} ${sy - 4}C${sx + 18} ${sy} ${sx + 30} ${sy + 14} ${sx + 34} ${sy + 36}M${sx - 2} ${sy + 6}C${sx + 6} ${sy + 12} ${sx + 12} ${sy + 22} ${sx + 14} ${sy + 38}`;
const pourFill = `M${sx} ${sy - 4}C${sx + 18} ${sy} ${sx + 30} ${sy + 14} ${sx + 34} ${sy + 36}L${sx + 14} ${sy + 38}C${sx + 12} ${sy + 22} ${sx + 6} ${sy + 12} ${sx - 2} ${sy + 6}Z`;
const gull = (x, y, s) => `M${x - s} ${y}q${s / 2} ${-s / 2} ${s} 0q${s / 2} ${-s / 2} ${s} 0`;

export default compose({
  title: 'The salt piles up on the ship',
  seed: 4034,
  washes: [
    // the sea, with a hole where the salt pile stands in front of it
    { c: PAL.sky, o: 0.7, d: `M0 ${H}L400 ${H}L400 ${D}L0 ${D}Z${pile}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.25, d: `M0 ${H}L400 ${H}L400 ${D}L0 ${D}Z${pile}`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.3, d: pourFill },
    { c: PAL.grey, o: 0.18, d: `M300 156C340 172 370 194 400 204L400 ${D}L330 ${D}C330 200 316 176 300 156Z` },
    { c: PAL.sky, o: 0.7, d: 'M0 270C20 284 380 284 400 270L400 300L0 300Z' },
    { c: PAL.ink, o: 0.6, d: holes },
    { c: PAL.terracotta, o: 0.8, d: hull },
    { c: PAL.ink, o: 0.12, d: hull },
    { c: PAL.terracotta, o: 0.8, d: `M21 ${D}L27 ${D}L27 8L21 8Z` },
    { c: PAL.grey, o: 0.25, d: sail },
  ],
  lines: [hull, holes, mast, sail, pileLine, `M0 ${H}L20 ${H}M30 ${H}L74 ${H}M136 ${H}L400 ${H}`, heaps],
  fine: [
    planks,
    pour,
    waves(140, 220, H + 20, 4, 5),
    waves(300, 380, H + 12, 4, 5),
    waves(4, 60, H + 40, 3, 5),
    gull(330, 60, 10),
    gull(366, 82, 8),
    grains(60, 200, 390, 228, 60, 7),
    grains(180, 160, 340, 200, 30, 8),
    waves(0, 400, 290, 10, 6),
  ],
  whites: pourFill,
  parts: [
    place(captain({ mood: 'oh', arms: ARMS.up, legs: LEGS.buried }), K),
    place(mill(), M),
  ],
});
