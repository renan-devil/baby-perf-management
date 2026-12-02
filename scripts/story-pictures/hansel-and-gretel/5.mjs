import { PAL, hatch, tufts } from '../lib.mjs';
import { H_LEGS, at, compose, dot, gingerbread, gretel, hansel, oval, place } from './characters.mjs';

// Hansel and Gretel, 5: in the middle of the forest stands a little house made of gingerbread, with
// a roof of cake, windows of clear sugar and a fence of gingerbread children. Hansel, on tiptoe,
// breaks off a piece of the roof; Gretel licks a sugar window.
const G = 'translate(190 282) scale(1.25)';
const H = 'translate(112 286) scale(1.25)';
const ground = 'M0 282C100 278 200 284 300 280C340 279 370 280 400 280';
// the walls (the left wall edge is hidden behind Gretel)
const walls = 'M384 160L384 281';
const wallFill = 'M200 160L400 160L400 282L200 282Z';
// the cake roof: a thick slab with a band of cream and drips of icing along its edge; Hansel has
// broken a bite out of its corner
const roof = 'M90 150L262 26L420 140';
const eave = 'M90 150L128 150L132 158L148 158L152 150L400 150';
const eaveBottom = 'M90 150C92 160 100 162 104 160C108 168 116 168 118 160L128 162M152 162C158 170 168 170 170 162C176 172 188 172 190 162C200 170 212 170 214 162C224 172 236 172 240 162C250 170 262 170 266 162C276 172 290 172 292 162C304 170 316 170 318 162C328 172 340 172 344 162C352 170 364 170 368 162C378 172 392 172 400 164';
const roofFill = 'M90 150L262 26L420 140L420 150L152 150L148 158L132 158L128 150Z';
const icingFill = `M90 150L128 150L128 162L118 160C116 168 108 168 104 160C100 162 92 160 90 150ZM152 150L400 150L400 164C392 172 378 172 368 162C364 170 352 170 344 162C340 172 328 172 318 162C316 170 304 170 292 162C290 172 276 172 266 162C262 170 250 170 240 162C236 172 224 172 214 162C212 170 200 170 190 162C188 172 176 172 170 162C168 170 158 170 152 162Z`;
const candies = [
  [200, 120, PAL.red], [240, 90, PAL.sky], [282, 70, PAL.ochre], [262, 116, PAL.green], [314, 104, PAL.red], [344, 130, PAL.sky], [162, 132, PAL.ochre], [226, 136, PAL.green], [300, 132, PAL.ochre], [262, 52, PAL.red], [372, 140, PAL.green],
];
// the sugar window, its left edge behind Gretel's head
const win = 'M208 176L246 176L246 216L227 216';
const winFill = 'M204 176L246 176L246 216L204 216Z';
const panes = 'M225 176L225 198M227 196L246 196';
// the chocolate door
const door = 'M300 281L300 222C300 196 344 196 344 222L344 281';
const doorFill = 'M300 281L300 222C300 196 344 196 344 222L344 281Z';
// the piece of roof in Hansel's hand
const [hx, hy] = at(18, -104, H);
const piece = `M${hx - 8} ${hy - 6}L${hx + 10} ${hy - 7}L${hx + 9} ${hy + 4}L${hx - 7} ${hy + 5}Z`;
const crumbs = [dot(hx - 2, hy + 14, 1.6), dot(hx + 6, hy + 22, 1.4), dot(hx - 6, hy + 30, 1.6)];
// Gretel stands in front of the wall and the window: their washes leave out her outline (with her
// raised arm), cut to the wall and to the window so the hole stays inside them
const outline = [[-15, -84], [-12, -96], [0, -100], [12, -96], [15, -84], [16, -72], [22, -78], [28, -73], [24, -63], [17, -58], [21, -40], [23, -17], [10, -14], [10, 0], [-10, 0], [-10, -14], [-23, -17], [-21, -40], [-16, -66]].map(([x, y]) => at(x, y, G));
function clip(poly, [x0, y0, x1, y1]) {
  const edges = [
    (p) => p[0] >= x0, (p) => p[0] <= x1, (p) => p[1] >= y0, (p) => p[1] <= y1,
  ];
  const cut = [
    (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])],
    (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])],
    (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1]), y0],
    (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1]), y1],
  ];
  let out = poly;
  edges.forEach((inside, k) => {
    const src = out;
    out = [];
    src.forEach((b, i) => {
      const a = src[(i + src.length - 1) % src.length];
      if (inside(b)) {
        if (!inside(a)) out.push(cut[k](a, b));
        out.push(b);
      } else if (inside(a)) out.push(cut[k](a, b));
    });
  });
  return out.length ? `M${out.map(([x, y]) => `${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`).join('L')}Z` : '';
}
// the wall wash leaves out the window and Gretel (her part over the window is already left out)
const wallHole =
  winFill +
  [
    [200.5, 160.5, 399.5, 176],
    [200.5, 216, 399.5, 281.5],
    [200.5, 176, 204, 216],
  ]
    .map((r) => clip(outline, r))
    .join('');
