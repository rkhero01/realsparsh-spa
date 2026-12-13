import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const rootDir = process.cwd();
const brandDir = path.join(rootDir, 'public', 'brand');
const publicDir = path.join(rootDir, 'public');

const COLORS = {
  espresso: '#211B19',
  gold: '#B18A59',
  goldLight: '#C9A472',
  ivory: '#EDE4D8',
  taupe: '#A99B8B',
  white: '#FFFFFF',
};

/**
 * Architectural minimal lotus mark — bespoke geometry for RealSparsh Spa.
 * Clean symmetrical petals with refined proportions that scale cleanly from 16px to 1024px.
 */
function lotusMarkPaths(color, strokeWidth = 1.65) {
  return `
    <!-- Center rising lotus petal -->
    <path d="M50 14 C44.5 27, 42.5 41, 50 56 C57.5 41, 55.5 27, 50 14 Z"
          fill="${color}" fill-opacity="0.14" stroke="${color}" stroke-width="${strokeWidth}" stroke-linejoin="round" />
    <!-- Inner center vein -->
    <path d="M50 22 L50 53" stroke="${color}" stroke-width="${strokeWidth * 0.72}" stroke-linecap="round" opacity="0.7" />
    <!-- Left inner petal -->
    <path d="M48 56 C36 47, 30 34, 33 22 C41 29, 46 41, 48 56 Z"
          fill="${color}" fill-opacity="0.09" stroke="${color}" stroke-width="${strokeWidth}" stroke-linejoin="round" />
    <!-- Right inner petal -->
    <path d="M52 56 C64 47, 70 34, 67 22 C59 29, 54 41, 52 56 Z"
          fill="${color}" fill-opacity="0.09" stroke="${color}" stroke-width="${strokeWidth}" stroke-linejoin="round" />
    <!-- Left outer sweeping petal -->
    <path d="M46 57 C31 55, 19 46, 17 34 C27 37, 37 45, 46 57 Z"
          fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linejoin="round" />
    <!-- Right outer sweeping petal -->
    <path d="M54 57 C69 55, 81 46, 83 34 C73 37, 63 45, 54 57 Z"
          fill="none" stroke="${color}" stroke-width="${strokeWidth}" stroke-linejoin="round" />
    <!-- Subtle horizon water ripple arc -->
    <path d="M24 64 Q50 71 76 64" fill="none" stroke="${color}" stroke-width="${strokeWidth * 0.85}" stroke-linecap="round" />
    <path d="M35 70 Q50 74.5 65 70" fill="none" stroke="${color}" stroke-width="${strokeWidth * 0.65}" stroke-linecap="round" opacity="0.75" />
    <!-- Delicate golden dew point above center petal -->
    <circle cx="50" cy="8.5" r="2" fill="${color}" />
  `;
}

function buildHorizontalLogo({ markColor, wordmarkColor, subColor, accentColor }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 92" width="420" height="92" role="img" aria-label="RealSparsh Spa">
  <g transform="translate(8, 7) scale(0.95)">
    ${lotusMarkPaths(markColor, 1.7)}
  </g>
  <line x1="104" y1="22" x2="104" y2="70" stroke="${accentColor}" stroke-width="0.9" opacity="0.55" />
  <text x="122" y="48"
        font-family="'Cormorant Garamond', Georgia, 'Times New Roman', serif"
        font-size="31"
        font-weight="500"
        letter-spacing="5.5"
        fill="${wordmarkColor}">REALSPARSH</text>
  <text x="124" y="67"
        font-family="'Montserrat', 'Inter', Arial, sans-serif"
        font-size="9.5"
        font-weight="500"
        letter-spacing="5.2"
        fill="${subColor}">SPA  &#183;  WELLNESS SANCTUARY</text>
</svg>`;
}

function buildMarkOnlyLogo(markColor, bgColor = null) {
  const bg = bgColor
    ? `<rect width="100" height="100" rx="22" fill="${bgColor}" />`
    : '';
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" role="img" aria-label="RealSparsh Spa Emblem">
  ${bg}
  <g transform="translate(0, 8)">
    ${lotusMarkPaths(markColor, 2.1)}
  </g>
</svg>`;
}

async function generate() {
  await fs.mkdir(brandDir, { recursive: true });

  const svgs = {
    // 1. Primary logo (Gold lotus + Espresso wordmark — for warm ivory & light backgrounds)
    'logo-primary.svg': buildHorizontalLogo({
      markColor: COLORS.gold,
      wordmarkColor: COLORS.espresso,
      subColor: COLORS.gold,
      accentColor: COLORS.gold,
    }),
    // 2. White logo (Gold-champagne lotus + Pure White wordmark — for dark espresso & hero imagery)
    'logo-white.svg': buildHorizontalLogo({
      markColor: COLORS.goldLight,
      wordmarkColor: COLORS.white,
      subColor: COLORS.ivory,
      accentColor: COLORS.goldLight,
    }),
    // 3. Dark logo (Monochrome Espresso Black — for light / editorial print backgrounds)
    'logo-dark.svg': buildHorizontalLogo({
      markColor: COLORS.espresso,
      wordmarkColor: COLORS.espresso,
      subColor: COLORS.espresso,
      accentColor: COLORS.espresso,
    }),
    // 4. Emblem mark only (transparent)
    'logo-mark.svg': buildMarkOnlyLogo(COLORS.gold, null),
    // 5. Favicon SVG (Espresso background + Champagne Gold lotus)
    'favicon.svg': buildMarkOnlyLogo(COLORS.goldLight, COLORS.espresso),
  };

  for (const [filename, content] of Object.entries(svgs)) {
    const outPath = path.join(brandDir, filename);
    await fs.writeFile(outPath, content, 'utf8');
  }

  // Copy favicon.svg to public root as well
  await fs.writeFile(path.join(publicDir, 'favicon.svg'), svgs['favicon.svg'], 'utf8');

  // Render high-DPI transparent PNGs via sharp
  const pngExports = [
    { src: 'logo-primary.svg', dest: path.join(brandDir, 'logo-primary.png'), width: 1260 },
    { src: 'logo-white.svg', dest: path.join(brandDir, 'logo-white.png'), width: 1260 },
    { src: 'logo-dark.svg', dest: path.join(brandDir, 'logo-dark.png'), width: 1260 },
    { src: 'logo-mark.svg', dest: path.join(brandDir, 'logo-mark.png'), width: 512 },
    { src: 'favicon.svg', dest: path.join(publicDir, 'favicon-32x32.png'), width: 32 },
    { src: 'favicon.svg', dest: path.join(publicDir, 'apple-touch-icon.png'), width: 180 },
  ];

  for (const item of pngExports) {
    const svgBuffer = Buffer.from(svgs[item.src], 'utf8');
    await sharp(svgBuffer, { density: 300 })
      .resize({ width: item.width })
      .png({ compressionLevel: 9 })
      .toFile(item.dest);
  }

  console.log('Generated all RealSparsh Spa SVG, PNG, and Favicon brand assets successfully.');
}

generate().catch((err) => {
  console.error(err);
  process.exit(1);
});
