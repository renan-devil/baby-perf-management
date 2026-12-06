import { PAL, hatch, rng } from '../lib.mjs';
import { compose, dot, gnat, place } from './characters.mjs';

// The Lion and the Gnat, 1 (cover): a big, cross Lion lies in the long grass, glaring at the tiny
// Gnat, who buzzes at his nose with a cheeky grin, leaving a loop-the-loop trail behind him. The lion
// is the one from The Lion and the Mouse (same mane, face, body and tail, same place), only cross.
const f1 = (n) => Math.round(n * 10) / 10;
const GNAT = 'translate(245 161) scale(-1.35 1.35)';

/** A shaggy mane: a closed loop of curly bumps around (cx, cy) (as in The Lion and the Mouse). */
function mane(cx, cy, rx, ry, n, bump, seed) {
  const r = rng(seed);
  const pt = (a, k) => [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const [x, y] = pt(a, 1 + (r() - 0.5) * 0.08);
    if (i === 0) d += `M${f1(x)} ${f1(y)}`;
    else {
      const am = ((i - 0.5) / n) * Math.PI * 2;
      const [qx, qy] = pt(am, 1 + bump * (0.8 + r() * 0.5));
      d += `Q${f1(qx)} ${f1(qy)} ${f1(x)} ${f1(y)}`;
    }
  }
  return d + 'Z';
}

const maneOut = mane(196, 150, 74, 70, 17, 0.22, 4);
const maneCurls = (() => {
  const r = rng(9);
  let d = '';
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2 + 0.2;
    const x = 196 + Math.cos(a) * 56;
    const y = 150 + Math.sin(a) * 53;
    const s = 5 + r() * 3;
    d += `M${f1(x)} ${f1(y)}q${f1(Math.cos(a) * s - Math.sin(a) * s)} ${f1(Math.sin(a) * s + Math.cos(a) * s)} ${f1(Math.cos(a) * s * 1.6)} ${f1(Math.sin(a) * s * 1.6)}`;
  }
  return d;
})();

const face = 'M164 140C162 118 180 106 197 106C216 106 232 118 230 140C230 166 220 194 197 196C174 194 164 166 164 140Z';
const faceWash = 'M166 140C164 120 180 108 197 108C214 108 230 120 228 140C228 164 220 192 197 194C176 192 166 166 166 140Z';
const ears = 'M166 112C160 100 168 90 178 96M228 112C234 100 226 90 216 96';
// Cross: brows pulled down hard towards the nose, a wrinkle over it, and a snarl showing two fangs.
const brows = 'M169 128L190 137M225 128L204 137';
const wrinkles = 'M191 148q6 -3 12 0';
const eyes = 'M176 143C176 135 189 135 189 143C189 151 176 151 176 143ZM205 143C205 135 218 135 218 143C218 151 205 151 205 143Z';
const eyeWhites = 'M177 143C177 136 188 136 188 143C188 150 177 150 177 143ZM206 143C206 136 217 136 217 143C217 150 206 150 206 143Z';
const nose = 'M186 160C186 153 208 153 208 160C208 168 200 174 197 174C194 174 186 168 186 160Z';
const mouth = 'M197 174L197 180M181 190C186 181 208 181 213 190C206 186 188 186 181 190Z';
const fangs = 'M186 186L188.5 192L191 185.5M203 185.5L205.5 192L208 186';
const whiskers = 'M178 176l-12-2M178 181l-12 3M216 176l12-2M216 181l12 3';

// The lying body, paws and tail, as in The Lion and the Mouse; the tail end flicks crossly.
const body = 'M136 192C112 182 86 184 66 198C46 212 40 236 46 255M46 255L150 255';
const paws =
  'M150 255C146 244 150 232 162 230C176 230 182 240 180 255ZM196 255C194 242 200 232 212 232C226 232 230 244 228 255ZM158 248l0 7M166 247l0 8M206 248l0 7M214 247l0 8';
const tail = 'M48 232C24 228 14 208 24 192C28 186 36 186 38 192';
const tailTuft = 'M38 192C42 184 34 176 28 180C22 184 24 192 30 194Z';
const flick = 'M18 178l-6 -5M24 172l-2 -7M14 188l-7 -1';

// The Gnat's loop-the-loop trail behind him, and little buzz marks round his wings.
const trail = 'M277 161C302 152 310 128 300 118C290 108 276 120 286 132C296 144 322 134 334 114C344 98 360 92 378 98';
const buzz = 'M276 124q5 -2 7 3M282 116q5 -2 7 3M240 120q-5 -1 -6 -6M232 128q-5 0 -7 -5';

// Long grass all along the ground, standing up in front of the lion.
const grass = (() => {
  const r = rng(17);
  let d = '';
  for (let x = 4; x < 396; x += 11 + r() * 8) {
    // a clump of two or three blades, leaning out from one root
    const n = 2 + Math.floor(r() * 2);
    for (let i = 0; i < n; i++) {
      const h = 22 + r() * 34;
      const lean = (i - (n - 1) / 2) * 14 + (r() - 0.5) * 10;
      d += `M${f1(x + i * 2)} 274Q${f1(x + i * 2 + lean * 0.15)} ${f1(274 - h * 0.65)} ${f1(x + i * 2 + lean)} ${f1(274 - h)}`;
    }
  }
  return d;
})();
const grassWash = 'M0 236C40 228 60 240 100 232C150 224 200 238 250 230C300 224 350 236 400 228L400 300L0 300Z';

export default compose({
  title: 'The Lion and the Gnat',
  seed: 71,
  washes: [
    { c: PAL.ochre, o: 0.55, d: 'M136 194C112 184 86 186 66 200C46 214 40 236 46 255L240 254C246 230 236 206 216 196C196 186 166 190 136 194ZM48 232C26 228 16 210 24 194C28 188 34 188 36 194L40 200C34 210 40 224 52 228Z' },
    { c: PAL.terracotta, o: 0.7, d: maneOut },
    { c: PAL.ochre, o: 0.7, d: faceWash },
    { c: PAL.terracotta, o: 0.75, d: tailTuft + nose },
    { c: PAL.red, o: 0.65, d: 'M183 189C188 183 206 183 211 189C204 187 190 187 183 189Z' },
    { c: PAL.green, o: 0.5, d: grassWash },
  ],
  whites: eyeWhites + 'M186 186L188.5 192L191 185.5ZM203 185.5L205.5 192L208 186Z',
  lines: [body, tail, tailTuft, maneOut, face, ears, eyes, nose, mouth, paws],
  fine: [
    maneCurls,
    brows,
    wrinkles,
    fangs,
    whiskers,
    flick,
    buzz,
    grass,
    hatch(30, 290, 370, 290, 14, 6, 160, 3),
  ],
  once: `<path d="${trail}" stroke-width="1.2" stroke-dasharray="3 4"/>`,
  fills: `<path d="${dot(186, 146, 3.2) + dot(214, 146, 3.2)}"/>`,
  glints: `<path d="${dot(185, 144.8, 1) + dot(213, 144.8, 1)}"/>`,
  parts: [place(gnat({ mood: 'cheeky' }), GNAT)],
});
