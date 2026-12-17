import type { L10n } from '../i18n';

export interface NavItem {
  /** Path relative to the locale root, e.g. 'services'. Empty string = home. */
  path: string;
  label: L10n;
  description?: L10n;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  { path: '', label: { ar: 'الرئيسية', en: 'Home' } },
  { path: 'about', label: { ar: 'عن كفرنبل', en: 'About Kafranbel' } },
  {
    path: 'council',
    label: { ar: 'البلدية', en: 'Municipality' },
    children: [
      { path: 'council', label: { ar: 'مجلس المدينة', en: 'City Council' }, description: { ar: 'دور المجلس ومهامه وهيكله', en: 'Role, responsibilities and structure' } },
      { path: 'council#departments', label: { ar: 'الأقسام الإدارية', en: 'Departments' }, description: { ar: 'الأقسام ومجالات عملها', en: 'Departments and their remit' } },
      { path: 'information', label: { ar: 'المعلومات العامة', en: 'Public information' }, description: { ar: 'الأسئلة الشائعة والوثائق والإرشادات', en: 'FAQ, documents and guidance' } },
    ],
  },
  { path: 'services', label: { ar: 'الخدمات', en: 'Services' } },
  { path: 'projects', label: { ar: 'المشاريع', en: 'Projects' } },
  { path: 'news', label: { ar: 'الأخبار والإعلانات', en: 'News & notices' } },
  {
    path: 'media',
    label: { ar: 'المركز الإعلامي', en: 'Media centre' },
    children: [
      { path: 'news', label: { ar: 'آخر الأخبار', en: 'Latest news' }, description: { ar: 'أخبار المدينة وأنشطة المجلس', en: 'City news and council activities' } },
      { path: 'media#photos', label: { ar: 'معرض الصور', en: 'Photo gallery' }, description: { ar: 'صور من كفرنبل', en: 'Photographs of Kafranbel' } },
      { path: 'media#videos', label: { ar: 'المرئيات', en: 'Videos' }, description: { ar: 'مقاطع مصوّرة من المدينة', en: 'Video from the city' } },
    ],
  },
  { path: 'contact', label: { ar: 'تواصل معنا', en: 'Contact' } },
];
