import type { L10n, Locale } from './index';

/** Interface strings shared across pages. Page-specific copy lives with its page or data file. */
export const ui = {
  'site.name': { ar: 'مجلس مدينة كفرنبل', en: 'Kafranbel City Council' },
  'site.portal': { ar: 'بوابة مدينة كفرنبل', en: 'Kafranbel City Portal' },
  'site.place': { ar: 'كفرنبل · محافظة إدلب · سوريا', en: 'Kafranbel · Idlib Governorate · Syria' },
  'site.description': {
    ar: 'نموذج أولي مقترح للبوابة الرقمية لمجلس مدينة كفرنبل: الإعلانات والخدمات البلدية والمشاريع والمعلومات العامة في مكان واحد.',
    en: 'A proposed digital portal for Kafranbel City Council: announcements, municipal services, projects and public information in one place.',
  },

  'concept.bar': {
    ar: 'نموذج أولي مقترح وغير رسمي — معروض على مجلس مدينة كفرنبل بانتظار الموافقة. المحتوى التجريبي موسوم بوضوح.',
    en: 'Unofficial concept prototype — presented to Kafranbel City Council, pending approval. Sample content is clearly labelled.',
  },
  'concept.more': { ar: 'عن هذا النموذج', en: 'About this prototype' },
  'concept.short': { ar: 'نموذج أولي مقترح', en: 'Concept prototype' },

  'a11y.skip': { ar: 'انتقل إلى المحتوى الرئيسي', en: 'Skip to main content' },
  'a11y.menu': { ar: 'القائمة', en: 'Menu' },
  'a11y.openMenu': { ar: 'فتح القائمة الرئيسية', en: 'Open main menu' },
  'a11y.closeMenu': { ar: 'إغلاق القائمة', en: 'Close menu' },
  'a11y.mainNav': { ar: 'التنقل الرئيسي', en: 'Main navigation' },
  'a11y.breadcrumb': { ar: 'مسار التنقل', en: 'Breadcrumb' },
  'a11y.close': { ar: 'إغلاق', en: 'Close' },
  'a11y.previous': { ar: 'السابق', en: 'Previous' },
  'a11y.next': { ar: 'التالي', en: 'Next' },
  'a11y.footerNav': { ar: 'روابط التذييل', en: 'Footer links' },

  'lang.switch': { ar: 'English', en: 'العربية' },
  'lang.switchLabel': { ar: 'Switch to English', en: 'التحويل إلى العربية' },

  'search.open': { ar: 'بحث', en: 'Search' },
  'search.title': { ar: 'البحث في البوابة', en: 'Search the portal' },
  'search.placeholder': { ar: 'ابحث عن خدمة أو خبر أو مشروع…', en: 'Search for a service, news item or project…' },
  'search.loading': { ar: 'جارٍ تحميل فهرس البحث…', en: 'Loading search index…' },
  'search.error': { ar: 'تعذّر تحميل فهرس البحث. تحقّق من الاتصال ثم أعد المحاولة.', en: 'The search index could not be loaded. Check your connection and try again.' },
  'search.retry': { ar: 'إعادة المحاولة', en: 'Try again' },
  'search.empty': { ar: 'لا توجد نتائج مطابقة. جرّب كلمة أخرى، مثل «إنارة» أو «رخصة».', en: 'No matching results. Try another word, such as “lighting” or “permit”.' },
  'search.hint': { ar: 'اكتب كلمتين على الأقل من حرفين.', en: 'Type at least two characters.' },
  'search.suggested': { ar: 'عمليات بحث مقترحة', en: 'Suggested searches' },
  'search.results': { ar: 'نتيجة', en: 'results' },

  'cta.services': { ar: 'الخدمات البلدية', en: 'Municipal services' },
  'cta.discover': { ar: 'تعرّف على كفرنبل', en: 'Discover Kafranbel' },
  'cta.readMore': { ar: 'اقرأ المزيد', en: 'Read more' },
  'cta.viewAll': { ar: 'عرض الكل', en: 'View all' },
  'cta.details': { ar: 'التفاصيل', en: 'Details' },
  'cta.back': { ar: 'العودة', en: 'Back' },
  'cta.contact': { ar: 'تواصل معنا', en: 'Contact us' },

  'label.sample': { ar: 'محتوى تجريبي', en: 'Sample content' },
  'label.sampleLong': { ar: 'محتوى تجريبي لأغراض العرض فقط — ليس قرارًا أو إعلانًا صادرًا عن المجلس.', en: 'Sample content for demonstration only — not a decision or announcement issued by the council.' },
  'label.placeholder': { ar: 'بانتظار التزويد من المجلس', en: 'Awaiting information from the council' },
  'label.category': { ar: 'التصنيف', en: 'Category' },
  'label.status': { ar: 'الحالة', en: 'Status' },
  'label.location': { ar: 'الموقع', en: 'Location' },
  'label.date': { ar: 'التاريخ', en: 'Date' },
  'label.all': { ar: 'الكل', en: 'All' },
  'label.notOperational': { ar: 'غير مفعّلة في النموذج', en: 'Not active in prototype' },
  'label.emptyFilter': { ar: 'لا توجد عناصر في هذا التصنيف حاليًا.', en: 'There are no items in this category yet.' },
  'label.source': { ar: 'المصدر', en: 'Source' },
  'label.sources': { ar: 'المصادر', en: 'Sources' },
  'label.onThisPage': { ar: 'في هذه الصفحة', en: 'On this page' },

  'status.planned': { ar: 'مخطط', en: 'Planned' },
  'status.progress': { ar: 'قيد التنفيذ', en: 'In progress' },
  'status.done': { ar: 'منجز', en: 'Completed' },

  'photo.pending': { ar: 'موضع صورة من كفرنبل', en: 'Kafranbel photograph slot' },
  'photo.pendingNote': { ar: 'تُضاف بعد الحصول على إذن الاستخدام', en: 'Added once usage permission is granted' },
  'photo.illustration': { ar: 'رسم توضيحي مؤقت', en: 'Temporary illustration' },

  'footer.about': {
    ar: 'منصة رقمية مقترحة تجمع إعلانات المجلس وخدماته ومشاريعه ومعلوماته العامة، لأهالي كفرنبل داخل المدينة وخارجها.',
    en: 'A proposed digital platform bringing together the council’s announcements, services, projects and public information for the people of Kafranbel, at home and abroad.',
  },
  'footer.explore': { ar: 'تصفّح', en: 'Explore' },
  'footer.services': { ar: 'الخدمات', en: 'Services' },
  'footer.contact': { ar: 'التواصل', en: 'Contact' },
  'footer.follow': { ar: 'صفحة المجلس على فيسبوك', en: 'Council page on Facebook' },
  'footer.privacy': { ar: 'الخصوصية', en: 'Privacy' },
  'footer.prototype': { ar: 'عن النموذج', en: 'About the prototype' },
  'footer.copyright': { ar: 'مقترح مستقل لبوابة مجلس مدينة كفرنبل. جميع الحقوق محفوظة لأصحابها.', en: 'Independent proposal for the Kafranbel City Council portal. All rights reserved by their respective owners.' },
  'footer.notice': {
    ar: 'هذا الموقع نموذج أولي مستقل للعرض والمناقشة، وليس الموقع الرسمي لمجلس مدينة كفرنبل ولا يمثّل أي جهة حكومية قبل اعتماده.',
    en: 'This site is an independent prototype for presentation and discussion. It is not the official website of Kafranbel City Council and does not represent any government body before approval.',
  },
} satisfies Record<string, L10n>;

export type UIKey = keyof typeof ui;

export function useT(lang: Locale) {
  return (key: UIKey): string => ui[key][lang];
}
