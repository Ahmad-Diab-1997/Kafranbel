import type { L10n, L10nList } from '../i18n';
import { publishers, type SourceRef } from './sources';

/**
 * News and announcements.
 *
 * Items WITHOUT `sources` are SAMPLES: they show the proposed format and are not real
 * council decisions or events. They are rendered with a "sample content" label.
 *
 * Items WITH `sources` summarise reports published by third parties (SANA, Qantara, NGOs).
 * They are rendered with a "published report" label and links to the originals, and are
 * never presented as statements by the council. Keep docs/content-sources.md in sync.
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
  /** Present only on real items: the published reports this summary is based on. */
  sources?: SourceRef[];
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
        'The prototype proposes that each notice states the location, expected duration, alternatives and who to ask, and is updated when the works finish.',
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
        'يعيش عدد كبير من أهالي كفرنبل خارج المدينة وخارج سوريا. يوضّح هذا النموذج كيف يمكن للمجلس أن يبقى على تواصل معهم عبر البوابة.',
        'في النسخة المعتمدة، تُحدَّد الوسيلة الرسمية لتحديث البيانات وسياسة حماية المعلومات الشخصية قبل أي جمع للبيانات.',
      ],
      en: [
        'Many people from Kafranbel live outside the city and outside Syria. This sample shows how the council could stay in touch with them through the portal.',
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
      ar: ['يوضّح هذا النموذج كيف يمكن الإعلان عن استطلاع رأي، ثم نشر نتائجه وما بُني عليها من قرارات.'],
      en: ['This sample shows how a survey could be announced, and how its results and any decisions based on them could be published afterwards.'],
    },
  },
  {
    slug: 'roads-works-follow-up',
    type: 'news',
    date: '2026-12-10',
    category: { ar: 'الخدمات الفنية', en: 'Technical services' },
    title: { ar: 'متابعة ميدانية لأعمال تأهيل الطرق في وسط المدينة', en: 'Field visit to follow road rehabilitation in the city centre' },
    summary: {
      ar: 'خبر تجريبي يوضّح أسلوب تغطية الجولات الميدانية ونقل صورة واضحة عن سير الأعمال إلى الأهالي.',
      en: 'A sample news story showing how field visits could be covered, giving residents a clear picture of progress.',
    },
    body: {
      ar: [
        'يقترح النموذج أن يجيب كل خبر ميداني عن ثلاثة أسئلة: ماذا جرى، وأين، وما الخطوة التالية، مع صور من الموقع وتاريخ التقاطها.',
        'ويُربط الخبر بصفحة المشروع المعني، فيجد القارئ مراحل المشروع كلها في مكان واحد.',
      ],
      en: [
        'The prototype proposes that every field report answers three questions: what happened, where, and what comes next, with dated photographs from the site.',
        'Each story links to the relevant project page, where all stages of the project are listed.',
      ],
    },
  },
  {
    slug: 'olive-harvest-season-guidance',
    type: 'news',
    date: '2026-11-18',
    category: { ar: 'الزراعة والريف', en: 'Agriculture' },
    title: { ar: 'موسم قطاف الزيتون: إرشادات لتنظيم حركة النقل إلى المعاصر', en: 'Olive harvest: guidance on organising transport to the presses' },
    summary: {
      ar: 'خبر تجريبي يوضّح شكل الإرشادات الموسمية للمزارعين خلال قطاف الزيتون.',
      en: 'A sample story showing how seasonal guidance for farmers could be published during the olive harvest.',
    },
    body: {
      ar: [
        'التين والزيتون من المحاصيل الرئيسية في كفرنبل وريفها، ويزداد خلال موسم القطاف تنقّل المزارعين والآليات بين البساتين والمعاصر.',
        'يوضّح هذا النموذج كيف يمكن للبوابة نشر إرشادات موسمية تنظيمية للمزارعين وأصحاب المعاصر بالتنسيق مع الجهات المعنية.',
      ],
      en: [
        'Figs and olives are the main crops in Kafranbel and its countryside, and during the harvest more farmers and vehicles travel between orchards and presses.',
        'This sample shows how the portal could publish seasonal guidance for farmers and press owners in coordination with the relevant bodies.',
      ],
    },
  },
  {
    slug: 'volunteer-street-cleaning',
    type: 'activity',
    date: '2026-12-06',
    category: { ar: 'نشاط مجتمعي', en: 'Community activity' },
    title: { ar: 'حملة تطوعية لتنظيف الشوارع بمشاركة شباب المدينة', en: 'Volunteer street-cleaning campaign with the city’s young people' },
    summary: {
      ar: 'نشاط تجريبي يوضّح كيف يمكن توثيق المبادرات الأهلية وشكر المشاركين فيها.',
      en: 'A sample activity showing how community initiatives could be documented and participants thanked.',
    },
    body: {
      ar: ['يقترح النموذج قسمًا للأنشطة يوثّق المبادرات التطوعية بالتاريخ والمكان وعدد المشاركين، ويعلن عن موعد الحملة التالية.'],
      en: ['The prototype proposes an activities section that records volunteer initiatives with date, place and number of participants, and announces the next campaign.'],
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
      ar: ['يقترح النموذج نشر ملخص مختصر لكل لقاء عام، يتضمّن المحاور التي نوقشت والخطوات المتفق عليها.'],
      en: ['The prototype proposes publishing a short summary of each public meeting, with the topics discussed and the agreed next steps.'],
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
      ar: ['يوضّح هذا النموذج كيف يمكن الإعلان عن ورشة تدريبية لموظفي المجلس على نشر الإعلانات وتحديث البوابة، وعن نتائجها.'],
      en: ['This sample shows how a training workshop for council staff on publishing notices and updating the portal, and its results, could be announced.'],
    },
  },
  {
    slug: 'city-entrances-tree-planting',
    type: 'news',
    date: '2026-11-12',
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

  // ---------------------------------------------------------------------------------
  // Published reports (real). Summaries of third-party reporting, with sources.
  // Researched 17 December 2026. See docs/content-sources.md.
  // ---------------------------------------------------------------------------------
  {
    slug: 'dhi-qar-school-reopens',
    type: 'news',
    photo: 'reconstruction',
    date: '2026-06-20',
    category: { ar: 'التعليم', en: 'Education' },
    title: { ar: 'إعادة افتتاح ثانوية ذي قار بعد ترميمها', en: 'Dhi Qar Secondary School reopens after rehabilitation' },
    summary: {
      ar: 'شهدت كفرنبل في 20 حزيران 2026 فعالية إعادة افتتاح 50 مدرسة مرمّمة في محافظة إدلب، بدأت من ثانوية ذي قار.',
      en: 'On 20 June 2026 Kafranbel hosted the reopening of 50 rehabilitated schools in Idlib Governorate, starting at Dhi Qar Secondary School.',
    },
    body: {
      ar: [
        'ذكرت سانا أن السلطات المحلية في محافظة إدلب أعلنت في 20 حزيران 2026 إعادة افتتاح 50 مدرسة جرى ترميمها بدعم من حملة «الوفاء لإدلب». وأُقيمت الفعالية في كفرنبل بحضور وزير الطوارئ وإدارة الكوارث رائد الصالح ومحافظ إدلب محمد عبد الرحمن، وبدأت من ثانوية ذي قار.',
        'وبحسب الوكالة، خدمت المدرسة المنطقة نحو ستين عامًا قبل أن تتوقف عن العمل عدة سنوات. وشملت أعمال الترميم أكثر من 800 متر مربع، منها 21 غرفة صفية ومكاتب إدارية ومخبر.',
        'ونشرت منظمة رحمة حول العالم في 19 حزيران 2026 أن ترميم المدرسة جرى ضمن التزامها في حملة «الوفاء لإدلب».',
      ],
      en: [
        'SANA reported that local authorities in Idlib Governorate announced on 20 June 2026 the reopening of 50 schools rehabilitated with support from the “Loyalty to Idlib” campaign. The event was held in Kafranbel, attended by the Minister of Emergency and Disaster Management, Raed al-Saleh, and the Governor of Idlib, Mohammad Abdulrahman, and began at Dhi Qar School.',
        'According to the agency, the school had served the area for about sixty years before being out of use for several years. The rehabilitation covered more than 800 square metres, including 21 classrooms, administrative offices and a laboratory.',
        'Rahma Worldwide wrote on 19 June 2026 that the school was rehabilitated as part of its commitment to the “Loyalty to Idlib” campaign.',
      ],
    },
    sources: [
      { publisher: publishers.sana, title: 'Syria reopens 50 rehabilitated schools in Idlib', url: 'https://sana.sy/en/education/2324447/', published: '2026-06-20' },
      { publisher: publishers.rahma, title: 'A New Chapter Begins At Dhi Qar School', url: 'https://rahmaww.org/Blog-Details/17122/en/a-new-chapter-begins-at-dhi-qar-school', published: '2026-06-19' },
    ],
  },
  {
    slug: 'dhi-qar-school-rehabilitation-begins',
    type: 'news',
    date: '2026-01-30',
    category: { ar: 'التعليم', en: 'Education' },
    title: { ar: 'بدء أعمال ترميم ثانوية ذي قار', en: 'Work begins on rehabilitating Dhi Qar Secondary School' },
    summary: {
      ar: 'بدأت منظمة رحمة حول العالم ترميم ثانوية ذي قار في كفرنبل ضمن حملة «الوفاء لإدلب»، بحسب سانا.',
      en: 'Rahma Worldwide began rehabilitating Dhi Qar Secondary School in Kafranbel as part of the “Loyalty to Idlib” campaign, SANA reported.',
    },
    body: {
      ar: [
        'نشرت سانا في 30 كانون الثاني 2026 أن منظمة رحمة حول العالم بدأت أعمال ترميم ثانوية ذي قار في كفرنبل ضمن حملة «الوفاء لإدلب»، بإشراف محافظة إدلب.',
        'ونقلت الوكالة عن عبد الله الداني، عضو المكتب التنفيذي لمجلس مدينة كفرنبل، أن الثانوية هي الوحيدة في المنطقة وتخدم أكثر من 34 قرية، وأن ترميمها يساعد على عودة المهجّرين من المخيمات. وذكرت أن المدرسة تتسع لنحو 1500 طالب.',
        'وقال المسؤول الميداني في المنظمة غيث يوسف للوكالة إن المبنى تعرّض لدمار شبه كامل، واستُخدم لاحقًا موقعًا عسكريًا، وإن العمل يهدف إلى تجهيزه لاستقبال الطلاب مع بداية العام الدراسي التالي.',
      ],
      en: [
        'SANA reported on 30 January 2026 that Rahma Worldwide had begun rehabilitating Dhi Qar Secondary School in Kafranbel as part of the “Loyalty to Idlib” campaign, under the supervision of Idlib Governorate.',
        'The agency quoted Abdullah al-Dani, a member of the executive office of Kafranbel City Council, as saying the school is the only secondary school in the area and serves more than 34 villages, and that its repair supports the return of displaced people from the camps. It reported a capacity of about 1,500 students.',
        'Ghaith Yousef, the organisation’s field officer, told the agency the building had been almost completely destroyed and later used as a military position, and that the aim was to have it ready for students by the start of the next school year.',
      ],
    },
    sources: [
      { publisher: publishers.sana, title: 'بدء أعمال ترميم ثانوية ذي قار في مدينة كفرنبل بريف إدلب الجنوبي', url: 'https://sana.sy/governorates/2387419/', published: '2026-01-30' },
    ],
  },
  {
    slug: 'civil-defence-rubble-removal',
    type: 'news',
    date: '2025-11-13',
    category: { ar: 'إعادة الإعمار', en: 'Reconstruction' },
    title: { ar: 'حملة للدفاع المدني لإزالة الأنقاض في كفرنبل', en: 'Civil Defence campaign to clear rubble in Kafranbel' },
    summary: {
      ar: 'نشرت سانا تقريرًا مصوّرًا عن حملة للدفاع المدني لإزالة الأنقاض في المدينة.',
      en: 'SANA published a video report on a Civil Defence campaign to clear rubble in the city.',
    },
    body: {
      ar: [
        'نشرت سانا في 13 تشرين الثاني 2025 تقريرًا مصوّرًا بعنوان «حملة للدفاع المدني لإزالة الأنقاض في مدينة كفرنبل بريف إدلب».',
        'لا يتضمّن نص الصفحة تفاصيل عن مدة الحملة أو الأحياء التي شملتها، ولذلك يقتصر هذا الملخص على ما ورد في عنوان التقرير.',
      ],
      en: [
        'On 13 November 2025 SANA published a video report titled “Civil Defence campaign to remove rubble in the city of Kafranbel, Idlib countryside”.',
        'The page text gives no details on how long the campaign lasted or which neighbourhoods it covered, so this summary is limited to the report’s title.',
      ],
    },
    sources: [
      { publisher: publishers.sana, title: 'حملة للدفاع المدني لإزالة الأنقاض في مدينة كفرنبل بريف إدلب', url: 'https://sana.sy/video/2328402/', published: '2025-11-13' },
    ],
  },
  {
    slug: 'loyalty-to-kafranbel-campaign',
    type: 'news',
    date: '2025-10-31',
    category: { ar: 'إعادة الإعمار', en: 'Reconstruction' },
    title: { ar: 'حملة «وفاءً لكفرنبل» تجمع أكثر من 3 ملايين دولار', en: '“Loyalty to Kafranbel” campaign raises more than $3 million' },
    summary: {
      ar: 'أُطلقت الحملة الأهلية مساء 31 تشرين الأول 2025 لجمع التبرعات لإعادة تأهيل البنية التحتية والمرافق العامة في المدينة.',
      en: 'The community campaign was launched on the evening of 31 October 2025 to raise funds for rebuilding the city’s infrastructure and public facilities.',
    },
    body: {
      ar: [
        'ذكرت سانا أن حملة «وفاءً لكفرنبل» أُطلقت مساء 31 تشرين الأول 2025 من باحة مدرسة ذي قار المدمّرة وسط المدينة، بهدف إعادة تأهيل الخدمات والمرافق العامة وتسهيل عودة المهجّرين، وأن التبرعات المعلنة في أمسية الافتتاح تجاوزت ثلاثة ملايين دولار أمريكي.',
        'ونقلت الوكالة عن مدير الحملة فضل العكل أن في المدينة نحو 7000 منزل مدمّر، وأن نحو 40 مسجدًا ومدرسة تضررت. هذه الأرقام تصريحات منسوبة إليه، ولم نجد مصدرًا مستقلًا يؤكدها.',
        'لم يتضمّن ما اطّلعنا عليه من المصادر تفاصيل عن توزيع المبالغ على المشاريع أو الجهة التي تتولى صرفها.',
      ],
      en: [
        'SANA reported that the “Loyalty to Kafranbel” campaign was launched on the evening of 31 October 2025 in the courtyard of the destroyed Dhi Qar school in the city centre, to restore services and public facilities and help displaced people return, and that pledges announced on the opening evening exceeded three million US dollars.',
        'The agency quoted the campaign director, Fadel al-Akl, as saying that about 7,000 homes in the city were destroyed and around 40 mosques and schools damaged. These figures are his statements; we found no independent source confirming them.',
        'The sources we reviewed do not say how the funds will be allocated to projects or who administers them.',
      ],
    },
    sources: [
      { publisher: publishers.sana, title: 'حملة "وفاءً لكفرنبل" تجمع أكثر من 3 ملايين دولار لإعادة تأهيل المدينة ومرافقها العامة', url: 'https://sana.sy/governorates/2319464/', published: '2025-10-31' },
      { publisher: publishers.sana, title: 'Loyalty to Kafranbel’s fund raising collects over $3 million to rebuild the city', url: 'https://sana.sy/en/syria/2275311/', published: '2025-11-01' },
    ],
  },
  {
    slug: 'martyrs-of-kafranbel-bakery-opens',
    type: 'news',
    date: '2025-09-13',
    category: { ar: 'الخدمات المعيشية', en: 'Essential services' },
    title: { ar: 'افتتاح فرن «شهداء كفرنبل» في وسط المدينة', en: '“Martyrs of Kafranbel” bakery opens in the city centre' },
    summary: {
      ar: 'افتتحت مديرية التجارة الداخلية وحماية المستهلك في إدلب فرنًا لتأمين الخبز للعائدين والقرى المجاورة، بحسب سانا.',
      en: 'The Idlib Directorate of Internal Trade and Consumer Protection opened a bakery to supply bread to returning residents and nearby villages, SANA reported.',
    },
    body: {
      ar: [
        'ذكرت سانا في 13 أيلول 2025 أن مديرية التجارة الداخلية وحماية المستهلك في إدلب افتتحت فرن «شهداء كفرنبل» في وسط المدينة لتأمين الخبز للأهالي العائدين وللقرى المجاورة.',
        'ونقلت الوكالة عن مدير الفرن محمد الصواف أن طاقته الحالية نحو 3.5 أطنان من الطحين يوميًا، ويمكن رفعها إلى ما بين 5 و7 أطنان. ونقلت عن رئيس بلدية كفرنبل علاء الخطيب أن تزايد عدد السكان استدعى تسريع افتتاح الفرن.',
      ],
      en: [
        'SANA reported on 13 September 2025 that the Idlib Directorate of Internal Trade and Consumer Protection had opened the “Martyrs of Kafranbel” bakery in the city centre to supply bread to returning residents and nearby villages.',
        'The agency quoted the bakery manager, Mohammed al-Sawaf, as saying its current capacity is about 3.5 tonnes of flour a day and can be raised to between 5 and 7 tonnes. It quoted Kafranbel’s mayor, Alaa al-Khatib, as saying the growing population made it necessary to open the bakery quickly.',
      ],
    },
    sources: [
      { publisher: publishers.sana, title: 'افتتاح فرن شهداء كفرنبل لتأمين الخبز للعائدين وتحسين الواقع المعيشي بإدلب', url: 'https://sana.sy/governorates/2284770/', published: '2025-09-13' },
    ],
  },
  {
    slug: 'health-centre-rehabilitation-begins',
    type: 'news',
    photo: 'health-centre',
    date: '2025-09-10',
    category: { ar: 'الصحة', en: 'Health' },
    title: { ar: 'بدء ترميم مركز كفرنبل الصحي', en: 'Rehabilitation of Kafranbel Health Centre begins' },
    summary: {
      ar: 'بدأت مديرية الصحة في إدلب أعمال ترميم المركز الصحي في المدينة، بحسب سانا.',
      en: 'The Idlib Health Directorate began rehabilitating the city’s health centre, SANA reported.',
    },
    body: {
      ar: [
        'نشرت سانا في 10 أيلول 2025 خبرًا ومعرض صور عن بدء مديرية الصحة في إدلب أعمال ترميم مركز كفرنبل الصحي، بهدف تأمين الرعاية الصحية للأهالي.',
        'لم نجد في المصادر المتاحة تفاصيل عن حجم الأعمال أو موعد انتهائها، ولا خبرًا لاحقًا عن إعادة افتتاح المركز.',
      ],
      en: [
        'On 10 September 2025 SANA published a report and photo gallery on the Idlib Health Directorate beginning work to rehabilitate Kafranbel Health Centre, to provide health care for residents.',
        'The sources we found give no details on the scope of the work or its completion date, and no later report on the centre reopening.',
      ],
    },
    sources: [
      { publisher: publishers.sana, title: 'مديرية الصحة في إدلب تبدأ أعمال ترميم مركز كفرنبل الصحي لتأمين رعاية صحية للأهالي', url: 'https://sana.sy/photos/2282929/', published: '2025-09-10' },
      { publisher: publishers.sana, title: 'بدء أعمال ترميم مركز كفرنبل الصحي بريف إدلب الجنوبي', url: 'https://sana.sy/governorates/2282636/', published: '2025-09-10' },
    ],
  },
  {
    slug: 'qantara-report-returns-2025',
    type: 'news',
    date: '2025-09-04',
    category: { ar: 'العودة', en: 'Returns' },
    title: { ar: 'تقرير صحفي: عودة محدودة إلى كفرنبل في ربيع 2025', en: 'Press report: limited returns to Kafranbel in spring 2025' },
    summary: {
      ar: 'زارت الصحفية كريستين هيلبيرغ كفرنبل أواخر نيسان 2025، ونقلت تقديرات الأهالي لعدد العائدين ومخاطر الألغام وكلفة إصلاح البنية التحتية.',
      en: 'Journalist Kristin Helberg visited Kafranbel in late April 2025 and reported residents’ estimates of returns, the danger of mines and the cost of repairing infrastructure.',
    },
    body: {
      ar: [
        'نشر موقع قنطرة في 4 أيلول 2025 تقريرًا للصحفية كريستين هيلبيرغ عن زيارتها كفرنبل أواخر نيسان 2025. ونقل التقرير عن أحد الأهالي تقديره أن نحو 200 عائلة عادت إلى المدينة حتى ذلك الوقت، وأنه يُبقي عائلته في المخيم في الوقت الحالي بسبب خطر الألغام.',
        'وذكر التقرير أن فريق ملهم التطوعي قدّر كلفة إصلاح البنية التحتية وحدها بنحو 2.5 مليون دولار، ونقل عن عضو سابق في المجلس المحلي أن إعادة فتح المدارس قد تتيح عودة نحو 40 في المئة من المهجّرين الذين يمكن ترميم بيوتهم.',
        'الأرقام الواردة في التقرير تقديرات لأصحابها وتعود إلى ربيع 2025، وقد تغيّر الوضع منذ ذلك الحين.',
      ],
      en: [
        'On 4 September 2025 Qantara.de published a report by journalist Kristin Helberg on her visit to Kafranbel in late April 2025. It quoted a resident estimating that about 200 families had returned by then, who said he was keeping his family in a camp for now because of the danger of mines.',
        'The report said the Molham Volunteering Team had estimated the cost of repairing the infrastructure alone at about 2.5 million dollars, and quoted a former local council member as saying that reopening schools could allow around 40 per cent of displaced people with repairable homes to return.',
        'The figures are estimates by the people quoted and date from spring 2025; the situation may have changed since.',
      ],
    },
    sources: [
      { publisher: publishers.qantara, title: 'Kafr Nabl, Syria: Traces of the revolution (Kristin Helberg)', url: 'https://qantara.de/en/article/kafr-nabl-syria-traces-revolution', published: '2025-09-04' },
    ],
  },
];

/** Real items summarising published reports, newest first. */
export const reportedNews = newsItems.filter((n) => n.sources?.length).sort((a, b) => b.date.localeCompare(a.date));

export const sortedNews = [...newsItems].sort((a, b) => b.date.localeCompare(a.date));

export function getNews(slug: string) {
  return newsItems.find((n) => n.slug === slug);
}
