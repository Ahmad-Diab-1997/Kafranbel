import fs from 'node:fs';
import path from 'node:path';
import { getPhoto } from '../data/photos';

/** Widths produced by scripts/optimize-images.mjs. */
export const PHOTO_WIDTHS = [640, 1280, 1920] as const;

const dir = path.join(process.cwd(), 'public', 'images', 'kafranbel');

/** Widths that exist on disk for a photo slot (empty = placeholder). Build-time only. */
export function availableWidths(id: string): number[] {
  const slot = getPhoto(id);
  if (!slot) return [];
  return PHOTO_WIDTHS.filter((w) => fs.existsSync(path.join(dir, `${slot.file}-${w}.webp`)));
}

export function hasPhoto(id: string): boolean {
  return availableWidths(id).length > 0;
}
