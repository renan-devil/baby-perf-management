import { PAL, hatch } from '../lib.mjs';
import { compose, place, soldier } from './characters.mjs';

// The Steadfast Tin Soldier, 4: the window swings open and whoosh! the tin soldier falls head first
// from the windowsill, down towards the street three floors below.

// the house wall, with the open window high up on the left; its casement has swung out
const house = 'M0 0L400 0L400 238L0 238Z';
const win = 'M40 14L130 14L130 96L40 96Z';
const sill = 'M32 96L140 96L142 106L30 106Z';
const casement = 'M130 14L166 28L166 108L130 96Z';
const pane = 'M136 24L160 33L160 100L136 91ZM148 28L148 96M136 58L160 67';
const curtain = 'M44 18C56 40 52 70 60 92L44 92Z';
const bricks = 'M12 150l18 0M48 170l18 0M90 140l18 0M120 182l18 0M24 200l18 0M70 214l18 0M110 210l18 0M200 30l18 0M230 60l18 0M14 120l14 0M60 124l18 0M300 40l18 0M340 90l18 0M290 140l18 0M350 190l18 0M300 214l18 0M330 20l18 0M280 100l14 0';
// a drainpipe down the wall on the right
const pipe = 'M368 0L368 226L380 238M380 0L380 226';
// the street: a kerb and paving stones
const street = 'M0 238L400 238L400 300L0 300Z';
const kerb = 'M0 238L400 238M0 248L400 248';
const stones = 'M30 248L24 300M90 248L86 300M150 248L148 300M210 248L212 300M270 248L274 300M330 248L336 300M0 274L400 274';
// whoosh: speed lines above him, back up towards the window
const whoosh = 'M150 116C164 112 178 114 188 122M156 130C170 128 182 132 190 140M184 92C196 88 206 92 214 100';

export default compose({
  title: 'The tin soldier falls',
  seed: 9104,
  washes: [
    { c: PAL.ochre, o: 0.28, d: house },
    { c: PAL.grey, o: 0.18, d: house },
    { c: PAL.slate, o: 0.55, d: win },
    { c: PAL.rose, o: 0.8, d: curtain },
    { c: PAL.sky, o: 0.55, d: casement },
    { c: PAL.ochre, o: 0.7, d: sill },
    { c: PAL.grey, o: 0.6, d: street },
    { c: PAL.slate, o: 0.45, d: 'M368 0L380 0L380 238L368 238Z' },
  ],
  lines: [win, sill, casement, curtain, kerb, pipe],
  fine: [pane, bricks, stones, whoosh, hatch(20, 290, 380, 292, 9, 6, 160, 4)],
  parts: [place(soldier({ look: 0 }), 'translate(196 96) rotate(150) scale(1)')],
});
