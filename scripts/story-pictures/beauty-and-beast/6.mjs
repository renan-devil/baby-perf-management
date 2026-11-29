import { PAL } from '../lib.mjs';
import { beast, beauty, candle, compose, dot, oval, place, sparkles } from './characters.mjs';

// Beauty and the Beast, 6: nine o'clock. Every evening the Beast comes to sit with Beauty at supper.
// They sit across a long table with a white cloth, two candles glowing between them, and talk:
// Beauty chatting happily, the Beast smiling and listening. On the wall, the clock says nine.
const top = 'M30 200L370 200L370 208L30 208Z';
const cloth = 'M34 208L366 208L370 236C300 242 100 242 30 236Z';
const legs = 'M48 238L48 280M352 238L352 280';
const floor = 'M10 280C120 278 280 278 390 280';
const plateL = oval(124, 198, 20, 4.4);
const plateR = oval(282, 198, 24, 5);
const gobletL = 'M154 178C154 188 158 191 161 191C164 191 168 188 168 178ZM161 191L161 198M155 200C155 197 167 197 167 200Z';
const gobletR = 'M240 176C240 187 245 191 248 191C251 191 256 187 256 176ZM248 191L248 198M242 200C242 197 254 197 254 200Z';
// the wall clock showing nine o'clock
const face = oval(200, 50, 20, 20);
const rim = oval(200, 50, 24, 24);
const hands = 'M200 50L200 36M200 50L189 50';
const ticks = 'M200 32l0 4M218 50l-4 0M200 68l0 -4M182 50l4 0';

export default compose({
  title: 'Supper at Nine',
  seed: 1306,
  washes: [
    { c: PAL.grey, o: 0.25, d: 'M20 278C120 272 280 272 380 278C376 288 280 292 200 292C120 292 24 288 20 278Z' },
    { c: PAL.terracotta, o: 0.7, d: top },
    { c: PAL.ochre, o: 1, d: `${rim}${face}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.95, d: `${gobletL}${gobletR}` },
    { c: PAL.sky, o: 0.35, d: `${plateL}${plateR}` },
  ],
  lines: [top, cloth, legs, floor, rim],
  fine: [face, ticks, plateL, plateR, gobletL, gobletR, 'M60 226q16 6 34 2M170 230q20 4 40 0M300 226q20 6 44 2'],
  once: `<path d="${hands}"/>`,
  fills: `<path d="${dot(200, 50, 2)}"/>`,
  parts: [
    place(beauty({ mood: 'talk', look: 1, upper: true, arms: [
      [[-12, -80, 7], [-20, -66, 6.5], [-14, -54, 6.5], [-8, -52, 6.5]],
      [[12, -80, 7], [24, -72, 6.5], [32, -82, 6.5], [34, -90, 6.5]],
    ] }), 'translate(112 269.6) scale(1.45)'),
    place(beast({ mood: 'happy', look: -1, tilt: -6, upper: true, arms: [
      [[-32, -122, 15], [-44, -100, 14], [-40, -78, 13], [-34, -70, 13]],
      [[32, -122, 15], [44, -100, 14], [40, -78, 13], [34, -70, 13]],
    ] }), 'translate(290 266) scale(1)'),
    place(candle(30), 'translate(186 200)'),
    place(candle(38), 'translate(214 200)'),
    sparkles([[60, 90, 4], [350, 60, 4]]),
  ],
});
