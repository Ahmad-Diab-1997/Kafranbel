import type { L10n } from '../i18n';

/**
 * Photo slots used across the site.
 *
 * Originals live in photos-source/<topic folder>/; `npm run images` writes
 * public/images/kafranbel/<folder>-<id>-{640,1280,1920}.webp and `file` points to that
 * name. A slot whose files exist shows the photograph, otherwise a labelled placeholder.
 *
 * `permission: 'pending'` = supplied by the project owner, rights holder and written
 * permission not yet documented. Must become 'granted' (with `credit`) before any public
 * launch. Keep docs/image-sources.md in sync.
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
  // ---- Photographs supplied on 17 December 2026 (permission still to be documented) ----
  {
    id: 'panorama',
    file: 'kafranbel-panorama-view',
    tone: 'sand',
    permission: 'pending',
    alt: { ar: 'صورة جوية لوسط كفرنبل: شارع رئيسي مزدحم بالمارة، وقبة مسجد خضراء، وألواح شمسية على أسطح البيوت', en: 'Aerial view of central Kafranbel: a busy main street, a green mosque dome and solar panels on the roofs' },
    caption: { ar: 'وسط المدينة من الجو', en: 'The city centre from above' },
  },
  {
    id: 'streets',
    file: 'kafranbel-city-streets-861575422',
    tone: 'coast',
    permission: 'pending',
    alt: { ar: 'شارع تجاري في كفرنبل نهارًا، تصطف على جانبيه المحلات والسيارات', en: 'A shopping street in Kafranbel by day, lined with shops and parked cars' },
    caption: { ar: 'شارع تجاري', en: 'A shopping street' },
  },
  {
    id: 'streets-trees',
    file: 'kafranbel-city-streets-861882525',
    tone: 'coast',
    permission: 'pending',
    alt: { ar: 'شارع في كفرنبل تظلّله الأشجار، ومارّة على الرصيف', en: 'A tree-lined street in Kafranbel with people walking' },
    caption: { ar: 'شوارع المدينة', en: 'City streets' },
  },
  {
    id: 'streets-night',
    file: 'kafranbel-city-streets-758617616',
    tone: 'coast',
    permission: 'pending',
    alt: { ar: 'شارع في كفرنبل ليلًا، المحلات مضاءة على جانبيه', en: 'A street in Kafranbel at night, with lit shops on both sides' },
    caption: { ar: 'المدينة ليلًا', en: 'The city at night' },
  },
  {
    id: 'road-trees',
    file: 'kafranbel-city-streets-961465557',
    tone: 'green',
    permission: 'pending',
    alt: { ar: 'طريق إسفلتي بين الأشجار في يوم غائم', en: 'An asphalt road between trees on an overcast day' },
    caption: { ar: 'طريق بين الأشجار', en: 'A road through the trees' },
  },
  {
    id: 'public-space',
    file: 'kafranbel-public-spaces-main-roundabout',
    tone: 'pineal',
    permission: 'pending',
    alt: { ar: 'نصب «دوار شهداء كفرنبل» مساءً، وحوله محلات ودراجات نارية', en: 'The “Martyrs of Kafranbel Roundabout” monument in the evening, surrounded by shops and motorbikes' },
    caption: { ar: 'دوار شهداء كفرنبل', en: 'Martyrs of Kafranbel Roundabout' },
  },
  {
    id: 'monument-arch',
    file: 'kafranbel-public-spaces-932250805',
    tone: 'pineal',
    permission: 'pending',
    alt: { ar: 'نصب على شكل قوس يرتفع فوقه العلم السوري عند الغروب', en: 'An arch-shaped monument with the Syrian flag above it at sunset' },
    caption: { ar: 'نصب في المدينة', en: 'A monument in the city' },
  },
  {
    id: 'great-mosque',
    file: 'kafranbel-great-mosque-dji',
    tone: 'green',
    permission: 'pending',
    credit: { ar: 'الصورة: سانا', en: 'Photo: SANA' },
    alt: { ar: 'صورة جوية لوسط كفرنبل تظهر فيها قبة الجامع الكبير الخضراء', en: 'Aerial view of central Kafranbel showing the green dome of the Great Mosque' },
    caption: { ar: 'الجامع الكبير من الجو', en: 'The Great Mosque from above' },
  },
  {
    id: 'great-mosque-prayer',
    file: 'kafranbel-great-mosque-opsrlaus',
    tone: 'green',
    permission: 'pending',
    credit: { ar: 'الصورة: سانا', en: 'Photo: SANA' },
    alt: { ar: 'مصلّون يصطفّون داخل قاعة الصلاة في الجامع الكبير', en: 'Worshippers lined up in the prayer hall of the Great Mosque' },
    caption: { ar: 'داخل الجامع الكبير', en: 'Inside the Great Mosque' },
  },
  {
    id: 'community-gathering',
    file: 'kafranbel-community-936199497',
    tone: 'pineal',
    permission: 'pending',
    alt: { ar: 'تجمّع للأهالي يرفعون الأعلام السورية عند نصب القوس', en: 'Residents gathered with Syrian flags at the arch monument' },
    caption: { ar: 'تجمّع للأهالي', en: 'Residents gathered' },
  },
  {
    id: 'community',
    file: 'kafranbel-community-913154170',
    tone: 'pineal',
    permission: 'pending',
    alt: { ar: 'أطفال يزرعون شتلات في التراب', en: 'Children planting seedlings in the soil' },
    caption: { ar: 'زراعة الشتلات', en: 'Planting seedlings' },
  },
  {
    id: 'agriculture',
    file: 'kafranbel-olive-groves-863414256',
    tone: 'green',
    permission: 'pending',
    alt: { ar: 'غصن زيتون محمّل بثمار ناضجة', en: 'An olive branch with ripe olives' },
    caption: { ar: 'الزيتون', en: 'Olives' },
  },
  {
    id: 'landscape',
    file: 'kafranbel-olive-groves-862903519',
    tone: 'sand',
    permission: 'pending',
    alt: { ar: 'أرض حمراء صخرية تتخللها أشجار وشجيرات', en: 'Red, stony farmland dotted with trees and shrubs' },
    caption: { ar: 'الأرض الزراعية', en: 'Farmland' },
  },
  {
    id: 'seedlings',
    file: 'kafranbel-olive-groves-862326083',
    tone: 'green',
    permission: 'pending',
    alt: { ar: 'أرض مزروعة بالشتول عند أطراف المدينة', en: 'A field of seedlings on the edge of the town' },
    caption: { ar: 'زراعة عند أطراف المدينة', en: 'Farming on the edge of town' },
  },
  {
    id: 'heritage',
    file: 'kafranbel-heritage-sites-710745500',
    tone: 'coast',
    permission: 'pending',
    alt: { ar: 'واجهة مبنى حجري أثري برواق من الأعمدة', en: 'The facade of an ancient stone building with a colonnade' },
    caption: { ar: 'آثار في محيط كفرنبل', en: 'Ancient remains near Kafranbel' },
  },
  {
    id: 'heritage-arch',
    file: 'kafranbel-heritage-sites-710745350',
    tone: 'coast',
    permission: 'pending',
    alt: { ar: 'قوس حجري أثري بين عمودين', en: 'An ancient stone arch between two columns' },
    caption: { ar: 'قوس حجري أثري', en: 'An ancient stone arch' },
  },
  {
    id: 'heritage-ruin',
    file: 'kafranbel-heritage-sites-710755224',
    tone: 'sand',
    permission: 'pending',
    alt: { ar: 'بقايا مبنى حجري أثري متعدد الطوابق', en: 'Remains of a multi-storey ancient stone building' },
    caption: { ar: 'مبنى حجري أثري', en: 'An ancient stone building' },
  },
  {
    id: 'heritage-dusk',
    file: 'kafranbel-heritage-sites-710755594',
    tone: 'sand',
    permission: 'pending',
    alt: { ar: 'أطلال حجرية في أرض مفتوحة عند الغسق', en: 'Stone ruins in open country at dusk' },
    caption: { ar: 'أطلال عند الغسق', en: 'Ruins at dusk' },
  },
  {
    id: 'heritage-hall',
    file: 'kafranbel-heritage-sites-710756173',
    tone: 'sand',
    permission: 'pending',
    alt: { ar: 'جدران قاعة حجرية أثرية بلا سقف', en: 'The walls of a roofless ancient stone hall' },
    caption: { ar: 'قاعة حجرية أثرية', en: 'An ancient stone hall' },
  },
  {
    id: 'infrastructure',
    file: 'kafranbel-infrastructure-911033992',
    tone: 'coast',
    permission: 'pending',
    alt: { ar: 'آليات وعمال يفرشون الإسفلت على طريق', en: 'Machines and workers laying asphalt on a road' },
    caption: { ar: 'تزفيت الطرق', en: 'Road surfacing' },
  },
  {
    id: 'infrastructure-grader',
    file: 'kafranbel-infrastructure-910275959',
    tone: 'coast',
    permission: 'pending',
    alt: { ar: 'آلية تسوية تعمل في شارع بين المباني', en: 'A grader working on a street between buildings' },
    caption: { ar: 'تسوية الطرق', en: 'Grading a road' },
  },
  {
    id: 'infrastructure-roller',
    file: 'kafranbel-infrastructure-911033961',
    tone: 'coast',
    permission: 'pending',
    alt: { ar: 'مدحلة على طريق ترابي قيد التجهيز', en: 'A road roller on a dirt road being prepared' },
    caption: { ar: 'تجهيز طريق ترابي', en: 'Preparing a dirt road' },
  },
  {
    id: 'infrastructure-loader',
    file: 'kafranbel-infrastructure-917004914',
    tone: 'coast',
    permission: 'pending',
    alt: { ar: 'جرافة تنقل التراب في موقع عمل', en: 'A loader moving earth at a work site' },
    caption: { ar: 'أعمال ترابية', en: 'Earthworks' },
  },
  {
    id: 'reconstruction',
    file: 'kafranbel-reconstruction-725838619',
    tone: 'mulbrys',
    permission: 'pending',
    alt: { ar: 'مبنى ثانوية ذي قار بعد ترميمه يوم افتتاحه، وعليه لافتة «افتتاح مدرسة ذي قار»', en: 'Dhi Qar School after rehabilitation on its opening day, with an “Opening of Dhi Qar School” banner' },
    caption: { ar: 'افتتاح ثانوية ذي قار', en: 'Opening of Dhi Qar School' },
  },
  {
    id: 'reconstruction-aerial',
    file: 'kafranbel-reconstruction-726495274',
    tone: 'mulbrys',
    permission: 'pending',
    alt: { ar: 'صورة جوية لمبنى مدرسي وباحته في كفرنبل', en: 'Aerial view of a school building and its courtyard in Kafranbel' },
    caption: { ar: 'مبنى مدرسي من الجو', en: 'A school building from above' },
  },

  {
    id: 'qalb-kabeer-school',
    file: 'kafranbel-reconstruction-al-qalb-al-kabeer-school',
    tone: 'mulbrys',
    permission: 'pending',
    alt: { ar: 'موقع بناء مدرسة القلب الكبير، وأمامه لافتة «مشروع بناء وتجهيز مدرسة القلب الكبير في مدينة كفرنبل»', en: 'Construction site of Al-Qalb Al-Kabeer School, with a sign reading “Project to build and equip Al-Qalb Al-Kabeer School in the city of Kafranbel”' },
    caption: { ar: 'موقع بناء مدرسة القلب الكبير', en: 'Al-Qalb Al-Kabeer School building site' },
  },
  {
    id: 'health-centre',
    file: 'kafranbel-reconstruction-kafranbel-health-centre',
    tone: 'mulbrys',
    permission: 'pending',
    credit: { ar: 'الصورة: سانا', en: 'Photo: SANA' },
    alt: { ar: 'مدخل مبنى مركز كفرنبل الصحي أثناء الترميم، وفوقه لافتة «مشروع ترميم المراكز الصحية بريف إدلب الجنوبي»', en: 'Entrance of the Kafranbel Health Centre building during repairs, under a sign reading “Project to rehabilitate health centres in southern rural Idlib”' },
    caption: { ar: 'مركز كفرنبل الصحي أثناء الترميم', en: 'Kafranbel Health Centre under repair' },
  },

  // ---- Still waiting for a photograph ----
  {
    id: 'architecture',
    file: 'kafranbel-local-architecture',
    tone: 'sand',
    alt: { ar: 'بيوت حجرية تقليدية في كفرنبل', en: 'Traditional stone houses in Kafranbel' },
    caption: { ar: 'العمارة المحلية والبيوت الحجرية', en: 'Local architecture and stone houses' },
  },
  {
    id: 'market',
    file: 'kafranbel-market',
    tone: 'mulbrys',
    alt: { ar: 'سوق كفرنبل', en: 'Kafranbel market' },
    caption: { ar: 'السوق والحياة اليومية', en: 'The market and daily life' },
  },
];

export function getPhoto(id: string) {
  return photos.find((p) => p.id === id);
}
