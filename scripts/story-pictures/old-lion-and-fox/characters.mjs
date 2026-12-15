import { PAL, rng, transformPath } from '../lib.mjs';
import { at, compose, dot, place } from '../stone-soup/characters.mjs';
import { fox } from '../fox-and-cat/characters.mjs';

// The Old Lion and the Fox: the characters and the cave shared by the two pictures. The Lion is the
// lion of The Lion and the Mouse and The Lion and the Gnat (same mane, face, lying body and tail, in
// the same coordinates: lying on the ground at y = 255, his face at about x = 197), only grown old
// and pretending to be ill. The Fox is the red fox of The Fox and the Cat
// (../fox-and-cat/characters.mjs), facing right with her feet at y = 0. The build only draws files
// named <n>.mjs, so this file is not a picture.

export { at, compose, dot, place };

const f1 = (n) => Math.round(n * 10) / 10;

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

export const maneOut = mane(196, 150, 74, 70, 17, 0.22, 4);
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
// grey streaks in his old mane
const maneGrey = 'M150 104C160 96 172 92 182 94L178 104C168 104 160 108 154 114ZM236 112C244 124 248 138 246 150L238 146C238 134 234 124 228 118ZM142 176C148 188 156 196 166 202L160 208C150 200 142 190 138 180Z';

const face = 'M164 140C162 118 180 106 197 106C216 106 232 118 230 140C230 166 220 194 197 196C174 194 164 166 164 140Z';
const faceWash = 'M166 140C164 120 180 108 197 108C214 108 230 120 228 140C228 164 220 192 197 194C176 192 166 166 166 140Z';
const ears = 'M166 112C160 100 168 90 178 96M228 112C234 100 226 90 216 96';
const nose = 'M186 160C186 153 208 153 208 160C208 168 200 174 197 174C194 174 186 168 186 160Z';
// Old and "ill": sad brows raised in the middle, heavy drooping lids half over his eyes, bags under
// them, a sorry frown and drooping whiskers. But his eyes slide sideways: he is watching.
const eyes = 'M176 143C176 135 189 135 189 143C189 151 176 151 176 143ZM205 143C205 135 218 135 218 143C218 151 205 151 205 143Z';
const lids = 'M175.5 142.5C180 141 185 141 189.5 142.5M204.5 142.5C209 141 214 141 218.5 142.5';
const lowWhites = 'M176.5 142.6C181 141.4 184 141.4 188.5 142.6C188.5 149.5 176.5 149.5 176.5 142.6ZM205.5 142.6C210 141.4 213 141.4 217.5 142.6C217.5 149.5 205.5 149.5 205.5 142.6Z';
const sadBrows = 'M172 132Q180 123 190 122.5M222 132Q214 123 204 122.5';
const bags = 'M177 153q5.5 3 11 0M206 153q5.5 3 11 0';
const frown = 'M197 174L197 180M184 189Q190 181 197 180Q204 181 210 189';
const droopWhiskers = 'M178 176l-13 5M178 180l-11 9M216 176l13 5M216 180l11 9';
// a folded wet cloth laid on his brow, as if he had a fever
const cloth = 'M168 102C186 94 210 94 226 102L224 117C208 111 188 111 170 117Z';
const clothFolds = 'M169 110C187 103 208 103 225 110';
const grin = 'M197 174L197 179M182 182Q197 194 212 182';
const slyBrows = 'M171 126L189 131M223 126L205 131';

// The lying body, paws and tail, as in The Lion and the Mouse.
const body = 'M136 192C112 182 86 184 66 198C46 212 40 236 46 255M46 255L150 255';
const paws =
  'M150 255C146 244 150 232 162 230C176 230 182 240 180 255ZM196 255C194 242 200 232 212 232C226 232 230 244 228 255ZM158 248l0 7M166 247l0 8M206 248l0 7M214 247l0 8';
