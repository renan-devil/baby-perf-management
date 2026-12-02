import { PAL, hatch } from '../lib.mjs';
import { at, compose, hansel, merge, place, stick, witch } from './characters.mjs';

// Hansel and Gretel, 7: Hansel is shut in a little wooden cage. Every morning the old woman, who
// cannot see very well, asks to feel his finger, and clever Hansel holds out a little bone instead;
// she peers at it through her big spectacles, puzzled that he is still so thin.
const H = 'translate(276 280) scale(1.3)';
const Wt = 'translate(104 284) scale(1.32)';
const ground = 'M0 284C100 280 200 286 300 282C340 281 370 282 400 282';
// the cage: rails, bars and a little roof
const bars = [226, 252, 302, 328, 354, 380].map((x) => `M${x} 116L${x} 280`).join('');
const rails = 'M218 116L388 116M218 280L388 280M218 124L388 124';
const roof = 'M212 116L303 70L394 116Z';
const ring = 'M303 70C296 58 310 58 303 70';
const barFill = [226, 252, 302, 328, 354, 380].map((x) => `M${x - 2.5} 124L${x + 2.5} 124L${x + 2.5} 280L${x - 2.5} 280Z`).join('');
// the little bone in Hansel's hand, held out through the bars
const [hx, hy] = at(-46, -78, H);
const bone = `M${hx - 30} ${hy - 4}C${hx - 36} ${hy - 10} ${hx - 42} ${hy - 2} ${hx - 36} ${hy}C${hx - 42} ${hy + 4} ${hx - 34} ${hy + 10} ${hx - 30} ${hy + 4}L${hx - 4} ${hy + 4}C${hx} ${hy + 10} ${hx + 8} ${hy + 4} ${hx + 2} ${hy}C${hx + 8} ${hy - 4} ${hx} ${hy - 10} ${hx - 4} ${hy - 4}Z`;
// little question marks of puzzlement over her head, drawn as hooks and dots
const puzzle = 'M150 44c0 -8 12 -8 12 0c0 6 -6 6 -6 12M174 30c0 -6 9 -6 9 0c0 4 -4.5 4.5 -4.5 9';

export default compose({
  title: 'Hansel holds out a little bone',
  seed: 5107,
  washes: [
    { c: PAL.ochre, o: 0.18, d: 'M0 0L400 0L400 284L0 284Z' },
    { c: PAL.grey, o: 0.45, d: `${ground}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.7, d: barFill + roof },
    { c: PAL.grey, o: 0.3, d: barFill + roof },
    { c: PAL.grey, o: 0.25, d: bone },
  ],
  whites: bone,
  lines: [ground, bars, rails, roof, ring, bone],
  fine: ['M240 98l20 -10M330 86l24 12M276 104l10 -6', hatch(10, 292, 390, 294, 14, 6, 160, 3), puzzle],
  fills: `<path d="M154.5 63a1.8 1.8 0 1 0 3.6 0a1.8 1.8 0 1 0 -3.6 0Z"/><path d="M177 45a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z"/>`,
  parts: [
    place(
      merge(
        witch({
          mood: 'squint',
          tilt: 12,
          withStick: false,
          arms: [
            [[-17, -84, 9], [-24, -72, 8.5], [-28, -60, 8]],
            [[17, -84, 9], [32, -80, 8.5], [46, -77, 8]],
          ],
        }),
        place(stick(68), 'translate(-28 -70)'),
      ),
      Wt,
    ),
    place(
      hansel({
        mood: 'peepL',
        arms: [
          [[-13, -60, 7], [-26, -68, 6.5], [-38, -75, 6], [-46, -78, 6]],
          [[13, -60, 7], [17, -50, 6.5], [18, -40, 6]],
        ],
      }),
      H,
    ),
  ],
});
