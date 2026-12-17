/**
 * Locale helpers. Arabic (RTL) is the primary locale, English (LTR) the secondary.
 * Every page lives under /{lang}/…, generated from one source via getStaticPaths.
 */
export const locales = ['ar', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'ar';

/** A string available in both languages. */
export type L10n = { ar: string; en: string };
/** A list available in both languages. */
export type L10nList = { ar: string[]; en: string[] };

export const localeMeta: Record<Locale, { dir: 'rtl' | 'ltr'; htmlLang: string; ogLocale: string; label: string; short: string; intl: string }> = {
  ar: { dir: 'rtl', htmlLang: 'ar', ogLocale: 'ar_SY', label: 'العربية', short: 'ع', intl: 'ar-SY' },
  en: { dir: 'ltr', htmlLang: 'en', ogLocale: 'en_GB', label: 'English', short: 'EN', intl: 'en-GB' },
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function otherLocale(lang: Locale): Locale {
  return lang === 'ar' ? 'en' : 'ar';
}

/** Static paths for every `[lang]` route. */
export function langPaths() {
  return locales.map((lang) => ({ params: { lang } }));
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Builds a locale-prefixed, base-aware URL with a trailing slash: href('ar', 'services/roads') → /ar/services/roads/ */
export function href(lang: Locale, path = ''): string {
  const [pathPart, hash = ''] = path.split('#');
  const clean = pathPart.replace(/^\/+|\/+$/g, '');
  const url = `${base}/${lang}/${clean ? clean + '/' : ''}`;
  return hash ? `${url}#${hash}` : url;
}

/** Base-aware URL for a file in /public. */
export function asset(path: string): string {
  return `${base}/${path.replace(/^\/+/, '')}`;
}

/** Same page in the other language. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const withoutBase = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  // Pages outside the locale tree (e.g. /404) switch to the other language's home page.
  if (!/^\/(ar|en)(?=\/|$)/.test(withoutBase)) return `${base}/${to}/`;
  const rest = withoutBase.replace(/^\/(ar|en)(?=\/|$)/, '');
  return `${base}/${to}${rest || '/'}`;
}

export function pick<T>(value: { ar: T; en: T }, lang: Locale): T {
  return value[lang];
}

export function formatDate(iso: string, lang: Locale, style: 'long' | 'medium' = 'long'): string {
  return new Intl.DateTimeFormat(localeMeta[lang].intl, { dateStyle: style, timeZone: 'UTC' }).format(new Date(iso));
}

export function formatNumber(value: number, lang: Locale): string {
  return new Intl.NumberFormat(localeMeta[lang].intl).format(value);
}
