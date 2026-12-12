import { PAL, hatch } from "../lib.mjs";
import { arm, compose, dot, limb, oval, place } from "./1.mjs";

// The Three Sillies, 4: the second silly. At the inn, a man in his nightshirt and nightcap takes a
// run and jumps, hop!, feet first at the trousers he has hung on the chest of drawers, trying to
// land in both legs at once. He is drawn here from the side, facing right, in mid-air.

// ---------------------------------------------------------------------------------------------
// The man in mid-air: leaning back, both bare legs stuck straight out in front of him, one arm
// flung up behind him, the other reaching forward, his long nightcap flying out behind.
const head = oval(162, 104, 14, 15);
const nose = "M175 99C181 98 187 103 186 107C185 111 180 111 176 109";
const ear = "M154 102C150 102 150 110 154 111";
const hair = "M150 98C144 100 142 108 146 114C148 110 150 106 152 104Z";
const cap =
  "M150 98C146 84 158 76 172 82C178 85 178 90 176 94C166 90 158 92 150 98Z";
const capTail =
  "M150 98C140 92 130 90 120 96C114 100 110 98 108 94C116 86 130 80 150 82";
const capFill =
  "M150 98C146 84 158 76 172 82C178 85 178 90 176 94C166 90 158 92 150 98ZM150 98C140 92 130 90 120 96C114 100 110 98 108 94C116 86 130 80 150 82Z";
const pompom = dot(104, 94, 6);
const capStripes = "M157 80l3 12M165 79l1 11M130 85l4 9M140 83l2 10";

const shirt =
  "M156 120C144 126 138 146 142 168C144 180 150 188 160 192C168 190 176 194 184 190C192 192 200 186 212 186C216 178 212 170 204 166C196 150 186 130 170 119Z";
const shirtStripes =
  "M150 128C146 146 148 166 154 186M162 124C158 144 160 166 168 190M176 128C176 150 182 170 192 188M188 142C192 158 198 172 206 182";
const stripeFill =
  "M148 128C144 146 146 166 152 186L156 186C150 166 148 146 152 128ZM160 124C156 144 158 166 166 190L170 190C162 166 160 144 164 124ZM174 128C174 150 180 170 190 188L194 188C184 170 178 150 178 128ZM186 142C190 158 196 172 204 182L208 182C200 172 194 158 190 142Z";
const legs = [
  limb([
    [192, 184, 12],
    [228, 176, 10],
    [258, 168, 9],
  ]),
  limb([
    [204, 178, 12],
    [236, 168, 10],
    [264, 160, 9],
  ]),
];
const feet =
  "M256 162C264 156 274 158 276 164C270 168 262 172 256 172ZM262 154C270 148 280 150 282 156C276 160 268 164 262 164Z";
const arms = [
  arm(
    [
      [156, 128, 10],
      [140, 112, 9],
      [124, 96, 8],
    ],
    PAL.sky,
    0.25,
    5,
  ),
  arm(
    [
      [170, 128, 10],
      [190, 120, 9],
      [208, 110, 8],
    ],
    PAL.sky,
    0.25,
    5,
  ),
];
// determined: eye fixed on the trousers, tongue poking out of the corner of his mouth
const mouth = "M168 116q5 2 9 -1";
const tongue = "M176 115C180 115 182 119 179 121C177 122 175 119 175 116Z";

// he is drawn here at (162, 104) for his head, then lifted up and made a little bigger
const MAN_T = "translate(-70 -59) scale(1.2)";
const man = {
  lines: [
    head,
    nose,
    hair,
    cap,
    capTail,
    pompom,
    shirt,
    ...legs,
    ...arms.flatMap((a) => a.lines),
  ],
  fine: [
    ear,
    capStripes,
    shirtStripes,
    feet,
    mouth,
    tongue,
    "M163 95l9 -3",
    "M154 112c-2 3 -1 6 2 7",
    "M160 120l8 6l6 -6",
    ...arms.flatMap((a) => a.fine),
  ],
  washes: [
    { c: PAL.rose, o: 0.45, d: head },
    { c: PAL.rose, o: 0.75, d: `${nose}Z` },
    { c: PAL.grey, o: 0.9, d: hair },
    { c: PAL.rose, o: 0.7, d: dot(166, 110, 3) },
    { c: PAL.sky, o: 0.85, d: capFill },
    { c: PAL.red, o: 0.85, d: pompom },
    { c: PAL.sky, o: 0.7, d: stripeFill },
    { c: PAL.rose, o: 0.5, d: `${legs.join("Z")}Z${feet}` },
    { c: PAL.red, o: 0.8, d: tongue },
    ...arms.flatMap((a) => a.washes),
  ],
  fills: [dot(170, 101, 2)],
  glints: [dot(169.4, 100.3, 0.6)],
};

