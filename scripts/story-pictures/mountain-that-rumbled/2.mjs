import { PAL, hatch, paths, transformPath, tufts } from '../lib.mjs';
import { bobble, creases, hat, hatBrim, mountain, mountainWash, shakes, wool } from './1.mjs';

// The Mountain That Rumbled, 2: the animals wait in a row at its foot, wide-eyed (a rabbit, the old owl
// on a stump, a goat), looking up at the rumbling mountain, where a small crack is opening at its base.

// The cover's mountain, smaller and further back, its foot at y 200, so the animals stand in front of it.
const M = 'translate(204 200) scale(0.75) translate(-204 -254)';
// Its foot, broken where the animals stand in front.
const back = 'M0 201C40 199 70 201 100 200M100 200C160 198 240 202 296 200M348 200C370 199 386 201 400 200';

// The crack at the foot of the mountain (this picture's coordinates).
const crack = 'M196 200L200 190L195 182L201 173L198 166';
const crackDark = 'M196 200L200 190L195 182L201 173L198 166L203 172L199 182L205 190L211 200Z';
const crumbs = 'M214 203c2-3 5-3 6 0M186 204c2-3 5-3 6 0M222 198c1-2 4-2 4 0';
const crackShakes = 'M184 174l-8-4M182 184l-9-1M216 174l8-4M218 184l9-1';

// Foreground ground.
const front = 'M0 284C80 282 160 286 240 284C310 282 360 285 400 283';

// The rabbit, sitting, facing right and looking up.
const rBody = 'M62 282C52 262 58 236 80 230C100 226 114 240 116 260C118 274 112 282 104 282Z';
const rHead = 'M96 232C88 216 98 200 114 200C130 200 138 214 132 228C128 236 116 240 104 238Z';
const rEars = 'M108 204C100 182 100 162 108 156C116 158 118 180 114 202M120 202C124 180 132 164 140 164C146 170 138 188 126 206';
const rEarsIn = 'M108 196C106 182 106 170 109 164M124 196C128 184 133 176 137 172';
const rPaw = 'M108 270C114 276 120 280 124 283L104 283';
const rTail = 'M62 268C52 266 50 254 60 252';
const rFace = 'M132 222c2 1 4 1 5 0M131 226l10-2M131 229l10 2M122 230q4 3 8 0';
const rEye = 'M114 214C114 205 128 205 128 214C128 223 114 223 114 214Z';

// The old owl on a stump, big round eyes.
const stump = 'M144 284L148 262L182 262L186 284M148 262C156 266 174 266 182 262';
const oBody = 'M146 260C136 238 140 212 164 208C188 212 192 238 182 260C176 266 152 266 146 260Z';
const oTufts = 'M148 218L144 204L156 212M180 218L184 204L172 212';
const oWings = 'M146 236C150 246 152 254 156 260M182 236C178 246 176 254 172 260';
const oChest = 'M157 246l3 3l3-3M166 246l3 3l3-3M161 253l3 3l3-3';
const oBrows = 'M148 216C152 213 158 213 162 216M166 216C170 213 176 213 180 216';
const oEyes = 'M148 225C148 216 162 216 162 225C162 234 148 234 148 225ZM166 225C166 216 180 216 180 225C180 234 166 234 166 225Z';
const oBeak = 'M161 230L164 238L167 230Z';
const oFeet = 'M156 262l-2 4M160 262l0 4M168 262l0 4M172 262l2 4';

// The goat (head drawn up high, then lowered onto a short neck with G), facing left towards the mountain, head up.
const gBody = 'M310 236C330 228 360 228 376 236C386 244 384 258 372 262C352 266 326 266 314 260C304 254 304 242 310 236Z';
const gLegs = 'M318 262L316 284M328 264L330 284M362 264L360 284M372 260L376 284';
const gNeck = 'M312 242C306 236 304 230 307 222M325 233C321 228 320 222 321 216';
const gHead = 'M300 210C290 206 284 196 286 188C290 180 302 178 312 182C320 186 322 196 316 204C312 210 306 212 300 210Z';
const gHorns = 'M306 182C302 168 310 156 322 158M312 184C314 172 324 166 334 170';
const gEar = 'M316 192C324 192 330 196 332 202';
const gBeard = 'M292 204L290 218L298 208';
const gTail = 'M380 238l8-8';
const gEye = 'M295 192C295 185 305 185 305 192C305 199 295 199 295 192Z';
const GB = 'translate(350 284) scale(0.92) translate(-346 -284)';
const G = `${GB} translate(6 14)`;
// The goat's pupil, looking up at the mountain.
const [EX, EY] = transformPath('M298 190', G).split(' ').slice(1).map(Number);
// The rabbit sits a little to the left of where she was drawn.
const R = 'translate(-44 0)';
const gFace = 'M287 194l3 1';

