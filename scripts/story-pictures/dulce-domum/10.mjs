import { transformPath, zed } from "../lib.mjs";
import {
  MOLE_PILLOW,
  PILLOW,
  at,
  bed,
  compose,
  embers,
  moleHead,
  moleRoom,
  place,
  rug,
} from "./characters.mjs";

// Dulce Domum, 10: goodnight, Mole End. The Mole lies snug in his very own little bed, in his very
// own room, the patchwork quilt pulled up to his chin, smiling in his sleep (zzz). The room is dark
// now; only the last of the fire still glows in the grate, its light dancing on the walls.
const BT = "translate(156 268) scale(1.62)";
const FT = "translate(334 252) scale(0.58)";
const [hx, hy] = at(MOLE_PILLOW[0] + 2, MOLE_PILLOW[1] - 9, BT);

export default compose({
  title: "Goodnight, Mole End",
  seed: 9610,
  parts: [
    moleRoom({
      fy: 252,
      dark: 0.8,
      holes:
        transformPath(PILLOW, BT) +
        transformPath("M-16 0L-16 -134L84 -134L84 0Z", FT),
      pictures: [[262, 64]],
    }),
    place(embers(), FT),
    place(rug(120, 12, { outline: false }), "translate(190 282)"),
    place(bed(), BT),
    place(
      moleHead({ mood: "smile" }),
      `translate(${hx} ${hy}) rotate(-12) scale(1.8) translate(0 51)`,
    ),
    {
      once: [
        zed(hx + 30, hy - 40, 10) +
          zed(hx + 50, hy - 66, 13) +
          zed(hx + 76, hy - 98, 17),
      ],
    },
  ],
});
