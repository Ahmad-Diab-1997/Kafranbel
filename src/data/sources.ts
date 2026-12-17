import type { L10n } from '../i18n';

/**
 * A published source behind a real (non-sample) news item or project.
 * Every entry here is also listed in docs/content-sources.md.
 */
export interface SourceRef {
  publisher: L10n;
  /** Headline as printed by the publisher, in its original language. */
  title: string;
  url: string;
  /** Publication date as printed on the source (YYYY-MM-DD). */
  published: string;
}

export const publishers = {
  sana: { ar: 'الوكالة العربية السورية للأنباء (سانا)', en: 'Syrian Arab News Agency (SANA)' },
  qantara: { ar: 'موقع قنطرة', en: 'Qantara.de' },
  rahma: { ar: 'منظمة رحمة حول العالم', en: 'Rahma Worldwide' },
  irvd: { ar: 'جمعية حماية ضحايا الحروب والكوارث (IRVD)', en: 'IRVD (Alameen)' },
} satisfies Record<string, L10n>;
