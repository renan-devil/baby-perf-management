import { PAL, hatch } from '../lib.mjs';
import { B_ARMS, E_ARMS, brother, compose, cutOut, elisa, feather, place, youngest } from './characters.mjs';

// The Wild Swans, 10: the spell is broken! The princes stand around Elisa, laughing and cheering;
// she can speak again and laughs with them. The youngest brother still has one white swan's wing
// instead of an arm, because the last sleeve was not finished. Up on the hill, the church bells ring
// all by themselves: ding, dong, ding!
const figures = [
  ['brother', 'translate(56 278) scale(0.94)', brother(0, { mood: 'laugh', arms: B_ARMS.cheer })],
  ['brother', 'translate(128 276)', brother(2, { mood: 'smile', arms: B_ARMS.down })],
  ['elisa', 'translate(200 278) scale(1.1)', elisa({ mood: 'laugh', arms: E_ARMS.clap })],
  ['youngest', 'translate(268 276)', youngest({ mood: 'laugh', arms: B_ARMS.down, wing: true })],
  ['brother', 'translate(350 278) scale(0.94)', brother(1, { mood: 'laugh', arms: B_ARMS.cheer })],
];
const holes = (y1, y2) => figures.map(([who, t]) => cutOut(who, t, y1, y2)).join('');
// the little church on the hill, with its bell swinging in the tower
const hill = 'M0 150C80 130 160 126 240 134C300 140 350 146 400 142';
const church = 'M206 132L206 96L250 96L250 132M200 98L228 76L256 98M174 132L174 70L196 70L196 132M170 72L185 44L200 72';
const churchFill = 'M206 132L206 96L250 96L250 132ZM200 98L228 76L256 98ZM174 132L174 70L196 70L196 132ZM170 72L185 44L200 72Z';
const bell = 'M179 92C179 82 191 82 191 92L193 96L177 96Z';
const ding = 'M166 80l-8 -4M164 90l-9 0M166 100l-8 4M204 80l8 -4M206 90l9 0M204 100l8 4';
const door = 'M222 132L222 116C222 108 234 108 234 116L234 132';
const feathers = [[30, 40, 30], [96, 70, -30], [140, 30, 20], [300, 40, -20], [360, 70, 40], [320, 110, 70], [70, 120, -60]].map(([x, y, r]) => feather(x, y, r, 1.1));

export default compose({
  title: 'The spell is broken: the princes laugh around Elisa',
  seed: 7110,
  washes: [
    { c: PAL.sky, o: 0.3, d: `M0 0L400 0L400 300L0 300Z${holes(0, 300)}`, rule: 'evenodd' },
    { c: PAL.green, o: 0.5, d: `${hill}L400 300L0 300Z${holes(150, 300)}`, rule: 'evenodd' },
    { c: PAL.grey, o: 0.55, d: churchFill },
    { c: PAL.terracotta, o: 0.7, d: 'M200 98L228 76L256 98ZM170 72L185 44L200 72Z' },
    { c: PAL.ochre, o: 1, d: bell },
    { c: PAL.ink, o: 0.5, d: `${door}Z` },
  ],
  lines: [church],
  fine: [hill, bell, ding, door, hatch(12, 290, 390, 290, 9, 6, 170, 10)],
  parts: [...feathers, ...figures.map(([, t, ch]) => place(ch, t))],
});