export default {
  title: 'The animals wait at the foot of the mountain',
  seed: 74,
  washes: [
    { c: PAL.slate, o: 0.55, d: transformPath(mountainWash, M) },
    { c: PAL.grey, o: 0.5, d: transformPath('M120 158C142 128 164 100 184 86L204 96C190 140 170 200 160 254L34 254C64 236 92 196 120 158Z', M) },
    { c: PAL.rose, o: 0.7, d: transformPath(bobble, M) },
    { c: PAL.sky, o: 0.35, d: transformPath('M158 98C180 108 208 108 228 102C240 104 248 96 244 88L240 92C220 98 190 100 160 92Z', M) },
    { c: PAL.green, o: 0.45, d: 'M0 200C60 198 140 202 204 200C280 198 340 202 400 200L400 292C300 296 100 296 0 292Z' },
    { c: PAL.grey, o: 0.75, d: transformPath(rBody + rHead + 'M108 204C100 182 100 162 108 156C116 158 118 180 114 202ZM120 202C124 180 132 164 140 164C146 170 138 188 126 206Z', R) },
    { c: PAL.rose, o: 0.6, d: transformPath('M108 196C106 182 106 170 109 164L112 170C112 182 112 190 111 198ZM124 196C128 184 133 176 137 172L136 178C132 186 128 192 126 198ZM133 222c1-2 4-2 4 0Z', R) },
    { c: PAL.ochre, o: 0.65, d: 'M144 284L148 262L182 262L186 284Z' },
    { c: PAL.terracotta, o: 0.6, d: oBody },
    { c: PAL.ochre, o: 0.7, d: 'M152 240C156 232 172 232 176 240C178 252 170 260 164 260C158 260 150 252 152 240Z' + oBeak },
    { c: PAL.ochre, o: 0.45, d: transformPath(gBody + 'M312 242C306 236 304 230 307 222L321 216C320 222 321 228 325 233Z', GB) + transformPath(gHead, G) },
    { c: PAL.grey, o: 0.6, d: transformPath('M306 182C302 168 310 156 322 158L320 162C312 162 308 170 310 182ZM312 184C314 172 324 166 334 170L332 174C324 172 318 176 316 186Z', G) },
  ],
  whites: transformPath(hat, M) + transformPath(rEye, R) + oEyes + transformPath(gEye, G),
  lines:
    paths([mountain, hat, bobble], M) +
    paths([back, crack, front, stump, oBody, oTufts, oEyes]) +
    paths([rBody, rHead, rEars, rPaw, rTail], R) +
    paths([gBody, gLegs, gNeck, gTail], GB) +
    paths([gHead, gHorns, gBeard], G),
  fine:
    paths([creases, hatBrim, wool, shakes], M) +
    paths([crumbs, crackShakes, oWings, oChest, oBrows, oBeak, oFeet, tufts([[30, 284], [210, 286], [250, 284], [396, 284], [20, 200], [240, 200]], 9, 5)]) +
    paths([rEarsIn, rFace, rEye], R) +
    paths([gEar, gEye, gFace], G),
  fills: `<path d="${crackDark}"/><circle cx="78" cy="211" r="3.6"/><circle cx="156" cy="222" r="3.4"/><circle cx="174" cy="222" r="3.4"/><circle cx="${EX}" cy="${EY}" r="2.5"/>`,
  glints: `<circle cx="77" cy="209.8" r="1"/><circle cx="155" cy="221" r="1"/><circle cx="173" cy="221" r="1"/><circle cx="${EX - 0.8}" cy="${EY - 0.8}" r="0.8"/>`,
};
