import { PAL, hatch, tufts } from '../lib.mjs';
import { G_ARMS, compose, mother, place, roseBush, sister, sparkles } from './characters.mjs';

// Snow-White and Rose-Red, 10: years later, in the palace. The old mother leans at her window, with
// Snow-White and Rose-Red, grown up and wearing little gold crowns, on either side of her; and in front
// of the window the two rose bushes from the cottage bloom, one white and one red.
const SILL = 172;
const S = 1.25;

// the palace wall, with a big arched window and a stone sill
const arch = 'M96 172L96 92C96 40 150 24 200 24C250 24 304 40 304 92L304 172';
const archIn = 'M106 172L106 94C106 50 152 34 200 34C248 34 294 50 294 94L294 172';
const opening = `${archIn}Z`;
const sill = 'M84 172L316 172L318 186L82 186Z';
const stones =
  'M48 44l36 0M50 84l34 0M44 124l40 0M50 164l30 0M46 206l28 0M316 44l36 0M318 84l34 0M314 124l40 0M322 166l30 0M324 206l28 0M190 12l20 0M120 14l0 14M282 14l0 14';
const wall = 'M40 30C60 6 340 4 362 28C376 90 372 200 366 284L34 284C28 200 26 90 40 30Z';
const meadow = 'M0 284C100 280 200 286 300 282C340 280 370 283 400 282';

export default compose({
  title: 'The roses at the palace window',
  seed: 540,
  washes: [
    { c: PAL.ochre, o: 0.26, d: `${wall}${opening}`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.18, d: `${wall}${opening}`, rule: 'evenodd' },
    { c: PAL.slate, o: 0.22, d: opening },
    { c: PAL.grey, o: 0.6, d: sill },
    { c: PAL.ochre, o: 0.5, d: `${arch}Z${opening}`, rule: 'evenodd' },
    { c: PAL.green, o: 0.4, d: `${meadow}L400 300L0 300Z` },
  ],
  lines: [arch, archIn, sill, meadow],
  fine: [stones, tufts([[24, 286], [74, 288], [330, 286], [380, 288]], 10, 5), hatch(10, 296, 390, 296, 10, 6, 160, 3)],
  parts: [
    place(mother({ mood: 'smile' }), `translate(200 ${SILL}) scale(${S})`),
    place(sister({ who: 'snow', mood: 'smile', tilt: 6, upper: true, crown: true, arms: G_ARMS.sill }), `translate(138 ${SILL + 50 * S}) scale(${S})`),
    place(sister({ who: 'rose', mood: 'happy', tilt: -6, upper: true, crown: true, arms: G_ARMS.sill }), `translate(262 ${SILL + 50 * S}) scale(${S})`),
    place(roseBush({ kind: 'white', bloom: 9, seed: 5 }), 'translate(142 290) scale(1.5)'),
    place(roseBush({ kind: 'red', bloom: 9, seed: 8 }), 'translate(258 290) scale(-1.5 1.5)'),
    sparkles([[22, 230, 5], [380, 250, 5], [20, 150, 4], [382, 140, 4]]),
  ],
});
