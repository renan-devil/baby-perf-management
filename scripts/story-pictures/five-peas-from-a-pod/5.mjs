import { PAL } from '../lib.mjs';
import { CRACK, atticWindow, compose, gretel, place, plant, sun } from './characters.mjs';

// Five Peas from a Pod, 5 (the happy ending): the little girl is well again! She stands at the open
// attic window in the warm sunshine, her cheeks rosy, and sniffs and kisses the pretty pink-and-white
// flower on her pea plant: "Thank you, little pea!"
const W = 'translate(150 200) scale(1.5)';
const FLOOR = 282;
const floor = `M0 ${FLOOR}C120 ${FLOOR - 3} 280 ${FLOOR - 3} 400 ${FLOOR}`;
const floorWash = `${floor}L400 300L0 300Z`;
const beam = 'M0 22L150 0M270 0L400 24';
const beamWash = 'M0 22L150 0L0 0ZM270 0L400 24L400 0Z';
// the warm sunshine streaming in through the window
const light = 'M216 36L400 112L400 282L234 212Z';
// her arm reaches up to hold the flower close
const cup = [[-13, -60, 7], [-22, -56, 6.5], [-30, -62, 6]];
const heart = (x, y, s) => `M${x} ${y}C${x - 6 * s} ${y - 7 * s} ${x - 12 * s} ${y + 1 * s} ${x} ${y + 9 * s}C${x + 12 * s} ${y + 1 * s} ${x + 6 * s} ${y - 7 * s} ${x} ${y}Z`;
const love = heart(232, 104, 0.9) + heart(250, 88, 0.6);

export default compose({
  title: 'Well again',
  seed: 575,
  washes: [
    { c: PAL.ochre, o: 0.3, d: beamWash },
    { c: PAL.ochre, o: 0.35, d: floorWash },
    { c: PAL.ochre, o: 0.12, d: light },
    { c: PAL.rose, o: 0.9, d: love },
  ],
  lines: [beam, floor],
  fine: [love],
  parts: [
    place(atticWindow({ open: true }), W),
    place(sun(11), `${W} translate(-18 -80)`),
    place(plant({ h: 96, flowerAt: [34, -33], flowerScale: 1.15 }), `${W} translate(${CRACK[0]} ${CRACK[1]})`),
    place(gretel({ mood: 'shut', tilt: -16, arms: [cup, [[13, -60, 7], [16, -50, 6.5], [17, -40, 6]]] }), `translate(270 ${FLOOR}) scale(1.6)`),
  ],
});
