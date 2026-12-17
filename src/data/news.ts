import type { L10n, L10nList } from '../i18n';

/**
 * SAMPLE announcements and news. Written to look realistic so representatives can judge
 * the format, but they are not real council decisions or events. Every item is rendered
 * with a "sample content" label and a disclaimer on its detail page.
 */
export type NewsType = 'announcement' | 'news' | 'activity';

export const newsTypes: Record<NewsType, { label: L10n; plural: L10n }> = {
  announcement: { label: { ar: 'إعلان', en: 'Notice' }, plural: { ar: 'الإعلانات والتعاميم', en: 'Notices' } },
  news: { label: { ar: 'خبر', en: 'News' }, plural: { ar: 'الأخبار', en: 'News' } },
  activity: { label: { ar: 'نشاط', en: 'Activity' }, plural: { ar: 'أنشطة المجلس', en: 'Activities' } },
};

export interface NewsItem {
  slug: string;
  type: NewsType;
  date: string;
  category: L10n;
  title: L10n;
  summary: L10n;
  body: L10nList;
  photo?: string;
  important?: boolean;
}

export const newsItems: NewsItem[] = [
  {
    slug: 'winter-waste-collection-schedule',
    type: 'announcement',
    important: true,
    date: '2026-12-12',
    category: { ar: 'إعلان خدمي', en: 'Service notice' },
    title: { ar: 'تحديث جدول جمع النفايات في الأحياء خلال فصل الشتاء', en: 'Updated neighbourhood waste-collection schedule for winter' },
    summary: {
      ar: 'نموذج لإعلان خدمي يوضّح مواعيد الجمع الجديدة لكل حي، ويدعو الأهالي إلى إخراج النفايات في الأوقات المحددة.',
      en: 'A sample service notice setting out new collection times for each neighbourhood and asking residents to put waste out at the stated times.',
    },
    body: {
      ar: [
        'يعرض هذا النموذج الطريقة المقترحة لنشر الإعلانات الخدمية: عنوان واضح، وتاريخ النشر، والفئة المعنية، وتفاصيل مختصرة يسهل على المواطن قراءتها من هاتفه.',
        'في النسخة المعتمدة، يُرفق بالإعلان جدول الأحياء والمواعيد، ويمكن مشاركته مباشرة عبر وسائل التواصل، كما يمكن تثبيته في صدارة الصفحة الرئيسية طوال مدة سريانه.',
      ],
      en: [
        'This sample demonstrates the proposed format for service notices: a clear title, publication date, the audience concerned and short details that are easy to read on a phone.',
        'In the approved version, the notice would include the neighbourhood timetable, could be shared directly on social media, and could be pinned to the top of the homepage while it applies.',
      ],
    },
  },
  {
    slug: 'temporary-maintenance-works',
    type: 'announcement',
    important: true,
    date: '2026-12-09',
    category: { ar: 'تنبيه عام', en: 'Public notice' },
    title: { ar: 'تنبيه: أعمال صيانة مؤقتة على أحد المحاور الرئيسية', en: 'Notice: temporary maintenance on a main road' },
    summary: {
      ar: 'نموذج لتنبيه عام يُعلم الأهالي بأعمال صيانة مؤقتة، ويقترح طرقًا بديلة خلال فترة التنفيذ.',
      en: 'A sample public notice informing residents of temporary maintenance works and suggesting alternative routes.',
    },
    body: {
      ar: [
        'تُنشر التنبيهات العامة عندما يتأثر الأهالي بأعمال مؤقتة، مثل إغلاق جزئي لطريق أو انقطاع مؤقت في خدمة ما.',
        'يقترح النموذج أن يتضمّن كل تنبيه: الموقع، والمدة المتوقعة، والبدائل المتاحة، وجهة الاستفسار، مع تحديثه عند انتهاء الأعمال.',
      ],
      en: [
        'Public notices are published when residents are affected by temporary works, such as a partial road closure or a temporary service interruption.',
        'The prototype proposes that each notice states the location, expected duration, alternatives and who to ask — and is updated when the works finish.',
      ],
    },
  },
  {
    slug: 'update-contact-details-call',
    type: 'announcement',
    date: '2026-12-03',
    category: { ar: 'شؤون المواطنين', en: 'Citizens’ affairs' },
    title: { ar: 'دعوة الأهالي إلى تحديث بيانات التواصل مع المجلس', en: 'Residents invited to update their contact details with the council' },
    summary: {
      ar: 'نموذج لإعلان إداري يدعو الأهالي داخل المدينة وخارجها إلى تزويد المجلس بوسائل تواصل محدّثة.',
      en: 'A sample administrative notice inviting residents at home and abroad to give the council up-to-date contact details.',
    },
    body: {
      ar: [
        'يمثّل أهالي كفرنبل المقيمون خارج المدينة وخارج سوريا جزءًا مهمًا من مجتمعها. يوضّح هذا النموذج كيف يمكن للمجلس أن يبقى على تواصل معهم عبر البوابة.',
        'في النسخة المعتمدة، تُحدَّد الوسيلة الرسمية لتحديث البيانات وسياسة حماية المعلومات الشخصية قبل أي جمع للبيانات.',
      ],
      en: [
        'Kafranbel residents living outside the city and outside Syria are an important part of its community. This sample shows how the council could stay in touch with them through the portal.',
        'In the approved version, the official channel for updating details and the personal-data protection policy would be defined before any data is collected.',
      ],
    },
  },
  {
    slug: 'services-priorities-survey',
    type: 'announcement',
    date: '2026-11-26',
    category: { ar: 'مشاركة مجتمعية', en: 'Community participation' },
    title: { ar: 'استطلاع آراء الأهالي حول أولويات الخدمات', en: 'Residents’ survey on service priorities' },
    summary: {
      ar: 'نموذج لإعلان عن استطلاع رأي يتيح للأهالي ترتيب أولويات الخدمات والمشاريع في أحيائهم.',
      en: 'A sample notice for a survey letting residents rank service and project priorities in their neighbourhoods.',
    },
    body: {
      ar: ['تُعدّ استطلاعات الرأي أداة بسيطة لإشراك الأهالي في القرار المحلي. يوضّح هذا النموذج كيف يمكن الإعلان عنها ونشر نتائجها لاحقًا بشفافية.'],
      en: ['Surveys are a simple way to involve residents in local decisions. This sample shows how one could be announced and its results published transparently afterwards.'],
    },
  },
  {
    slug: 'roads-works-follow-up',
    type: 'news',
    date: '2026-12-10',
    photo: 'streets',
    category: { ar: 'الخدمات الفنية', en: 'Technical services' },
    title: { ar: 'متابعة ميدانية لأعمال تأهيل الطرق في وسط المدينة', en: 'Field visit to follow road rehabilitation in the city centre' },
    summary: {
      ar: 'خبر تجريبي يوضّح أسلوب تغطية الجولات الميدانية ونقل صورة واضحة عن سير الأعمال إلى الأهالي.',
      en: 'A sample news story showing how field visits could be covered, giving residents a clear picture of progress.',
    },
    body: {
      ar: [
        'تقوم التغطية الإخبارية المقترحة على نقل المعلومة بدقة واختصار: ماذا جرى، وأين، وما الخطوة التالية، مع صور موثّقة من الموقع.',
        'ويُربط كل خبر بالمشروع المعني في صفحة المشاريع، ليتمكن المواطن من متابعة المشروع من بدايته حتى إنجازه.',
      ],
      en: [
        'The proposed news coverage aims to report accurately and concisely: what happened, where, and what comes next, with documented photographs from the site.',
        'Each story is linked to the relevant project page, so residents can follow a project from start to completion.',
      ],
    },
  },
  {
    slug: 'olive-harvest-season-guidance',
    type: 'news',
    date: '2026-11-18',
    photo: 'agriculture',
    category: { ar: 'الزراعة والريف', en: 'Agriculture' },
    title: { ar: 'موسم قطاف الزيتون: إرشادات لتنظيم حركة النقل إلى المعاصر', en: 'Olive harvest: guidance on organising transport to the presses' },
    summary: {
      ar: 'خبر تجريبي عن الموسم الزراعي الذي يشكّل جزءًا أساسيًا من حياة المدينة وريفها.',
      en: 'A sample story about the farming season that is central to life in the city and its countryside.',
    },
    body: {
      ar: [
        'تشتهر كفرنبل وريفها بزراعة التين والزيتون، ويرتبط موسم القطاف بحركة واسعة للمزارعين والآليات بين البساتين والمعاصر.',
        'يوضّح هذا النموذج كيف يمكن للبوابة نشر إرشادات موسمية تنظيمية للمزارعين وأصحاب المعاصر بالتنسيق مع الجهات المعنية.',
      ],
      en: [
        'Kafranbel and its countryside are known for figs and olives, and the harvest brings heavy movement of farmers and vehicles between orchards and presses.',
        'This sample shows how the portal could publish seasonal guidance for farmers and press owners in coordination with the relevant bodies.',
      ],
    },
  },
  {
    slug: 'volunteer-street-cleaning',
    type: 'activity',
    date: '2026-12-06',
    photo: 'community',
    category: { ar: 'نشاط مجتمعي', en: 'Community activity' },
    title: { ar: 'حملة تطوعية لتنظيف الشوارع بمشاركة شباب المدينة', en: 'Volunteer street-cleaning campaign with the city’s young people' },
    summary: {
      ar: 'نشاط تجريبي يوضّح كيف يمكن توثيق المبادرات الأهلية وشكر المشاركين فيها.',
      en: 'A sample activity showing how community initiatives could be documented and participants thanked.',
    },
    body: {
      ar: ['تحظى المبادرات التطوعية بمكانة خاصة في كفرنبل. يقترح النموذج قسمًا للأنشطة يوثّق هذه المبادرات ويشجّع على المشاركة في الحملات القادمة.'],
      en: ['Volunteer initiatives hold a special place in Kafranbel. The prototype proposes an activities section that documents them and encourages people to join future campaigns.'],
    },
  },
  {
    slug: 'neighbourhood-consultation-meeting',
    type: 'activity',
    date: '2026-11-30',
    category: { ar: 'اجتماعات', en: 'Meetings' },
    title: { ar: 'لقاء تشاوري مع ممثلي الأحياء حول أولويات الخدمات', en: 'Consultation meeting with neighbourhood representatives on service priorities' },
    summary: {
      ar: 'نشاط تجريبي يوضّح أسلوب نشر ملخصات اللقاءات التشاورية ومخرجاتها.',
      en: 'A sample activity showing how summaries and outcomes of consultation meetings could be published.',
    },
    body: {
      ar: ['يقترح النموذج نشر ملخص مختصر لكل لقاء عام، يتضمّن المحاور التي نوقشت والخطوات المتفق عليها، تعزيزًا للشفافية.'],
      en: ['The prototype proposes publishing a short summary of each public meeting, including topics discussed and agreed next steps, to strengthen transparency.'],
    },
  },
  {
    slug: 'digital-services-workshop',
    type: 'activity',
    date: '2026-11-22',
    category: { ar: 'التحول الرقمي', en: 'Digital transformation' },
    title: { ar: 'ورشة عمل حول التحول الرقمي في الخدمات البلدية', en: 'Workshop on digital transformation in municipal services' },
    summary: {
      ar: 'نشاط تجريبي عن تدريب الكوادر على إدارة المحتوى ونشر الإعلانات عبر البوابة.',
      en: 'A sample activity about training staff to manage content and publish notices through the portal.',
    },
    body: {
      ar: ['يتطلب نجاح أي بوابة رقمية فريقًا قادرًا على تحديثها بانتظام. يوضّح هذا النموذج كيف يمكن الإعلان عن ورش التدريب ومخرجاتها.'],
      en: ['Any digital portal depends on a team able to keep it up to date. This sample shows how training workshops and their outcomes could be announced.'],
    },
  },
  {
    slug: 'city-entrances-tree-planting',
    type: 'news',
    date: '2026-11-12',
    photo: 'landscape',
    category: { ar: 'البيئة', en: 'Environment' },
    title: { ar: 'مبادرة أهلية لتشجير مداخل المدينة', en: 'Community initiative to plant trees at the city entrances' },
    summary: {
      ar: 'خبر تجريبي عن مبادرة بيئية بمشاركة الأهالي والمتطوعين.',
      en: 'A sample story about an environmental initiative with residents and volunteers.',
    },
    body: {
      ar: ['يوضّح هذا النموذج تغطية المبادرات البيئية، مع إمكانية إضافة معرض صور خاص بكل مبادرة بعد الحصول على إذن استخدام الصور.'],
      en: ['This sample shows coverage of environmental initiatives, with an optional photo gallery for each once photo permissions are obtained.'],
    },
  },
];

export const sortedNews = [...newsItems].sort((a, b) => b.date.localeCompare(a.date));

export function getNews(slug: string) {
  return newsItems.find((n) => n.slug === slug);
}
