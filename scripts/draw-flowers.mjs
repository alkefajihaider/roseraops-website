// Draws the site's roses as SVG files in public/flowers.
// Run `npm run flowers` after changing a shape or color in lib/rose.mjs.
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { leaf, place, rose, stem } from '../lib/rose.mjs';

const OUT = fileURLToPath(new URL('../public/flowers/', import.meta.url));

function save(name, box, body) {
  writeFileSync(`${OUT}${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${body}</svg>\n`);
}

mkdirSync(OUT, { recursive: true });

for (const n of [1, 2, 3, 4]) save(`bloom-${n}`, '-116 -116 232 232', rose('rose', n));

save('bud', '-84 -84 168 168', rose('rose', 1));

save(
  'bouquet',
  '0 0 640 640',
  stem('M330 300C250 390 170 420 70 432') +
    stem('M330 300C330 420 300 500 236 578') +
    stem('M400 260C470 170 480 110 470 52') +
    leaf(250, 380, -118, 1.35) +
    leaf(200, 410, -20, 1, true) +
    leaf(150, 424, -150, 0.8) +
    leaf(316, 440, 118, 1.3, true) +
    leaf(300, 490, -105, 1.05) +
    leaf(262, 545, 95, 0.9) +
    leaf(462, 150, -58, 1.15) +
    leaf(472, 110, 62, 1, true) +
    leaf(190, 230, -62, 1.4, true) +
    leaf(540, 400, 108, 1.05) +
    leaf(520, 470, 150, 1.3, true) +
    leaf(230, 160, -28, 1.25) +
    place(rose('rose', 1), 66, 432, 0.6) +
    place(rose('blush', 2), 470, 50, 0.6) +
    place(rose('clay', 2), 232, 582, 0.58) +
    place(rose('blush'), 470, 396, 1.18, 30) +
    place(rose('rose'), 312, 250, 1.72) +
    place(rose('clay'), 372, 508, 0.8, 70),
);
