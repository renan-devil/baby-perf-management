import { PAL } from '../lib.mjs';
import { compose, goody, place, timmyFace, tree } from './characters.mjs';

// The Tale of Timmy Tiptoes, 4: Goody, standing on a branch of the old tree, peeps into the little
// round woodpecker hole, and finds Timmy's round face inside: he has grown too fat to get out.
const TREE = 'translate(292 334) scale(1.3)';
const HOLE_AT = [-20, -150];
const HOLE_R = 26;
// Timmy's face fills the hole, looking out at Goody (head centred on the hole)
const IN_HOLE = `translate(${HOLE_AT[0] - 1} ${HOLE_AT[1] + 1}) scale(-1.25 1.25) translate(-11 61)`;
const FACE = `${TREE} ${IN_HOLE}`;
const GOODY = 'translate(186 212) scale(1.3)';

const face = timmyFace('wow');
const faceCut = place({ lines: [`${face.lines[0]}${face.lines[1]}Z${face.lines[2]}Z`] }, IN_HOLE).lines[0];

// a branch reaching out to the left of the trunk, under Goody's feet
const branch = 'M226 206C180 206 120 210 40 214C30 215 24 220 30 224C80 224 160 222 226 222';
const twig = 'M110 211C100 200 92 192 80 188M80 188c-4 -4-10 -4-12 0M92 196c-6 -6-12 -6-14 -2';
const branchWash = 'M226 206C180 206 120 210 40 214C30 215 24 220 30 224C80 224 160 222 226 222Z';
// little marks of surprise around Goody's head
const surprise = 'M188 112l-4 -10M200 108l0 -11M212 112l4 -9';

// the whole scene, drawn a little closer
const VIEW = 'translate(-58 -36) scale(1.2)';

export default compose({
  title: 'Goody peeps into the little round hole',
  seed: 9204,
  parts: [
    place(
      {
        lines: [branch],
        fine: [twig, surprise],
        washes: [
          { c: PAL.grey, o: 0.5, d: branchWash },
          { c: PAL.ochre, o: 0.4, d: branchWash },
          { c: PAL.ochre, o: 0.35, d: 'M68 188C72 180 84 178 90 184C86 190 76 192 68 188Z' },
        ],
      },
      VIEW,
    ),
    place(tree({ branches: false, holeR: HOLE_R, holeAt: HOLE_AT, cut: faceCut }), `${VIEW} ${TREE}`),
    place(face, `${VIEW} ${FACE}`),
    place(goody({ mood: 'wow', arms: 'forward', tail: 'full', head: 6 }), `${VIEW} ${GOODY}`),
  ],
});