const winHole = clip(outline, [204.5, 176.5, 245.5, 215.5]);
const fence = [20, 50, 80];

export default compose({
  title: 'The gingerbread house',
  seed: 5105,
  washes: [
    { c: PAL.green, o: 0.4, d: `${ground}L400 300L0 300Z` },
    { c: PAL.terracotta, o: 0.65, d: wallFill + wallHole, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.55, d: wallFill + wallHole, rule: 'evenodd' },
    { c: PAL.rose, o: 0.8, d: roofFill },
    { c: PAL.ochre, o: 0.6, d: piece },
    { c: PAL.rose, o: 0.8, d: piece },
    { c: PAL.sky, o: 0.6, d: winFill + winHole, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.7, d: doorFill },
    { c: PAL.slate, o: 0.55, d: doorFill },
    ...candies.map(([x, y, c]) => ({ c, o: 0.9, d: dot(x, y, 5) })),
  ],
  whites: icingFill + `M${hx - 8} ${hy - 6}L${hx + 10} ${hy - 7}L${hx + 10} ${hy - 3}L${hx - 8} ${hy - 2}Z`,
  lines: [ground, walls, roof, eave, eaveBottom, win, door, piece],
  fine: [
    panes,
    'M210 172q18 -5 36 0M300 222q22 -8 44 0',
    ...candies.map(([x, y]) => dot(x, y, 5)),
    'M384 190q-8 4 0 8q8 4 0 8M384 230q-8 4 0 8q8 4 0 8',
    'M260 190l10 0M262 240l12 0M360 210l10 0M360 250l12 0M270 214q4 -4 8 0',
    oval(336, 252, 3, 3),
    ...crumbs,
    hatch(10, 292, 200, 296, 8, 7, 160, 3),
    tufts([[110, 286], [250, 284], [370, 286]], 9, 5),
  ],
  once: '<path d="M188 160l4 -6M200 158l2 -7M176 162l2 -6" stroke-width="1.4"/>',
  parts: [
    ...fence.map((x) => place(gingerbread(), `translate(${x} 284) scale(1.1)`)),
    place(
      hansel({
        mood: 'up',
        legs: H_LEGS.tiptoe,
        arms: [
          [[-13, -60, 7], [-17, -50, 6.5], [-18, -40, 6]],
          [[13, -60, 7], [17, -82, 6.5], [18, -104, 6]],
        ],
      }),
      H,
    ),
    place(
      gretel({
        mood: 'lick',
        arms: [
          [[-13, -60, 7], [-17, -50, 6.5], [-18, -40, 6]],
          [[13, -60, 7], [18, -64, 6.5], [22, -70, 6]],
        ],
      }),
      G,
    ),
  ],
});
