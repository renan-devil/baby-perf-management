import { PAL, rays } from '../lib.mjs';
import { compose, dot, marie, nutcracker, oval, place } from './characters.mjs';

// The Nutcracker, 10: Christmas morning. Marie wakes up in her own bed and stretches; on her pillow sits
// the Nutcracker, her white ribbon round his chin, and he gives her a tiny wink.
const floor = 'M0 262C100 259 200 263 300 260C340 259 380 261 400 260';
// the bed, seen from the side: headboard on the left, footboard on the right
const headboard = 'M34 262L34 128C34 114 62 114 62 128L62 262';
const footboard = 'M352 262L352 172C352 162 374 162 374 172L374 262';
const side = 'M62 236L352 236L352 252L62 252Z';
const pillow = 'M64 204C58 184 70 174 100 174C130 174 140 184 136 204Z';
const quilt = 'M134 204C176 194 236 188 290 196C320 200 338 196 352 198L352 240C280 244 200 244 132 240C130 226 130 214 134 204Z';
const quiltDots = [168, 204, 240, 276, 312, 340].map((x, i) => dot(x, 212 + (i % 2) * 14, 3)).join('');
// the window with the morning sun
const win = 'M250 30L360 30L360 126L250 126Z';
const panes = 'M305 30L305 126M250 78L360 78';
const sun = oval(334, 54, 13, 13);
const beam = 'M250 120L360 126L300 210L160 196Z';

export default compose({
  title: 'Christmas morning: the Nutcracker winks at Marie from her pillow',
  seed: 8110,
  washes: [
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.sky, o: 0.45, d: win + sun, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.95, d: sun },
    { c: PAL.ochre, o: 0.18, d: beam },
    { c: PAL.terracotta, o: 0.8, d: `${headboard}Z${footboard}Z${side}` },
    { c: PAL.rose, o: 0.7, d: quilt },
    { c: PAL.ochre, o: 0.9, d: quiltDots },
  ],
  lines: [floor, headboard, footboard, side, win, quilt],
  fine: [panes, sun, rays(334, 54, 17, 24, 10, 4), pillow, 'M80 188q10 -4 22 0'],
  parts: [
    place(nutcracker({ mood: 'wink', withRibbon: true }), 'translate(100 194) scale(0.72)'),
    place(
      marie({
        mood: 'peepL',
        upper: true,
        arms: [
          [[-13, -60, 7], [-22, -74, 6.5], [-24, -90, 6]],
          [[13, -60, 7], [22, -74, 6.5], [24, -90, 6]],
        ],
      }),
      'translate(182 266) scale(1.95)',
    ),
  ],
});
