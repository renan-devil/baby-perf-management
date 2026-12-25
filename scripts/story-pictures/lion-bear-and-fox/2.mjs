import { tufts, zed } from '../lib.mjs';
import { bear, cheese, compose, fox, ground, lion, place, tree } from './characters.mjs';

// The Lion, the Bear and the Fox, 2: the Lion and the Bear have tugged all morning and now sit
// slumped in the grass, too tired to move a paw: eyes shut, tongues out, puffing. The little red Fox trots away to the
// right with the cheese in his mouth, his tail up like a flag. "Thank you very much!"
const L = 'translate(62 256) rotate(-10) scale(1.15)';
const B = 'translate(190 256) rotate(10) scale(-1.2 1.2)';
const F = 'translate(306 252) scale(0.75)';
const C = 'translate(368 172)';
// puffs over the tired pair, and speed lines behind the Fox
const puffs = 'M100 126q6 -8 12 0M114 114q6 -8 12 0M138 128q6 -8 12 0M152 116q6 -8 12 0';
const speed = 'M238 196l-12 0M240 210l-14 0M236 224l-10 0';

export default compose({
  title: 'The Fox trots away with the cheese',
  seed: 9612,
  parts: [
    place(tree(150, 46), 'translate(-6 252)'),
    ground(),
    place(bear({ mood: 'tired' }), B),
    place(lion({ mood: 'tired' }), L),
    place(fox(), F),
    place(cheese(14), C),
    { fine: [puffs, speed, zed(122, 84, 11), tufts([[24, 256], [200, 256], [330, 254]], 10, 8)] },
  ],
});