/** His two front paws as closed shapes (to keep them out of the cave's darkness). */
export const pawShapes = 'M150 255C146 244 150 232 162 230C176 230 182 240 180 255ZM196 255C194 242 200 232 212 232C226 232 230 244 228 255Z';
const tail = 'M48 232C24 228 14 208 24 192C28 186 36 186 38 192';
const tailTuft = 'M38 192C42 184 34 176 28 180C22 184 24 192 30 194Z';
const bodyWash =
  'M136 194C112 184 86 186 66 200C46 214 40 236 46 255L240 254C246 230 236 206 216 196C196 186 166 190 136 194ZM48 232C26 228 16 210 24 194C28 188 34 188 36 194L40 200C34 210 40 224 52 228Z';

/**
 * The old Lion lying on the ground, facing us. mood 'ill' (sad brows, drooping lids, frown: he
 * pretends to be poorly) or 'sly' (lids still heavy, but brows down and a sly grin). look: how far
 * his pupils slide to his right (towards x+). body: 'whole', or 'paws' (only his head and front paws,
 * the rest of him hidden in the dark of his cave).
 */
export function lion({ mood = 'ill', look = 3, body: shown = 'whole' } = {}) {
  const ill = mood === 'ill';
  const head = {
    lines: [maneOut, face, ears, eyes, nose, lids, cloth],
    fine: [maneCurls, ill ? sadBrows : slyBrows, bags, ill ? frown : grin, droopWhiskers, clothFolds],
    washes: [
      { c: PAL.terracotta, o: 0.7, d: maneOut },
      { c: PAL.grey, o: 0.55, d: maneGrey },
      { c: PAL.ochre, o: 0.7, d: faceWash },
      { c: PAL.terracotta, o: 0.75, d: nose },
      { c: PAL.terracotta, o: 0.3, d: 'M176 142C176 136 189 136 189 142ZM205 142C205 136 218 136 218 142Z' },
    ],
    whites: [lowWhites, cloth],
    fills: [dot(182.5 + look, 145.6, 2.5), dot(211.5 + look, 145.6, 2.5)],
    glints: [dot(181.8 + look, 145, 0.8), dot(210.8 + look, 145, 0.8)],
  };
  if (shown === 'paws') {
    return {
      ...head,
      lines: [paws, ...head.lines],
      washes: [{ c: PAL.ochre, o: 0.7, d: pawShapes }, ...head.washes],
    };
  }
  return {
    lines: [body, tail, tailTuft, paws, ...head.lines],
    fine: head.fine,
    washes: [{ c: PAL.ochre, o: 0.55, d: bodyWash }, { c: PAL.terracotta, o: 0.75, d: tailTuft }, ...head.washes],
    whites: head.whites,
    fills: head.fills,
    glints: head.glints,
  };
}

// ---------------------------------------------------------------------------------------------
// The Fox, from The Fox and the Cat, with her eye open and a brow raised (curious, careful). look:
// 'ahead' (as drawn there) or 'down' (her head bent down about the neck to look at the ground).
const NECK = [33, -92];

export function vixen({ look = 'ahead' } = {}) {
  const fx = fox({ worried: true });
  if (look === 'ahead') return fx;
  const turn = (d) => transformPath(d, `rotate(60 ${NECK[0]} ${NECK[1]})`);
  const [fHead, fEars] = fx.lines.slice(8, 10);
  const headWash = `${fHead}${fEars}Z`;
  const bodyWash = fx.washes[0].d.replace(headWash, '');
  const dark = fx.washes[2].d;
  const sock = dark.indexOf('M-49 -18');
  const innerEars = dark.slice(0, sock);
  const socks = dark.slice(sock);
  return {
    lines: [...fx.lines.slice(0, 8), turn(fHead), turn(fEars)],
    fine: [...fx.fine.slice(0, 4).map(turn), ...fx.fine.slice(4)],
    washes: [
      { ...fx.washes[0], d: bodyWash + turn(headWash) },
      fx.washes[1],
      { ...fx.washes[2], d: turn(innerEars) + socks },
      { ...fx.washes[3], d: turn(fx.washes[3].d) },
    ],
    whites: [fx.whites[0], fx.whites[1], ...fx.whites.slice(2).map(turn)],
    // the pupil slid down to the bottom of her eye: she is looking at the ground
    fills: [turn(fx.fills[0]), turn(dot(50, -102.6, 2))],
    glints: [],
  };
}
