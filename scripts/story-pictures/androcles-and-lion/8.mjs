import { PAL, hatch } from '../lib.mjs';
import { androcles, compose, crowdRow, merge, oval, place } from './characters.mjs';

// Androcles and the Lion, 8: in Rome, Androcles stands all alone on the sand in the middle of the
// huge round arena. All round him the crowd fills the seats, and across the sand a big gate opens.
const CX = 200;
const CY = 198;
const sand = oval(CX, CY, 150, 64);
const stands = oval(CX, CY, 240, 150);
const wallTop = oval(CX, CY, 158, 70);
// the gate in the far wall, its two doors swung open
const gate = 'M180 136L180 112C180 98 220 98 220 112L220 136Z';
const doors = 'M180 136L180 112L164 106L164 138ZM220 136L220 112L236 106L236 138Z';
const doorPlanks = 'M172 110l0 28M228 110l0 28';
const nearGate = (x, y) => x > 152 && x < 248 && y < 142;

const rows = [];
for (let k = 0; k < 6; k++) {
  rows.push(crowdRow(CX, CY, 172 + k * 15, 82 + k * 12.5, 150 - k * 2, 390 + k * 2, 30 + k * 4, 3.4, 11 + k, nearGate));
}
const crowd = merge(...rows);

export default compose({
  title: 'Alone in the arena',
  seed: 3808,
  washes: [
    { c: PAL.grey, o: 0.45, d: `${stands}${wallTop}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.2, d: `${stands}${wallTop}`, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.45, d: `${wallTop}${sand}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.55, d: sand },
    { c: PAL.slate, o: 0.85, d: gate },
    { c: PAL.ink, o: 0.3, d: gate },
    { c: PAL.terracotta, o: 0.75, d: doors },
  ],
  lines: [sand, wallTop, gate, doors],
  fine: [doorPlanks, hatch(80, 236, 320, 240, 10, 6, 160, 5), hatch(120, 172, 280, 170, 6, 5, 160, 8)],
  parts: [crowd, place(androcles({ mood: 'worried', look: 0 }), `translate(${CX} 232) scale(0.72)`)],
});
