import { PAL } from '../lib.mjs';
import { at, cloud, compose, crownedFlyingSwan, elisaAsleep, farSwan, net, place, sea, zzz } from './characters.mjs';

// The Wild Swans, 5: the swans fly high over the sea, holding the willow net in their beaks. Elisa
// sleeps in it, and the youngest brother flies just above her, so that his wings shade her face.
const NX = 200;
const NY = 168;
const NW = 200;
const swans = [
  'translate(40 108) rotate(-4) scale(0.5)',
  'translate(226 70) rotate(-4) scale(0.5)',
  'translate(318 106) rotate(-4) scale(0.5)',
  // the youngest, low over her face
  'translate(142 124) rotate(-2) scale(0.48)',
];
const beak = (t) => at(96, -5, t);
const ends = [[NX - NW / 2, NY], [NX + 40, NY + 6], [NX + NW / 2, NY], [NX - 8, NY + 10]];
const ropes = swans.map((t, i) => {
  const [bx, by] = beak(t);
  const [ex, ey] = ends[i];
  return `M${bx} ${by}L${ex} ${ey}`;
});
const far = [[360, 30, 0.9], [382, 46, 0.8], [338, 46, 0.7], [394, 22, 0.6], [372, 14, 0.6], [320, 24, 0.55]].map(([x, y, s]) => farSwan(x, y, s));

export default compose({
  title: 'The swans carry Elisa over the sea',
  seed: 7105,
  washes: [{ c: PAL.sky, o: 0.35, d: 'M0 0L400 0L400 250L0 250Z' }],
  fine: ropes,
  parts: [
    sea(250),
    place(cloud(), 'translate(70 226) scale(1.2)'),
    place(cloud(), 'translate(330 230) scale(1.1)'),
    place(cloud(), 'translate(150 30) scale(0.8)'),
    ...far,
    place(net(NW, 44), `translate(${NX} ${NY})`),
    place(elisaAsleep(), `translate(${NX - 50} ${NY + 16}) rotate(-3) scale(1.0)`),
    zzz(176, 172),
    ...swans.map((t) => place(crownedFlyingSwan(), t)),
  ],
});
