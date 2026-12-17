import type { L10n } from '../i18n';

/**
 * Site-wide facts. Anything the municipality has not yet supplied is marked
 * `placeholder: true` and rendered visibly as a placeholder — never as real data.
 */
export const site = {
  /** Verified: en.wikipedia.org/wiki/Kafr_Nabl and ar.wikipedia.org (35°36′50″N 36°33′40″E). */
  coordinates: { lat: 35.61389, lon: 36.56111 },
  /** The council's public Facebook page (self-described as its official page). */
  facebook: 'https://www.facebook.com/localkafranbel',
  facebookReels: 'https://www.facebook.com/localkafranbel/reels_tab',
  contact: {
    address: { ar: 'مبنى مجلس المدينة — كفرنبل، محافظة إدلب (العنوان التفصيلي يُستكمل)', en: 'City Council building — Kafranbel, Idlib Governorate (full address to be supplied)' } satisfies L10n,
    phone: { ar: 'رقم الهاتف — بانتظار التزويد', en: 'Telephone — to be supplied' } satisfies L10n,
    email: { ar: 'البريد الإلكتروني الرسمي — بانتظار التزويد', en: 'Official email — to be supplied' } satisfies L10n,
    hours: { ar: 'أوقات الدوام — تُحدَّد من المجلس', en: 'Opening hours — to be set by the council' } satisfies L10n,
  },
} as const;

export const osm = {
  view: `https://www.openstreetmap.org/?mlat=${site.coordinates.lat}&mlon=${site.coordinates.lon}#map=14/${site.coordinates.lat}/${site.coordinates.lon}`,
  embed: (() => {
    const { lat, lon } = site.coordinates;
    const dLon = 0.035;
    const dLat = 0.022;
    const bbox = [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map((n) => n.toFixed(4)).join('%2C');
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
  })(),
};
