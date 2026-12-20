import { PAL, hatch } from '../lib.mjs';
import { candle, cherryCoat, compose, needle, note, place, scissors, snowDots, thimble, thread, tinyMouse } from './characters.mjs';

// The Tailor of Gloucester, 6: through the shop window, by candlelight, little mice in coats and
// aprons sit on the tailor's table stitching the cherry-coloured coat, a thimble beside them, one
// snipping with a tiny pair of scissors, and they sing as they sew.
const frameOut = 'M0 0L400 0L400 300L0 300Z';
const frameIn = 'M18 16L382 16L382 262L18 262Z';
const sill = 'M10 262L390 262L384 282L16 282Z';
const sillSnow = 'M10 262C40 254 80 258 120 254C180 250 260 258 320 252C350 250 380 256 390 262Z';
// the table inside: its top seen from a little above, and its front edge
const tableTop = 'M18 192L382 192L382 248L18 248Z';
const tableFront = 'M18 248L382 248';
const MK = 1.3;
const TM = `translate(92 222) scale(${MK})`; // the mouse in the coat, stitching
const HM = `translate(308 222) scale(${-MK} ${MK})`; // the mouse in the apron, with the scissors
const paw = [92 + 42 * MK, 222 - 46 * MK];
const hpaw = [308 - 38 * MK, 222 - 38 * MK];

export default compose({
  title: 'The mice sew the coat',
  seed: 67,
  washes: [
    { c: PAL.slate, o: 0.55, d: `${frameOut}${frameIn}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.32, d: frameIn },
    { c: PAL.ochre, o: 0.6, d: tableTop },
    { c: PAL.ochre, o: 0.55, d: sill },
  ],
  whites: sillSnow + snowDots([[10, 40], [14, 120], [8, 200], [390, 60], [388, 150], [392, 230], [120, 10], [260, 8], [340, 12]]),
  lines: [frameIn, sill, tableFront],
  fine: ['M18 192L382 192', hatch(40, 242, 360, 244, 7, 10, 176, 8)],
  parts: [
    place(candle({ glow: 46 }), 'translate(352 206) scale(0.9)'),
    place(cherryCoat({}), 'translate(200 196) scale(1.05 0.8)'),
    place(tinyMouse({ who: 'tom', arms: 'pull', mood: 'wow' }), TM),
    place(needle(16), `translate(${paw[0]} ${paw[1]}) rotate(-40)`),
    thread([paw, [paw[0] + 12, paw[1] + 16], [paw[0] + 18, paw[1] + 40], [paw[0] + 30, 214]]),
    place(thimble(), 'translate(142 244) scale(1.3)'),
    place(tinyMouse({ who: 'hunca', arms: 'reach', mood: 'happy' }), HM),
    place(scissors(36), `translate(${hpaw[0]} ${hpaw[1]}) rotate(140) scale(1.25)`),
    place(note(20, true), 'translate(150 76) rotate(-8)'),
    place(note(18), 'translate(206 52) rotate(6)'),
    place(note(19), 'translate(252 84) rotate(-4)'),
  ],
});
