import { PAL, tufts } from "../lib.mjs";
import { compose, dove, owl, place, sound } from "./characters.mjs";

// It's Quite True!, 3: in the night, Father Owl flies straight to the dovecote next door and, wings
// spread, hoots the news ("Too-whoo!": sound marks from his open beak) to the two round grey doves,
// who sit at the little round door of their dovecote with wide eyes and fluffed-up feathers.
const sky =
  "M30 80C40 30 120 16 200 18C290 20 372 34 376 100C382 160 370 220 330 250C250 272 110 268 56 246C24 228 22 130 30 80Z";
const moon = "M86 40C72 44 68 64 82 72C72 76 58 66 60 54C62 42 74 36 86 40Z";
// the dovecote: a little wooden house on a pole
const house = "M214 90L300 30L388 90L382 94L382 198L220 198L220 94Z";
const roof = "M206 94L300 22L396 94L384 100L300 38L218 100Z";
const door = "M287 146C287 126 309 126 309 146L309 162L287 162Z";
const ledge = "M208 162L394 162L394 171L208 171Z";
const pole = "M294 198L292 284M307 198L308 284";
const planks = "M222 184L380 184M270 72L330 72";
const OT = "translate(98 190) rotate(4) scale(1.32)";

export default compose({
  title: "Father Owl hoots the news to the doves",
  seed: 3301,
  washes: [
    { c: PAL.slate, o: 0.3, d: sky + house, rule: "evenodd" },
    { c: PAL.sky, o: 0.16, d: sky + house, rule: "evenodd" },
    { c: PAL.grey, o: 0.12, d: house },
    { c: PAL.terracotta, o: 0.75, d: roof },
    { c: PAL.ochre, o: 0.6, d: `${ledge}M293 198L307 198L308 284L292 284Z` },
    { c: PAL.terracotta, o: 0.4, d: ledge },
    {
      c: PAL.green,
      o: 0.4,
      d: "M240 282C280 276 330 276 370 282C350 292 260 292 240 282Z",
    },
  ],
  whites: moon,
  lines: [house, roof, door, ledge, pole],
  fine: [
    planks,
    moon,
    "M150 60l0 8M146 64l8 0M196 40l0 6M193 43l6 0M366 30l0 8M362 34l8 0M48 170l0 6M45 173l6 0",
    tufts(
      [
        [256, 282],
        [340, 282],
      ],
      8,
      4,
    ),
  ],
  parts: [
    { fills: [door] },
    place(
      owl({
        who: "father",
        eyes: "wide",
        look: [1.2, 0.3],
        beak: "hoot",
        wings: "spread",
      }),
      OT,
    ),
    { once: [sound(140, 136, 4, 14, 36, 30)] },
    place(dove({ mood: "shock" }), "translate(244 162) scale(-1.5 1.5)"),
    place(dove({ mood: "shock" }), "translate(344 162) scale(-1.5 1.5)"),
  ],
});
