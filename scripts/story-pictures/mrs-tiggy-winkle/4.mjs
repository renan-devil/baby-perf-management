import { PAL, hatch, rays } from '../lib.mjs';
import { at, compose, lucie, LUCIE_POSES, place, teacup, tiggy, TIGGY_ARMS } from './characters.mjs';

// The Tale of Mrs. Tiggy-winkle, 4: when the ironing is done, Lucie and Mrs. Tiggy-winkle sit on
// little stools on either side of the bright fire, drinking tea from little cups and looking
// sideways at each other.
const floor = 'M0 262C120 259 280 264 400 261';

// The fireplace: a stone chimney-breast with a mantelpiece, a round opening, and the fire inside
const breast = 'M162 262L162 128M238 128L238 262';
const mantel = 'M150 128L250 128L250 118L150 118Z';
const opening = 'M176 262L176 196C176 176 224 176 224 196L224 262';
const openingFill = `${opening}Z`;
const stones = 'M162 150L176 150M224 150L238 150M162 176L174 176M226 176L238 176M162 212L176 212M224 212L238 212M162 240L176 240M224 240L238 240M200 128L200 150M190 150L190 172M212 150L212 172';
const flames = 'M184 258C178 242 186 232 190 220C194 232 198 228 198 212C206 226 214 232 212 220C220 234 222 248 216 258Z';
const flamesIn = 'M192 258C188 248 194 242 196 234C200 242 204 240 206 232C210 242 212 250 208 258Z';
const logs = 'M180 262L220 252M180 252L222 262';
const glow = rays(200, 236, 34, 44, 7, 4, 200);

// A round teapot on the mantelpiece
const teapot = 'M187 117C183 104 190 96 200 96C210 96 217 104 213 117Z';
const teapotBits = 'M212 108L222 98M188 104C180 102 180 114 187 114M194 96C194 90 206 90 206 96M200 90l0 -3';

// Two little three-legged stools
const stool = (x, y, w) => `M${x - w} ${y}L${x + w} ${y}M${x - w + 3} ${y}L${x - w - 1} 262M${x + w - 3} ${y}L${x + w + 1} 262M${x} ${y}L${x} 262`;
const L = 'translate(96 262) scale(1.5)';
const T = 'translate(312 250) scale(-1.6 1.6)';

// The cups sit in their hands
const lucieHand = at(L, ...LUCIE_POSES.sit.arms[1].at(-1).slice(0, 2));
const tiggyHand = at(T, ...TIGGY_ARMS.cup[1].at(-1).slice(0, 2));

export default compose({
  title: 'Lucie and Mrs. Tiggy-winkle drink tea by the fire',
  seed: 144,
  washes: [
    { c: PAL.ochre, o: 0.3, d: `${floor}L400 300L0 300Z` },
    { c: PAL.grey, o: 0.45, d: `M162 262L162 128L238 128L238 262Z${openingFill}`, rule: 'evenodd' },
    { c: PAL.terracotta, o: 0.55, d: mantel },
    { c: PAL.sky, o: 0.7, d: teapot },
    { c: PAL.slate, o: 0.55, d: openingFill },
    { c: PAL.ochre, o: 0.9, d: flames },
    { c: PAL.red, o: 0.7, d: flamesIn },
    { c: PAL.terracotta, o: 0.8, d: 'M180 262L220 252L222 256L182 266ZM180 252L222 262L220 266L178 256Z' },
    { c: PAL.ochre, o: 0.6, d: 'M72 232L120 232L119 237L73 237ZM284 250L340 250L339 255L285 255Z' },
  ],
  lines: [floor, breast, mantel, opening, teapot, stool(96, 232, 24), stool(312, 250, 28)],
  fine: [teapotBits, stones, flames, flamesIn, logs, glow, hatch(20, 280, 380, 282, 12, 7, 165, 4)],
  parts: [
    place(lucie({ pose: 'sit' }), L),
    place(teacup(), `translate(${lucieHand[0] - 2} ${lucieHand[1] + 4})`),
    place(tiggy({ arms: 'cup' }), T),
    place(teacup(), `translate(${tiggyHand[0] + 2} ${tiggyHand[1] + 4}) scale(-1 1)`),
  ],
});
