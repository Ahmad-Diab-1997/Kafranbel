#!/usr/bin/env node
/**
 * Optimises permitted Kafranbel photographs for the web.
 *
 *   1. Put the ORIGINAL photo in photos-source/ named after its slot's `file`
 *      in src/data/photos.ts, e.g. photos-source/kafranbel-panorama.jpg
 *   2. Run: npm run images
 *   3. WebP files are written to public/images/kafranbel/<file>-{640,1280,1920}.webp
 *      and the matching slot switches from placeholder to photograph on the next build.
 *
 * Only add photographs whose permission is documented in docs/image-sources.md.
 * EXIF metadata (including GPS location) is stripped from the output.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const srcDir = path.join(root, 'photos-source');
const outDir = path.join(root, 'public', 'images', 'kafranbel');
const WIDTHS = [640, 1280, 1920];
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff', '.heic', '.avif']);

fs.mkdirSync(outDir, { recursive: true });
const files = fs.existsSync(srcDir) ? fs.readdirSync(srcDir).filter((f) => EXT.has(path.extname(f).toLowerCase())) : [];

if (!files.length) {
  console.log('No source photographs found in photos-source/. Nothing to do.');
  process.exit(0);
}

for (const file of files) {
  const base = path.basename(file, path.extname(file));
  const input = path.join(srcDir, file);
  const meta = await sharp(input).metadata();
  const widths = WIDTHS.filter((w) => w <= (meta.width ?? 0));
  if (!widths.length) widths.push(meta.width ?? 640);

  for (const w of widths) {
    const out = path.join(outDir, `${base}-${w}.webp`);
    // rotate() applies EXIF orientation; metadata is not copied to the output.
    await sharp(input).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(out);
    const kb = (fs.statSync(out).size / 1024).toFixed(0);
    console.log(`✓ ${path.relative(root, out)}  (${kb} KB)`);
  }
}
console.log('\nDone. Update credit/permission in src/data/photos.ts and docs/image-sources.md.');
