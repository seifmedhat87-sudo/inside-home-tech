import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const devices = [
  { slug: 'fridge', en: 'No-Frost Refrigerator', accent: '#38bdf8', kind: 'box' },
  { slug: 'washer', en: 'Front-Load Washer', accent: '#22d3ee', kind: 'drum' },
  { slug: 'ac', en: 'Split Air Conditioner', accent: '#67e8f9', kind: 'split' },
];

const W = 1200;
const H = 630;

function art(kind, accent) {
  if (kind === 'drum') {
    return `<circle cx="760" cy="315" r="170" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="2"/>
    <circle cx="760" cy="315" r="120" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="6 8"/>
    <circle cx="760" cy="315" r="40" fill="none" stroke="${accent}" stroke-opacity="0.7" stroke-width="2"/>
    <path d="M600 145 H920 M600 485 H920" stroke="${accent}" stroke-opacity="0.3" stroke-width="2"/>`;
  }
  if (kind === 'split') {
    return `<rect x="560" y="180" width="380" height="90" rx="14" fill="none" stroke="${accent}" stroke-opacity="0.6" stroke-width="2"/>
    <path d="M580 300 H920 M620 330 H880 M660 360 H840" stroke="${accent}" stroke-opacity="0.3" stroke-width="2"/>
    <rect x="640" y="400" width="220" height="130" rx="10" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="2"/>
    <circle cx="750" cy="465" r="45" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="2"/>`;
  }
  return `<rect x="620" y="130" width="290" height="400" rx="12" fill="none" stroke="${accent}" stroke-opacity="0.6" stroke-width="2"/>
  <path d="M620 250 H910" stroke="${accent}" stroke-opacity="0.4" stroke-width="1.5"/>
  <rect x="650" y="165" width="230" height="60" rx="6" fill="none" stroke="${accent}" stroke-opacity="0.3" stroke-width="1.5"/>
  <circle cx="742" cy="380" r="46" fill="none" stroke="${accent}" stroke-opacity="0.5" stroke-width="2"/>
  <path d="M742 334 V426 M696 380 H788" stroke="${accent}" stroke-opacity="0.25" stroke-width="1.5"/>`;
}

function svg({ en, accent, kind, title = 'INSIDE HOME TECH', sub = 'Discover what happens inside your appliances' }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#080c14"/><stop offset="55%" stop-color="#05070c"/><stop offset="100%" stop-color="#0a1220"/>
    </linearGradient>
    <radialGradient id="glow" cx="72%" cy="30%" r="55%">
      <stop offset="0%" stop-color="${accent}" stop-opacity="0.22"/><stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0 H0 V48" fill="none" stroke="#94a3b8" stroke-opacity="0.07" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  ${art(kind, accent)}
  <text x="80" y="250" font-family="Helvetica, Arial, sans-serif" font-size="30" letter-spacing="8" fill="#e8ecf4" fill-opacity="0.92">${title}</text>
  <text x="80" y="330" font-family="Helvetica, Arial, sans-serif" font-size="46" font-weight="bold" fill="#ffffff">${en}</text>
  <text x="80" y="380" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="#94a3b8">${sub}</text>
  <rect x="80" y="430" width="120" height="3" fill="${accent}"/>
  <text x="80" y="490" font-family="Helvetica, Arial, sans-serif" font-size="18" letter-spacing="3" fill="${accent}">INTERACTIVE 3D</text>
  <text x="80" y="540" font-family="Helvetica, Arial, sans-serif" font-size="16" fill="#64748b">seifmedhat87-sudo.github.io/inside-home-tech</text>
</svg>`;
}

await mkdir('public/og', { recursive: true });
await sharp(Buffer.from(svg({ en: 'Open the machine. Watch the energy move.', kind: 'box', accent: '#2f7bff' }))).png().toFile('public/og/cover.png');
for (const d of devices) {
  await sharp(Buffer.from(svg({ en: d.en, accent: d.accent, kind: d.kind }))).png().toFile(`public/og/${d.slug}-poster.png`);
}
console.log('og images written');
