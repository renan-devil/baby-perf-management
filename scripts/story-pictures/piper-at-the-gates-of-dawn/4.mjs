import { PAL, hatch } from '../lib.mjs';
import { RAT_ARMS, at, boat, compose, drip, merge, mole, moleWorry, note, oar, place, rat, rings, ripples } from './characters.mjs';

// The Piper at the Gates of Dawn, 4: just as the sky turns pale, the Rat stops rowing. He sits up very
// straight and still, the oars held up out of the water (drip, drip), and listens with a dreamy smile:
// faint, beautiful music is drifting over the water. The Mole, at the back, can't hear anything yet,
// and looks at him, puzzled.
const BT = 'translate(190 248) scale(1.45)';
const RT = `${BT} translate(-26 -12) scale(0.92)`;
const MT = `${BT} translate(54 -11) scale(0.86)`;

// the Rat's oars, held still and level, out of the water
const handL = at(...RAT_ARMS.row[0][2].slice(0, 2), RT);
const handR = at(...RAT_ARMS.row[1][2].slice(0, 2), RT);
const endL = [handL[0] - 104, handL[1] - 22];
const endR = [handR[0] + 30, handR[1] - 100];
const oars = [oar(...handL, ...endL), oar(...handR, ...endR)];
// drip, drip: drops falling from the blades into the water
const drops = drip(endL[0] + 4, endL[1] + 8, 1.2) + drip(endL[0] + 6, endL[1] + 26, 1) + drip(endR[0] + 6, endR[1] + 12, 1.1);

// a puzzled Mole: worried brows and a question mark drawn over his head
const puzzled = merge(mole({ mood: 'happy', look: -1, upper: true }), moleWorry(), {
  fine: ['M10 -86C10 -94 22 -94 22 -87C22 -82 16 -81 16 -76', 'M16 -70.5l0 0.1'],
});

// the pale dawn sky, pink and gold low down; the far bank; the water
const farBank = 'M-10 84C40 74 90 76 130 82C180 88 230 86 280 80C330 74 370 78 410 86';
const bankFill = `${farBank}L410 100C300 96 150 104 -10 98Z`;
const sky = `M-10 -10L410 -10L410 86C370 78 330 74 280 80C230 86 180 88 130 82C90 76 40 74 -10 84Z`;
const dawn = 'M-10 40C100 30 300 36 410 30L410 86C370 78 330 74 280 80C230 86 180 88 130 82C90 76 40 74 -10 84Z';
const water = 'M-10 96C150 102 300 94 410 98L410 310L-10 310Z';
// the faint music, coming over the water from far away on the right
const tune = '<path d="M404 44C384 34 374 54 354 46C334 38 324 58 304 52C284 46 270 64 250 64C232 64 214 84 196 98" stroke-dasharray="2 6"/>';

export default compose({
  title: 'The Rat hears music',
  seed: 9704,
  washes: [
    { c: PAL.sky, o: 0.4, d: sky },
    { c: PAL.rose, o: 0.4, d: dawn },
    { c: PAL.ochre, o: 0.4, d: 'M-10 62C100 56 300 60 410 56L410 86C370 78 330 74 280 80C230 86 180 88 130 82C90 76 40 74 -10 84Z' },
    { c: PAL.green, o: 0.55, d: bankFill },
    { c: PAL.slate, o: 0.4, d: bankFill },
    { c: PAL.sky, o: 0.55, d: water },
    { c: PAL.rose, o: 0.15, d: water },
    { c: PAL.sky, o: 0.8, d: drops },
  ],
  lines: [farBank],
  fine: [
    drops,
    'M24 84q2 -16 -2 -30M32 84q0 -18 6 -32M40 86q-2 -12 -8 -22M376 84q2 -16 -2 -28M386 84q0 -20 6 -30M394 86q-2 -12 -8 -20',
    ripples([
      [30, 270, 28],
      [120, 292, 24],
      [330, 290, 24],
      [370, 230, 22],
      [300, 130, 24],
    ]),
    rings(endL[0] + 8, 250, 22),
    hatch(60, 112, 260, 110, 6, 6, 172, 31),
  ],
  once: tune,
  parts: [
    note(376, 30, 1.2, 10),
    note(326, 56, 1.3, -8),
    note(268, 40, 1.2, 6),
    ...oars.slice(0, 1),
    place(rat({ mood: 'smile', arms: RAT_ARMS.row, upper: true }), RT),
    place(puzzled, MT),
    ...oars.slice(1),
    place(boat(), BT),
  ],
});
