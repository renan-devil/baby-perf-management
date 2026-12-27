import { PAL, hatch } from '../lib.mjs';
import { BADGER_ARMS, MOLE_ARMS, badger, compose, dot, flame, glow, merge, moleScarf, moleSit, oval, place, ratSit } from './characters.mjs';

// The Wild Wood, 10: safe at last in Badger's big warm kitchen. Badger, the Mole and the Rat sit
// round the table, with bowls of hot supper steaming in front of them (yum, yum), the fire crackling
// in the fireplace (crackle, crackle), hams hanging from the beam and plates shining on the shelf.
const MT = 'translate(84 244) scale(1.5)';
const BT = 'translate(196 276) scale(1.25)';
const RT = 'translate(298 247) scale(1.3)';

// the table, seen from the front: its top, its front edge and its legs
const top = 'M24 226L344 226L356 246L12 246Z';
const edge = 'M12 246L356 246L356 256L12 256Z';
const legs = 'M24 256L24 296M344 256L344 296';
// a bowl of hot soup in front of each of them, a loaf and a jug
const bowl = (x) => `M${x - 20} 232C${x - 18} 248 ${x + 18} 248 ${x + 20} 232Z`;
const soup = (x) => oval(x, 232, 20, 4);
const steam = (x) => `M${x - 8} 224q-3 -5 0 -9q3 -4 0 -8M${x + 8} 224q-3 -5 0 -9q3 -4 0 -8M${x} 222q-3 -5 0 -9`;
const bowls = [84, 196, 298];
const loaf = 'M128 238C128 228 160 228 160 238Z';
const jug = 'M238 240L236 222C236 218 252 218 252 222L250 240ZM252 224C258 224 258 234 251 234';

// the hams hanging from the beam, and the shelf of shining plates
const beam = 'M-10 24L410 24L410 38L-10 38Z';
const ham = (x, y) => `M${x} ${y}C${x + 12} ${y + 4} ${x + 16} ${y + 26} ${x + 10} ${y + 38}C${x + 6} ${y + 46} ${x - 6} ${y + 46} ${x - 10} ${y + 38}C${x - 16} ${y + 26} ${x - 12} ${y + 4} ${x} ${y}Z`;
const hams = ham(140, 52) + ham(250, 48);
const strings = 'M140 38L140 48M250 38L250 44';
const bones = oval(140, 50, 3.4, 3) + oval(250, 46, 3.4, 3);
const shelf = 'M0 114L56 114';
const plates = dot(12, 100, 12) + dot(40, 100, 12);

// the fireplace on the right, with its big fire
const surround = 'M334 264L334 130L410 130';
const mantel = 'M326 118L410 118L410 130L326 130Z';
const opening = 'M350 264L350 176C350 158 410 158 410 176L410 264Z';
const fire = 'M356 258C350 238 360 222 368 214C368 228 376 230 378 222C380 206 388 196 396 188C394 204 404 212 404 226C406 240 404 250 400 258Z';
const floor = 'M0 264C100 262 300 266 400 264';

export default compose({
  title: 'Supper at Badger’s',
  seed: 9410,
  washes: [
    { c: PAL.ochre, o: 0.32, d: 'M-10 -10L410 -10L410 264L-10 264Z' },
    { c: PAL.terracotta, o: 0.4, d: `${floor}L410 310L-10 310Z` },
    { c: PAL.terracotta, o: 0.65, d: beam },
    { c: PAL.slate, o: 0.2, d: beam },
    { c: PAL.terracotta, o: 0.75, d: hams },
    { c: PAL.rose, o: 0.5, d: hams },
    { c: PAL.sky, o: 0.55, d: plates },
    { c: PAL.grey, o: 0.6, d: `${surround}L410 264L334 264Z${mantel}` },
    { c: PAL.ink, o: 0.75, d: opening + fire, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.9, d: fire },
    { c: PAL.red, o: 0.55, d: fire },
    ...glow(380, 220, 120, 0.3),
  ],
  whites: bones,
  after: [
    { c: PAL.terracotta, o: 0.7, d: top + edge },
    { c: PAL.ochre, o: 0.45, d: top },
    { c: PAL.terracotta, o: 0.6, d: legs.replace(/M(\d+) 256L\d+ 296/g, (m, x) => `M${x - 4} 256L${+x + 4} 256L${+x + 4} 296L${x - 4} 296Z`) },
    { c: PAL.sky, o: 0.8, d: bowls.map(bowl).join('') },
    { c: PAL.ochre, o: 0.9, d: bowls.map(soup).join('') },
    { c: PAL.ochre, o: 0.85, d: loaf },
    { c: PAL.terracotta, o: 0.4, d: loaf },
    { c: PAL.green, o: 0.6, d: jug },
  ],
  lines: [floor, beam, surround, mantel, opening, top, edge, legs, ...bowls.map(steam)],
  fine: [
    hams,
    strings,
    bones,
    'M132 70q8 4 16 0M242 66q8 4 16 0',
    shelf,
    plates,
    dot(12, 100, 6),
    dot(40, 100, 6),
    fire,
    flame(380, 250, 22),
    'M368 200l-3 -8M390 180l3 -8',
    ...bowls.map(bowl),
    ...bowls.map(soup),
    loaf,
    'M136 232l3 -4M144 231l3 -4M152 232l3 -4',
    jug,
    hatch(30, 290, 380, 292, 6, 6, 168, 101),
  ],
  parts: [
    place(merge(moleSit({ mood: 'happy', look: 1, arms: MOLE_ARMS.carry, feet: false }), moleScarf()), MT),
    place(badger({ mood: 'happy', arms: BADGER_ARMS.table, upper: true }), BT),
    place(ratSit({ mood: 'smile', feet: false }), RT),
  ],
});
