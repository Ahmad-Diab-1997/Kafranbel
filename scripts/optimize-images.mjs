#!/usr/bin/env node
/**
 * Optimises permitted Kafranbel photographs for the web.
 *
 *   1. Put ORIGINAL photos into a topic folder, e.g. photos-source/kafranbel-panorama/.
 *      Every photo in a folder is processed and named `<folder>-<id>`, where <id> is the
 *      original file name up to its first "_" (Facebook-style names), lower-cased and
 *      slugified: kafranbel-panorama/view.jpg -> kafranbel-panorama-view.
 *      The `file` of each slot in src/data/photos.ts points to one of these names.
 *      A file directly in photos-source/ keeps its own name.
 *      photos-source/weitere-bilder/ holds photos that must NOT be published yet
 *      (unassigned, unclear rights, watermarked) and is always skipped.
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
const isImage = (f) => EXT.has(path.extname(f).toLowerCase());
const UNASSIGNED = 'weitere-bilder';
/** Stable id from an original file name: part before the first "_", slugified. */
const photoId = (name) =>
  path.basename(name, path.extname(name)).split('_')[0].toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32) || 'photo';

/** [output base name, input path] pairs: loose files named after a slot, plus one photo per slot folder. */
const jobs = [];
if (fs.existsSync(srcDir)) {
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.isFile() && isImage(entry.name)) {
      jobs.push([path.basename(entry.name, path.extname(entry.name)), path.join(srcDir, entry.name)]);
    } else if (entry.isDirectory() && entry.name !== UNASSIGNED) {
      for (const img of fs.readdirSync(path.join(srcDir, entry.name)).filter(isImage).sort()) {
        jobs.push([`${entry.name}-${photoId(img)}`, path.join(srcDir, entry.name, img)]);
      }
    }
  }
}

if (!jobs.length) {
  console.log('No source photographs found in photos-source/. Nothing to do.');
  process.exit(0);
}

for (const [base, input] of jobs) {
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
