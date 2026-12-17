import type { L10n } from '../i18n';

/**
 * Photo slots used across the site.
 *
 * No photograph is bundled yet: Kafranbel photographs seen on the council's public
 * Facebook page are copyrighted and were used only as visual references. When the
 * council (or a photographer) grants permission, put the original in /photos-source
 * named `<file>.jpg`, run `npm run images`, and fill in `credit` + `permission`.
 * The slot then switches from placeholder to the real responsive image automatically.
 * Keep docs/image-sources.md in sync.
 */
export type PhotoTone = 'sand' | 'pineal' | 'coast' | 'mulbrys' | 'green';

export interface PhotoSlot {
  id: string;
  /** Base filename in public/images/kafranbel/ (without width suffix / extension). */
  file: string;
  alt: L10n;
  caption: L10n;
  tone: PhotoTone;
  credit?: L10n;
  permission?: 'granted' | 'pending';
}

export const photos: PhotoSlot[] = [
  {
    id: 'panorama',
    file: 'kafranbel-panorama',
    tone: 'sand',
    alt: { ar: 'منظر بانورامي لمدينة كفرنبل وتلال جبل الزاوية', en: 'Panoramic view of Kafranbel and the Jabal al-Zawiya hills' },
    caption: { ar: 'بانوراما المدينة', en: 'City panorama' },
  },
  {
    id: 'streets',
    file: 'kafranbel-city-streets',
    tone: 'coast',
    alt: { ar: 'شارع رئيسي في كفرنبل', en: 'A main street in Kafranbel' },
    caption: { ar: 'شوارع وأحياء المدينة', en: 'Streets and neighbourhoods' },
  },
  {
    id: 'architecture',
    file: 'kafranbel-local-architecture',
    tone: 'sand',
    alt: { ar: 'بيوت حجرية تقليدية في كفرنبل', en: 'Traditional stone houses in Kafranbel' },
    caption: { ar: 'العمارة المحلية والبيوت الحجرية', en: 'Local architecture and stone houses' },
  },
  {
    id: 'great-mosque',
    file: 'kafranbel-great-mosque',
    tone: 'green',
    alt: { ar: 'الجامع الكبير في كفرنبل', en: 'The Great Mosque of Kafranbel' },
    caption: { ar: 'الجامع الكبير', en: 'The Great Mosque' },
  },
  {
    id: 'public-space',
    file: 'kafranbel-public-spaces',
    tone: 'pineal',
    alt: { ar: 'ساحة عامة في وسط كفرنبل', en: 'A public square in central Kafranbel' },
    caption: { ar: 'الساحات والمساحات العامة', en: 'Squares and public spaces' },
  },
  {
    id: 'market',
    file: 'kafranbel-market',
    tone: 'mulbrys',
    alt: { ar: 'سوق كفرنبل', en: 'Kafranbel market' },
    caption: { ar: 'السوق والحياة اليومية', en: 'The market and daily life' },
  },
  {
    id: 'community',
    file: 'kafranbel-community',
    tone: 'pineal',
    alt: { ar: 'أهالي كفرنبل في نشاط مجتمعي', en: 'Kafranbel residents at a community activity' },
    caption: { ar: 'الحياة المجتمعية', en: 'Community life' },
  },
  {
    id: 'agriculture',
    file: 'kafranbel-olive-groves',
    tone: 'green',
    alt: { ar: 'بساتين الزيتون والتين في محيط كفرنبل', en: 'Olive and fig orchards around Kafranbel' },
    caption: { ar: 'بساتين الزيتون والتين', en: 'Olive and fig orchards' },
  },
  {
    id: 'landscape',
    file: 'kafranbel-countryside',
    tone: 'sand',
    alt: { ar: 'الريف المحيط بكفرنبل في جبل الزاوية', en: 'The countryside around Kafranbel in Jabal al-Zawiya' },
    caption: { ar: 'ريف جبل الزاوية', en: 'Jabal al-Zawiya countryside' },
  },
  {
    id: 'heritage',
    file: 'kafranbel-heritage-sites',
    tone: 'coast',
    alt: { ar: 'آثار من المدن المنسية القريبة من كفرنبل', en: 'Remains from the Dead Cities near Kafranbel' },
    caption: { ar: 'المواقع الأثرية القريبة', en: 'Nearby archaeological sites' },
  },
  {
    id: 'infrastructure',
    file: 'kafranbel-infrastructure',
    tone: 'coast',
    alt: { ar: 'أعمال بنية تحتية في كفرنبل', en: 'Infrastructure works in Kafranbel' },
    caption: { ar: 'البنية التحتية', en: 'Infrastructure' },
  },
  {
    id: 'reconstruction',
    file: 'kafranbel-reconstruction',
    tone: 'mulbrys',
    alt: { ar: 'أعمال إعادة الإعمار في كفرنبل', en: 'Reconstruction work in Kafranbel' },
    caption: { ar: 'إعادة الإعمار والتأهيل', en: 'Reconstruction and rehabilitation' },
  },
];

export function getPhoto(id: string) {
  return photos.find((p) => p.id === id);
}