// ---------------------------------------------------------------------------------------------
// The chest of drawers, with the trousers hung over its top by their waistband, legs dangling.
const chest =
  "M270 150L384 150L384 276L270 276ZM264 144L390 144L390 150L264 150Z";
// its outline, broken where the trousers hang in front of it
const chestLines =
  "M270 150L270 276L384 276L384 150M264 150L264 144L289 144M345 144L390 144L390 150L346 150M290 150L264 150";
const drawers =
  [162, 196, 204, 236, 244, 270]
    .map((y) => `M278 ${y}L288 ${y}M348 ${y}L376 ${y}`)
    .join("") +
  "M278 162L278 196M376 162L376 196M278 204L278 236M376 204L376 236M278 244L278 270M376 244L376 270";
const knobs = [dot(362, 179, 3), dot(362, 220, 3), dot(362, 257, 3)];
const trousers =
  "M290 140C300 136 330 136 344 140L346 158C348 190 348 220 346 248L322 248L318 176L314 248L290 248C288 220 288 190 290 158Z";
const waistband =
  "M290 140C300 136 330 136 344 140L344 152C330 148 300 148 290 152Z";
const trouserMarks = "M318 152L318 176M296 238l14 0M324 238l16 0";
const patch = "M326 200L338 199L339 212L327 213Z";

// ---------------------------------------------------------------------------------------------
// The scene: a bare inn room, the end of the bed on the left, the jump's dotted path from where he
// took off.
const floor = "M0 262C40 261 60 262 76 262M120 262C180 261 230 262 268 261";
const bed =
  "M0 196L58 196C66 196 70 202 70 210L70 286M0 222L70 222M60 286L60 230";
const quilt = "M0 196L58 196C66 196 70 202 70 210L70 222L0 222Z";
const path = "M70 270C80 210 104 176 132 166";
const puffs =
  "M68 280c-6 -2 -10 -6 -10 -10M80 280c4 -3 6 -8 4 -12M62 286l-10 0";
const shadow = oval(196, 286, 50, 5);

export default compose({
  title: "The man and his trousers",
  seed: 9104,
  washes: [
    { c: PAL.grey, o: 0.3, d: "M0 262L400 261L400 300L0 300Z" },
    { c: PAL.ochre, o: 0.18, d: "M0 262L400 261L400 300L0 300Z" },
    { c: PAL.rose, o: 0.75, d: quilt },
    { c: PAL.terracotta, o: 0.6, d: "M0 222L70 222L70 286L0 286Z" },
    // the chest's wash leaves a hole where the trousers hang, so they keep their own colour
    { c: PAL.ochre, o: 0.6, d: chest + trousers, rule: "evenodd" },
    { c: PAL.terracotta, o: 0.3, d: chest + trousers, rule: "evenodd" },
    { c: PAL.slate, o: 0.25, d: shadow },
    { c: PAL.sky, o: 0.9, d: trousers },
    { c: PAL.slate, o: 0.45, d: trousers },
    { c: PAL.slate, o: 0.4, d: waistband },
    { c: PAL.ochre, o: 0.9, d: patch },
  ],
  lines: [floor, bed, chestLines, trousers],
  fine: [
    drawers,
    ...knobs,
    waistband,
    trouserMarks,
    patch,
    puffs,
    "M8 204c8 -2 16 -2 24 0M30 212c8 -2 16 -2 24 0",
    // whoosh lines behind him
    "M34 116l-22 4M40 136l-28 6M30 96l-20 0",
    hatch(80, 294, 260, 295, 6, 6, 165, 9),
  ],
  once: `<path d="${path}" stroke-dasharray="2 7"/>`,
  parts: [place(man, MAN_T)],
});
