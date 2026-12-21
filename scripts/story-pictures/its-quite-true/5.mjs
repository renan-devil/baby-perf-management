import { PAL, hatch, tufts } from "../lib.mjs";
import { compose, duck, hen, place, sound } from "./characters.mjs";

// It's Quite True!, 5: back at the henhouse, the duck gossips with his bill wide open (sound marks),
// and the little white hen and her brown hen friend listen with their beaks wide open in shock, eyes
// wide, little shock marks over their heads.
const [DX, DY, DS] = [64, 236, 1.62];
const ground =
  "M14 230C110 224 220 228 300 224C340 222 370 225 390 224L392 280C300 288 100 288 12 282Z";

export default compose({
  title: "The hens hear the duck’s story",
  seed: 5527,
  washes: [
    { c: PAL.green, o: 0.45, d: ground },
    {
      c: PAL.ochre,
      o: 0.28,
      d: "M176 244C220 234 330 232 384 240C394 256 384 272 330 276C270 280 206 278 180 270C166 262 166 250 176 244Z",
    },
  ],
  lines: ["M14 230C40 229 60 228 80 228"],
  fine: [
    hatch(20, 268, 380, 270, 10, 6, 160, 5),
    tufts(
      [
        [16, 232],
        [140, 236],
        [390, 226],
        [196, 270],
      ],
      9,
      6,
    ),
  ],
  parts: [
    place(
      duck({ kind: "drake", mood: "gossip" }),
      `translate(${DX} ${DY}) scale(${DS})`,
    ),
    { once: [sound(DX + 47 * DS, DY - 53 * DS, -8, 5, 17, 32)] },
    place(
      hen({ mood: "shock", color: { body: PAL.ochre, wing: PAL.terracotta } }),
      "translate(334 236) scale(-1.3 1.3)",
    ),
    place(hen({ mood: "shock" }), "translate(218 246) scale(-1.42 1.42)"),
  ],
});
