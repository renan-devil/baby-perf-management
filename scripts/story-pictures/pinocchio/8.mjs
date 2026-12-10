import { PAL, hatch, zed } from '../lib.mjs';
import { compose, dot, geppetto, oval, pinocchio, place } from './characters.mjs';

// Pinocchio, 8: by moonlight, while the Terrible Dogfish sleeps with its huge mouth wide open,
// Pinocchio swims out into the sea with Geppetto on his back, holding on tight to his shoulders.
// Only their tops show above the waves; everything below the water line is clipped away.
const sea = 'M0 222C30 216 60 228 90 222C120 216 150 228 180 222C210 216 240 228 270 222C300 216 330 228 360 222C380 218 392 222 400 222';
const seaBelow = `${sea}L400 300L0 300Z`;
const above = 'M-20 -20L420 -20L420 222L400 222C392 222 380 218 360 222C330 228 300 216 270 222C240 228 210 216 180 222C150 228 120 216 90 222C60 228 30 216 0 222L-20 222Z';
const ripples = 'M236 234q12 6 24 2M270 244q24 6 48 0M340 236q12 4 24 0M376 216q8 -6 16 -2M384 224q6 -2 12 2M232 222q-6 -6 -2 -12M226 228q-8 -2 -10 -8';
const waves = 'M20 246q14 -6 28 0M90 258q14 -6 28 0M200 272q14 -6 28 0M40 284q14 -6 28 0M150 240q14 -6 28 0M260 284q14 -6 28 0';

// the moon and its shine on the water
const moon = oval(350, 46, 22, 22);
const shine = 'M330 249l36 0M338 263l22 0M326 277l44 0';
const stars = [[40, 30], [120, 18], [236, 30], [290, 60], [388, 110]];

// ---- the Terrible Dogfish, asleep, its huge mouth open (facing right) ----
const fishBody = 'M-20 78C40 54 120 50 176 70C204 80 220 98 220 114L162 144L218 194C208 214 176 228 134 232C70 238 20 232 -20 222Z';
const mouth = 'M220 114L162 144L218 194C214 170 216 140 220 114Z';
const teeth =
  'M216 120L206 128L212 118ZM206 128L194 134L200 124ZM194 134L182 139L188 130ZM214 188L204 182L210 192ZM204 182L192 172L198 180ZM190 172L178 160L184 170Z';
const fin = 'M62 60C72 34 92 24 114 26C104 36 100 48 102 58Z';
const tailFin = 'M-20 120L-6 136L-20 152';
const gills = 'M128 92q-10 34 0 72M114 94q-10 32 0 68M100 96q-10 30 0 64';
const eye = 'M168 92q8 6 16 0';
const fish = {
  lines: [fishBody, fin],
  fine: [mouth, teeth, gills, eye, tailFin, 'M40 160q40 16 90 14', zed(178, 62, 8), zed(194, 42, 11), zed(214, 18, 14)],
  washes: [
    { c: PAL.slate, o: 0.75, d: `${fishBody}${fin}` },
    { c: PAL.grey, o: 0.6, d: 'M30 170C70 186 130 186 170 176L210 196C190 220 140 230 90 230C50 230 20 224 -20 220Z' },
    { c: PAL.ink, o: 0.55, d: mouth },
  ],
  whites: [teeth],
};

// the swimmers, placed so that the waterline crosses Pinocchio's jacket and Geppetto's waistcoat
const swimmers = compose({
  title: '',
  parts: [
    place(
      geppetto({
        mood: 'happy',
        look: 1,
        upper: true,
        arms: [
          [[-17, -94, 9], [-2, -84, 8], [14, -74, 7.5], [21, -70, 7.5]],
          [[17, -94, 9], [26, -80, 8], [30, -68, 7.5], [30, -62, 7.5]],
        ],
      }),
      'translate(270 285) scale(1.25)',
    ),
    place(
      pinocchio({
        mood: 'talk',
        look: 1,
        upper: true,
        arms: [
          [[-11, -63, 5.2], [-18, -52, 4.2], [-22, -42, 4.2]],
          [[11, -63, 5.2], [26, -62, 4.2], [40, -56, 4.2]],
        ],
      }),
      'translate(318 299) scale(1.6)',
    ),
    place(fish, 'translate(-6 36) scale(0.86)'),
  ],
});

const scene = compose({
  title: 'Swimming away by moonlight',
  seed: 708,
  washes: [
    { c: PAL.slate, o: 0.32, d: `${above}${moon}`, rule: 'evenodd' },
    { c: PAL.ochre, o: 0.6, d: moon },
    { c: PAL.sky, o: 0.75, d: seaBelow },
    { c: PAL.slate, o: 0.35, d: seaBelow },
  ],
  whites: 'M330 247L366 247L366 251L330 251ZM338 261L360 261L360 265L338 265ZM326 275L370 275L370 279L326 279Z',
  lines: [sea],
  fine: [moon, waves, ripples, shine, stars.map(([x, y]) => `M${x - 4} ${y}l8 0M${x} ${y - 4}l0 8`).join(''), hatch(0, 296, 400, 296, 12, 5, 170, 8)],
});

const clip = (tags) => `<g clip-path="url(#above8)">${tags}</g>`;
export default {
  ...scene,
  washes: [...scene.washes.slice(0, 4), ...swimmers.washes, ...scene.washes.slice(4)],
  whites: [scene.whites, swimmers.whites].filter(Boolean).join(''),
  lines: scene.lines + clip(swimmers.lines),
  fine: scene.fine + clip(swimmers.fine),
  fills: swimmers.fills,
  glints: swimmers.glints + stars.map(([x, y]) => `<path d="${dot(x, y, 1)}"/>`).join(''),
  defsExtra: `<clipPath id="above8"><path d="${above}"/></clipPath>`,
};
