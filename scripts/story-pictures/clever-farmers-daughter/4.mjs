import { PAL, hatch, rays, tufts } from '../lib.mjs';
import { DONKEY_TAIL, at, compose, daughterHead, donkey, dot, netBundle, place } from './characters.mjs';

// The Clever Farmer's Daughter, 4: wrapped in a fishing net from her toes to her chin (not dressed
// and not undressed), the daughter is pulled along like a sledge by the donkey (not riding and not
// walking), and the donkey walks in the deep groove the cart wheels make, along the track (not on
// the road and not off the road).
const grass = 'M0 300L0 150C100 148 300 152 400 149L400 300Z';
const track = 'M0 166C100 165 300 167 400 165L400 252C300 253 100 251 0 252Z';
const rut = 'M0 186C100 185 300 187 400 185L400 222C300 224 100 222 0 223Z';
const rutEdge = 'M0 223C100 222 300 224 400 222';

const DT = 'translate(276 218) scale(1.12)';
const NT = 'translate(88 195) rotate(-7)';
const A = 66;
const B = 23;
const [tx, ty] = at(...DONKEY_TAIL, DT);
const [rx, ry] = at(A - 6, -B + 14, NT);
const rope = `M${rx} ${ry}C${rx + 20} ${ry + 12} ${tx - 14} ${ty + 16} ${tx} ${ty}`;
// "swish, swish": the net sliding along the groove
const swish = 'M16 186l-12 -1M14 196l-12 0M16 210l-12 1';

export default compose({
  title: 'Not riding and not walking',
  seed: 4104,
  washes: [
    { c: PAL.green, o: 0.4, d: grass },
    { c: PAL.ochre, o: 0.45, d: track },
    { c: PAL.terracotta, o: 0.32, d: rut },
    { c: PAL.ochre, o: 0.8, d: dot(70, 62, 18) },
  ],
  lines: [rutEdge, dot(70, 62, 18)],
  fine: [
    hatch(10, 232, 390, 232, 16, 6, 100, 6),
    'M0 166C20 166 40 165 60 166M340 166C360 165 380 166 400 166M0 252C100 251 300 253 400 251',
    tufts([[16, 150], [130, 149], [380, 149], [40, 268], [200, 270], [350, 268]], 9, 5),
    swish,
    rays(70, 62, 26, 38, 11, 4),
    rope,
  ],
  parts: [
    place(netBundle(A, B), NT),
    place(daughterHead({ mood: 'happy', plaits: false }), `${NT} translate(${A + 12} ${-16}) rotate(14) scale(1.45)`),
    place(donkey({ legs: 'walk' }), DT),
  ],
});
