import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const sourceDir = process.env.SOURCE_IMAGE_DIR;
if (!sourceDir) {
  console.error('Please set SOURCE_IMAGE_DIR to the folder containing source spa photographs.');
  process.exit(1);
}

const outDir = path.join(process.cwd(), 'public', 'images');

const IMAGES = [
  { src: 'hero-spa.jpg', dest: 'hero-spa.webp', width: 1920, quality: 84 },
  { src: 'welcome-sanctuary.jpg', dest: 'welcome-sanctuary.webp', width: 1200, quality: 84 },
  { src: 'experience-suite.jpg', dest: 'experience-suite.webp', width: 1400, quality: 84 },
  { src: 'service-couple.jpg', dest: 'service-couple.webp', width: 1400, quality: 84 },
  { src: 'service-massage.jpg', dest: 'service-massage.webp', width: 1400, quality: 84 },
  { src: 'service-thai-deep.jpg', dest: 'service-thai-deep.webp', width: 1400, quality: 84 },
  { src: 'service-scrub-facial.jpg', dest: 'service-scrub-facial.webp', width: 1400, quality: 84 },
  { src: 'service-reflexology.jpg', dest: 'service-reflexology.webp', width: 1400, quality: 84 },
];

async function run() {
  await fs.mkdir(outDir, { recursive: true });
  for (const img of IMAGES) {
    const srcPath = path.join(sourceDir, img.src);
    const destPath = path.join(outDir, img.dest);
    await sharp(srcPath)
      .resize({ width: img.width, withoutEnlargement: true })
      .webp({ quality: img.quality, effort: 5 })
      .toFile(destPath);
    const stat = await fs.stat(destPath);
    console.log(`Optimized ${img.dest} (${Math.round(stat.size / 1024)} KB)`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
