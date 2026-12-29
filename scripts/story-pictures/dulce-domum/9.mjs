import { hatch } from "../lib.mjs";
import {
  MOLE_ARMS,
  apples,
  breadPlate,
  compose,
  fieldMouse,
  fireplace,
  merge,
  moleRoom,
  moleScarf,
  moleSit,
  place,
  ratSit,
  rug,
  sausagePlate,
  teacup,
} from "./characters.mjs";

// Dulce Domum, 9: Mole End is full of warmth and chatter. The fire blazes (crackle, crackle), and
// round it on the rug sit the Mole, the Rat and the field-mice in their red scarves, each with a cup
// of warm spiced apple juice, with plates of sausages, bread and apples all about (yum, yum).
const MT = "translate(54 270) scale(1.55)";
const RT = "translate(348 272) scale(1.42)";

// the Rat holds his cup in both paws
const ratArms = [
  [
    [-14, -55, 6.5],
    [-19, -42, 6],
    [-6, -36, 5.5],
  ],
  [
    [14, -55, 6.5],
    [19, -42, 6],
    [6, -36, 5.5],
  ],
];
const cupMouse = (coat, t, side) =>
  place(
    merge(
      fieldMouse({ coat, pose: "sit", arms: "down", mood: "happy" }),
      place(teacup({ steam: true }), "translate(20 -17) scale(1.25)"),
    ),
    `${t} scale(${side} 1)`,
  );

export default compose({
  title: "Round the fire",
  seed: 9609,
  fine: [hatch(20, 292, 380, 294, 6, 6, 168, 69)],
  parts: [
    moleRoom({
      fy: 222,
      pictures: [
        [86, 70],
        [320, 74],
      ],
    }),
    place(fireplace({ w: 60 }), "translate(176 222) scale(0.8)"),
    place(rug(190, 26, { outline: false }), "translate(200 268)"),
    cupMouse("fawn", "translate(146 234) scale(0.7)", 1),
    place(
      merge(
        moleSit({ mood: "smile", arms: MOLE_ARMS.carry }),
        moleScarf(),
        place(teacup({ steam: true }), "translate(0 -24) scale(1.1)"),
      ),
      MT,
    ),
    place(
      merge(
        ratSit({ mood: "smile", arms: ratArms }),
        place(teacup({ steam: true }), "translate(0 -34) scale(1.1)"),
      ),
      RT,
    ),
    cupMouse("brown", "translate(112 284) scale(0.9)", 1),
    cupMouse("grey", "translate(284 284) scale(0.9)", -1),
    place(sausagePlate(), "translate(200 284)"),
    place(breadPlate(), "translate(232 258) scale(0.75)"),
    place(
      apples([
        [-8, 0],
        [6, 1, "g"],
        [-1, -8],
      ]),
      "translate(170 260)",
    ),
  ],
});
