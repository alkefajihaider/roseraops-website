// The geometry of the site's roses, as SVG markup.

const TONES = {
  rose: { deep: '#8E3F4A', mid: '#CF8C8F', edge: '#F3D3D0', line: '#A85A60' },
  blush: { deep: '#C4797C', mid: '#EBC0BD', edge: '#FCEDE9', line: '#C98B8B' },
  gold: { deep: '#A9783A', mid: '#E0B878', edge: '#F9E9C8', line: '#B98B4C' },
  clay: { deep: '#6E2A37', mid: '#B4606A', edge: '#E2A9A8', line: '#8A3E49' },
};

// Outer to inner. Each ring is a set of overlapping petals.
export const RINGS = [
  { n: 7, r: 100, w: 62, turn: 0 },
  { n: 6, r: 82, w: 54, turn: 24 },
  { n: 6, r: 66, w: 43, turn: 52 },
  { n: 5, r: 51, w: 36, turn: 10 },
  { n: 5, r: 38, w: 27, turn: 44 },
  { n: 4, r: 26, w: 20, turn: 20 },
];

const f = (n) => Number(n.toFixed(1));
const wobble = (i, k) => Math.sin(i * 12.9 + k * 78.2);

const petal = (r, w, lean) =>
  `M0 0C${f(-w * 0.75)} ${f(-r * 0.2)} ${f(-w * 1.05)} ${f(-r * 0.86)} ${f(-w * 0.34)} ${f(-r * 0.97)}` +
  `C${f(-w * 0.12)} ${f(-r * 1.03)} ${f(lean)} ${f(-r * 0.93)} ${f(w * 0.16)} ${f(-r)}` +
  `C${f(w * 0.95)} ${f(-r * 0.98)} ${f(w * 0.82)} ${f(-r * 0.22)} 0 0Z`;

let ids = 0;

/** A rose seen from above, radius 100 when open. `bloom` runs from 1 (bud) to 4 (open). */
export function rose(tone, bloom = 4, id = `g${ids++}`) {
  const c = TONES[tone];
  const rings = RINGS.slice(4 - bloom);
  const outer = rings[0].r;

  const defs = rings
    .map(
      (ring, k) =>
        `<radialGradient id="${id}-${k}" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="${ring.r}">` +
        `<stop offset=".3" stop-color="${c.deep}"/><stop offset=".68" stop-color="${c.mid}"/>` +
        `<stop offset="1" stop-color="${c.edge}"/></radialGradient>`,
    )
    .join('');

  const sepals =
    bloom < 4
      ? [14, 86, 158, 230, 302]
          .map(
            (a) =>
              `<path transform="rotate(${a})" d="M-17 ${-outer * 0.6}C-20 ${-outer} -7 ${-outer - 12} 0 ${-outer - 30} 7 ${-outer - 12} 20 ${-outer} 17 ${-outer * 0.6}Z" fill="#7FA48C" stroke="#2F6F5E" stroke-width=".8"/>`,
          )
          .join('')
      : '';

  const petals = rings
    .map((ring, k) => {
      const group = Array.from({ length: ring.n }, (_, i) => {
        const r = ring.r * (1 + wobble(i, k) * 0.035);
        const turn = ring.turn + (360 / ring.n) * i + wobble(i + 3, k) * 5;
        const shade = k ? `<path d="${petal(r * 1.03, ring.w * 1.07, 3)}" fill="${c.deep}" opacity=".16"/>` : '';
        return (
          `<g transform="rotate(${f(turn)})">${shade}<path d="${petal(r, ring.w, wobble(i, k + 5) * 4)}" ` +
          `fill="url(#${id}-${k})" stroke="${c.line}" stroke-opacity=".45" stroke-width=".7"/></g>`
        );
      }).join('');
      return `<g class="ring ring-${k}">${group}</g>`;
    })
    .join('');

  const heart =
    `<g fill="none" stroke="${c.edge}" stroke-width="1.5" stroke-linecap="round" opacity=".85">` +
    '<path d="M-10 3C-11-8 3-14 10-6 15 2 7 12-2 10"/><path d="M-5 2C-5-5 4-7 6-1 7 4 1 6-2 4"/></g>';

  return `<defs>${defs}</defs>${sepals}${petals}${heart}`;
}

export const place = (art, x, y, scale, turn = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">${art}</g>`;

export function leaf(x, y, turn, size, pale = false) {
  const [dark, light] = pale ? ['#AFC7B5', '#C6D8CA'] : ['#6F9A83', '#8DB29C'];
  return place(
    `<path d="M0 0C-24-20-26-58 0-88 26-58 24-20 0 0Z" fill="${dark}"/>` +
      `<path d="M0 0C24-20 26-58 0-88Z" fill="${light}"/>` +
      '<path d="M0 4V-80M0-18l-13-12M0-18l13-12M0-38l-14-12M0-38l14-12M0-57l-10-9M0-57l10-9" ' +
      'stroke="#2F6F5E" stroke-opacity=".5" fill="none" stroke-linecap="round"/>',
    x,
    y,
    size,
    turn,
  );
}

export const stem = (d, width = 3.5) =>
  `<path d="${d}" fill="none" stroke="#2F6F5E" stroke-width="${width}" stroke-linecap="round"/>`;
