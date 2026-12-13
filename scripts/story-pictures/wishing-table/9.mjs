import { PAL, hatch, rays } from '../lib.mjs';
import { compose, innkeeper, place, sack, stick, youngest } from './characters.mjs';

// 9: "Stick, out of the sack!" Whoosh! The stick leaps out and chases the innkeeper round the room,
// tap, tap, tap on his bottom, while he hops about clutching it and cries "Ow! Ow!". The youngest son
// points: "Give back the table and the donkey!"
const floor = 'M0 270C90 267 200 272 300 269C340 268 370 270 400 269';
const IK = 'translate(300 254) scale(1.12)';
// hands clutching his bottom (both arms bent back to the hips)
const ARMS_OW = [
  [[-18, -106, 10], [-36, -90, 9], [-34, -64, 9]],
  [[18, -106, 10], [36, -90, 9], [34, -64, 9]],
];

export default compose({
  title: 'Stick, out of the sack!',
  seed: 409,
  washes: [
    { c: PAL.ochre, o: 0.18, d: 'M0 0L400 0L400 270L0 270Z' },
    { c: PAL.terracotta, o: 0.35, d: 'M0 266C90 263 200 268 300 265C340 264 370 266 400 265L400 300L0 300Z' },
  ],
  lines: [floor],
  fine: [
    hatch(10, 286, 390, 288, 13, 8, 165, 4),
    // whoosh! the stick's swoop from the sack, and tap-tap marks where it lands
    'M140 232C142 196 156 176 178 168M152 236C156 206 168 190 184 184',
    rays(266, 196, 9, 21, 7, 3, 180),
    // the innkeeper hops: little bounce marks under his feet, and sweat drops flying
    'M270 272q6 -4 12 0M310 272q6 -4 12 0',
    'M340 92q6 -6 10 -2M350 108q8 -2 10 2M262 96q-6 -6 -10 -2',
  ],
  parts: [
    place(
      youngest({
        mood: 'cross',
        look: 1.5,
        hat: true,
        arms: [
          [[-18, -106, 10], [-26, -88, 9], [-28, -70, 9]],
          [[18, -106, 10], [38, -110, 9], [58, -114, 9]],
        ],
      }),
      'translate(76 270) scale(1.12)',
    ),
    place(sack({ open: true }), 'translate(148 272) scale(0.8)'),
    place(stick(), 'translate(196 236) rotate(58) scale(0.9)'),
    place(innkeeper({ mood: 'ow', legs: 'hop', arms: ARMS_OW, tilt: -8 }), IK),
  ],
});
