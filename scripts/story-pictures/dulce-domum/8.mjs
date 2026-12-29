import { PAL, hatch, tufts } from "../lib.mjs";
import {
  LAMP_TOP,
  at,
  compose,
  dot,
  fieldMouse,
  flakeField,
  glow,
  moleDoor,
  nightSky,
  note,
  place,
  stars,
} from "./characters.mjs";

// Dulce Domum, 8: shuffle, shuffle: a row of little field-mice in red woolly scarves stand in the
// snow outside Mole End's open door, stamping their feet to keep warm, and sing in thin, sweet little
// voices ("Villagers all, this frosty tide…"). The first one, Tommy, holds the lantern up high.
// The field-mice are the mice of Belling the Cat, turned to face the door.
const LT = "translate(150 280) scale(-1.3 1.3)";
const [lx, ly] = at(LAMP_TOP[0], LAMP_TOP[1] + 18, LT);
const DT = "translate(14 262) scale(1.05)";
const mice = [
  [150, "fawn", "down", true],
  [222, "brown", "hold", false],
  [292, "grey", "clap", false],
  [356, "fawn", "hold", false],
];

const bankTop = "M-10 150C20 146 50 154 70 176C80 190 84 214 88 262";
const bank = `${bankTop}L-10 262Z`;
const ground = "M-10 262C100 258 300 266 410 260";
const sky =
  "M-10 -10L410 -10L410 260L88 262C84 214 80 190 70 176C50 154 20 146 -10 150Z";

export default compose({
  title: "The carol singers",
  seed: 9608,
  washes: [
    ...nightSky(sky + dot(lx, ly, 22)),
    { c: PAL.green, o: 0.7, d: bank },
    { c: PAL.slate, o: 0.35, d: bank },
    { c: PAL.sky, o: 0.25, d: `${ground}L410 310L-10 310Z` },
    { c: PAL.ochre, o: 0.4, d: "M-10 262L40 262L90 304L-10 304Z" },
    ...glow(lx, ly, 56, 0.4),
  ],
  whites:
    "M-10 150C20 146 50 154 70 176C76 184 80 196 82 206L76 204C72 190 64 178 52 170C34 160 14 158 -10 160Z",
  lines: [bankTop, ground],
  fine: [
    tufts(
      [
        [60, 190],
        [76, 240],
      ],
      11,
      6,
    ),
    hatch(20, 294, 380, 296, 6, 5, 168, 68),
  ],
  parts: [
    stars([
      [40, 40, 4],
      [150, 24, 3],
      [330, 30, 5],
      [110, 90, 3],
    ]),
    place(moleDoor({ open: true, lamp: false }), DT),
    ...mice
      .slice()
      .reverse()
      .map(([x, coat, arms, lamp]) =>
        place(
          fieldMouse({ coat, arms, mood: "wow", lamp, tail: x === 356 }),
          `translate(${x} 280) scale(-1.3 1.3)`,
        ),
      ),
    note(196, 96, 1.1, -10),
    note(260, 70, 1.2, 8),
    note(324, 98, 1.1, -6),
    note(376, 62, 1, 10),
    flakeField(100, 4, 400, 50, 10, 78),
  ],
});
