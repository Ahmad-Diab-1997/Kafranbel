import type { L10n, L10nList } from '../i18n';
import type { IconName } from '../components/icons';
import { publishers, type SourceRef } from './sources';

/**
 * Projects.
 *
 * Items WITHOUT `sources` are DEMONSTRATIONS of how the council could present its work.
 * They are not real municipal projects, carry no budgets and are labelled "sample content".
 *
 * Items WITH `sources` are real works in Kafranbel reported by third parties. They are
 * carried out by the bodies named in `implementer`, not presented as council projects, and
 * their status is only as recent as the latest source (`statusNote`).
 */
export type ProjectStatus = 'planned' | 'progress' | 'done';
export type ProjectCategory = 'infrastructure' | 'roads' | 'lighting' | 'cleanliness' | 'public-spaces' | 'water' | 'urban' | 'education' | 'health';

export const projectCategories: Record<ProjectCategory, { label: L10n; icon: IconName; tone: string }> = {
  infrastructure: { label: { ar: 'البنية التحتية', en: 'Infrastructure' }, icon: 'hammer', tone: 'coast' },
  roads: { label: { ar: 'تأهيل الطرق', en: 'Road rehabilitation' }, icon: 'road', tone: 'aramos' },
  lighting: { label: { ar: 'الإنارة العامة', en: 'Public lighting' }, icon: 'lamp', tone: 'gold' },
  cleanliness: { label: { ar: 'النظافة', en: 'Cleanliness' }, icon: 'recycle', tone: 'pineal' },
  'public-spaces': { label: { ar: 'المساحات العامة', en: 'Public spaces' }, icon: 'park', tone: 'pineal' },
  water: { label: { ar: 'شبكات المياه', en: 'Water infrastructure' }, icon: 'water', tone: 'coast' },
  urban: { label: { ar: 'التنمية العمرانية', en: 'Urban development' }, icon: 'city', tone: 'mulbrys' },
  education: { label: { ar: 'التعليم', en: 'Education' }, icon: 'building', tone: 'aramos' },
  health: { label: { ar: 'الصحة', en: 'Health' }, icon: 'heart', tone: 'mulbrys' },
};

export interface Project {
  slug: string;
  category: ProjectCategory;
  status: ProjectStatus;
  title: L10n;
  summary: L10n;
  body: L10nList;
  goals: L10nList;
  location: L10n;
  /** Photo slot id from data/photos.ts, shown once a permitted photograph exists. */
  photo?: string;
  featured?: boolean;
  /** Real projects only: published reports the entry is based on. */
  sources?: SourceRef[];
  /** Real projects only: who carries out the work, as named by the sources. */
  implementer?: L10n;
  /** Real projects only: how current the status is. */
  statusNote?: L10n;
}

export const projects: Project[] = [
  {
    slug: 'main-roads-rehabilitation',
    category: 'roads',
    status: 'progress',
    title: { ar: 'إعادة تأهيل الشوارع الرئيسية في وسط المدينة', en: 'Rehabilitating the main streets of the city centre' },
    summary: {
      ar: 'مثال على عرض مشروع لترميم الطبقة الإسفلتية وإصلاح الأرصفة وتحسين تصريف مياه الأمطار في المحاور الرئيسية.',
      en: 'An example of presenting a project to resurface the main axes, repair pavements and improve storm drainage.',
    },
    body: {
      ar: [
        'يوضّح هذا المثال كيف يمكن للمجلس أن يعرض مشروعًا خدميًا للأهالي بلغة واضحة: ما المشكلة، وما الأعمال المخطط لها، وأين تجري، ومتى يُتوقّع أن تنتهي.',
        'تُستبدل هذه البيانات التجريبية بمعلومات المشروع الفعلية بعد اعتمادها من المجلس، مع صور قبل التنفيذ وبعده، وتحديثات دورية لمراحل العمل.',
      ],
      en: [
        'This example shows how the council could present a public-works project to residents in plain language: the problem, the planned works, where they take place and when they are expected to finish.',
        'This sample data would be replaced with actual project information once approved by the council, with before-and-after photographs and regular progress updates.',
      ],
    },
    goals: {
      ar: ['تسهيل حركة المركبات والمشاة.', 'الحد من تجمّع مياه الأمطار شتاءً.', 'تحسين سلامة الأرصفة لكبار السن والأطفال.'],
      en: ['Easier movement for vehicles and pedestrians.', 'Less standing rainwater in winter.', 'Safer pavements for older people and children.'],
    },
    location: { ar: 'وسط المدينة (موقع توضيحي)', en: 'City centre (illustrative location)' },
  },
  {
    slug: 'solar-street-lighting',
    category: 'lighting',
    status: 'planned',
    title: { ar: 'إنارة الشوارع بالطاقة الشمسية', en: 'Solar-powered street lighting' },
    summary: {
      ar: 'مثال على مشروع لتركيب أعمدة إنارة تعمل بالطاقة الشمسية في الشوارع الحيوية ومحيط المدارس.',
      en: 'An example project to install solar-powered lighting on busy streets and around schools.',
    },
    body: {
      ar: ['يعرض هذا المثال مشروع إنارة يعتمد على الطاقة الشمسية لتقليل الاعتماد على الشبكة، مع خريطة للمواقع المقترحة وأولويات التنفيذ.', 'تُحدَّد المواقع والكميات الفعلية من قبل المجلس والجهات الفنية المختصة.'],
      en: ['This example presents a lighting project based on solar power to reduce dependence on the grid, with a map of proposed sites and priorities.', 'Actual sites and quantities would be set by the council and the competent technical bodies.'],
    },
    goals: {
      ar: ['تعزيز السلامة ليلًا.', 'خفض تكاليف التشغيل.', 'إعطاء الأولوية لمحيط المدارس والمراكز الصحية.'],
      en: ['Better safety at night.', 'Lower running costs.', 'Priority for areas around schools and health centres.'],
    },
    location: { ar: 'شوارع متعددة (تُحدَّد لاحقًا)', en: 'Several streets (to be determined)' },
  },
  {
    slug: 'neighbourhood-cleanliness-campaign',
    category: 'cleanliness',
    status: 'done',
    title: { ar: 'حملة النظافة في الأحياء', en: 'Neighbourhood clean-up campaign' },
    summary: {
      ar: 'مثال على عرض حملة نظافة بمشاركة المتطوعين والفرق البلدية، مع حصيلة الأعمال المنجزة.',
      en: 'An example of presenting a clean-up campaign with volunteers and municipal teams, including its outcomes.',
    },
    body: {
      ar: ['يُظهر هذا المثال كيف يمكن توثيق الحملات المجتمعية وشكر المشاركين فيها، وتشجيع الأهالي على الانضمام إلى الحملات القادمة.'],
      en: ['This example shows how community campaigns could be documented, participants thanked and residents encouraged to join future campaigns.'],
    },
    goals: {
      ar: ['إزالة نقاط تراكم النفايات.', 'تعزيز المشاركة المجتمعية.', 'نشر الوعي البيئي.'],
      en: ['Clearing waste build-up points.', 'Encouraging community participation.', 'Raising environmental awareness.'],
    },
    location: { ar: 'أحياء المدينة (موقع توضيحي)', en: 'City neighbourhoods (illustrative)' },
  },
  {
    slug: 'water-network-maintenance',
    category: 'water',
    status: 'progress',
    title: { ar: 'صيانة شبكة مياه الشرب', en: 'Drinking-water network maintenance' },
    summary: {
      ar: 'مثال على متابعة أعمال صيانة الخطوط وإصلاح التسربات بالتنسيق مع الجهات المختصة بالمياه.',
      en: 'An example of tracking pipe maintenance and leak repairs in coordination with the water authorities.',
    },
    body: {
      ar: ['يعرض هذا المثال طريقة إطلاع الأهالي على أعمال الصيانة وما قد يرافقها من انقطاعات مؤقتة، مع مواعيد تقريبية وقنوات للاستفسار.'],
      en: ['This example shows how residents could be informed about maintenance works and any temporary interruptions, with approximate timings and channels for questions.'],
    },
    goals: {
      ar: ['الحد من الهدر والتسربات.', 'إعلام مسبق بأي انقطاع.', 'تنسيق واضح بين الجهات.'],
      en: ['Reducing waste and leaks.', 'Advance notice of any interruption.', 'Clear coordination between bodies.'],
    },
    location: { ar: 'يُحدَّد لاحقًا', en: 'To be determined' },
  },
  {
    slug: 'public-square-renewal',
    category: 'public-spaces',
    status: 'planned',
    title: { ar: 'تجديد ساحة عامة ومساحة خضراء', en: 'Renewing a public square and green space' },
    summary: {
      ar: 'مثال على مشروع لتهيئة ساحة عامة بمقاعد وتشجير وإنارة، لتكون مكانًا آمنًا للعائلات.',
      en: 'An example project to furnish a public square with seating, trees and lighting as a safe place for families.',
    },
    body: {
      ar: ['يوضّح هذا المثال كيف يمكن عرض تصميم مقترح لمساحة عامة وجمع ملاحظات الأهالي عليه قبل التنفيذ.'],
      en: ['This example shows how a proposed design for a public space could be shared to collect residents’ comments before work starts.'],
    },
    goals: {
      ar: ['مساحة آمنة للعائلات والأطفال.', 'زيادة الغطاء النباتي.', 'إشراك الأهالي في التصميم.'],
      en: ['A safe space for families and children.', 'More greenery.', 'Involving residents in the design.'],
    },
    location: { ar: 'يُحدَّد لاحقًا', en: 'To be determined' },
  },
  {
    slug: 'public-buildings-rehabilitation',
    category: 'infrastructure',
    status: 'planned',
    title: { ar: 'تأهيل مبانٍ خدمية عامة', en: 'Rehabilitating public service buildings' },
    summary: {
      ar: 'مثال على عرض أعمال ترميم مبانٍ خدمية متضررة وإعادتها إلى الخدمة.',
      en: 'An example of presenting repair works to damaged service buildings and returning them to use.',
    },
    body: {
      ar: ['يوضّح هذا المثال كيف يمكن عرض أولويات إعادة تأهيل المرافق العامة بشفافية، وربطها بالشركاء الداعمين بعد موافقتهم على ذكرهم.'],
      en: ['This example shows how priorities for rehabilitating public facilities could be presented transparently, and linked to supporting partners once they agree to be named.'],
    },
    goals: {
      ar: ['إعادة الخدمات الأساسية إلى المدينة.', 'وضوح الأولويات أمام الأهالي.'],
      en: ['Bringing essential services back to the city.', 'Clear priorities for residents.'],
    },
    location: { ar: 'مواقع متعددة (تُحدَّد لاحقًا)', en: 'Several sites (to be determined)' },
  },
  {
    slug: 'urban-planning-update',
    category: 'urban',
    status: 'planned',
    title: { ar: 'تحديث المخطط التنظيمي', en: 'Updating the city’s zoning plan' },
    summary: {
      ar: 'مثال على عرض مراحل تحديث المخطط التنظيمي ومشاركة الأهالي في الملاحظات.',
      en: 'An example of presenting the stages of a zoning-plan update and gathering residents’ comments.',
    },
    body: {
      ar: ['يعرض هذا المثال كيف يمكن للمجلس نشر مراحل التخطيط العمراني ومواعيد تقديم الملاحظات والاعتراضات، لأن هذه القرارات تمسّ ممتلكات الأهالي مباشرة.'],
      en: ['This example shows how the council could publish the stages of urban planning and the timetable for comments and objections, since these decisions directly affect residents’ property.'],
    },
    goals: {
      ar: ['تنظيم التوسع العمراني.', 'حماية الأراضي الزراعية.', 'إشراك الأهالي في الملاحظات.'],
      en: ['Orderly urban growth.', 'Protecting farmland.', 'Involving residents in comments.'],
    },
    location: { ar: 'حدود المدينة الإدارية', en: 'The city’s administrative area' },
  },

  // ---------------------------------------------------------------------------------
  // Reported projects (real), carried out by other bodies. Researched 17 December 2026.
  // ---------------------------------------------------------------------------------
  {
    slug: 'dhi-qar-secondary-school',
    category: 'education',
    photo: 'reconstruction',
    status: 'done',
    featured: true,
    title: { ar: 'ترميم ثانوية ذي قار', en: 'Rehabilitation of Dhi Qar Secondary School' },
    summary: {
      ar: 'ترميم الثانوية التي تقول سانا إنها تخدم أكثر من 34 قرية، وأُعيد افتتاحها في حزيران 2026.',
      en: 'Repair of the secondary school that SANA says serves more than 34 villages; it reopened in June 2026.',
    },
    body: {
      ar: [
        'بدأت منظمة رحمة حول العالم أعمال الترميم في كانون الثاني 2026 ضمن حملة «الوفاء لإدلب» وبإشراف محافظة إدلب، بحسب سانا. وكان المبنى قد تعرّض لدمار شبه كامل واستُخدم موقعًا عسكريًا.',
        'وفي 20 حزيران 2026 أُعيد افتتاح المدرسة ضمن فعالية شملت 50 مدرسة مرمّمة في المحافظة. وشملت الأعمال أكثر من 800 متر مربع، منها 21 غرفة صفية ومكاتب إدارية ومخبر.',
      ],
      en: [
        'Rahma Worldwide began the work in January 2026 as part of the “Loyalty to Idlib” campaign and under the supervision of Idlib Governorate, SANA reported. The building had been almost completely destroyed and used as a military position.',
        'On 20 June 2026 the school reopened at an event covering 50 rehabilitated schools in the governorate. The work covered more than 800 square metres, including 21 classrooms, administrative offices and a laboratory.',
      ],
    },
    goals: {
      ar: ['إعادة الثانوية الوحيدة في المنطقة إلى الخدمة (بحسب عضو المكتب التنفيذي للمجلس في تصريح لسانا).', 'استيعاب نحو 1500 طالب.', 'دعم عودة المهجّرين من المخيمات.'],
      en: ['Returning the area’s only secondary school to use (according to a member of the council’s executive office, speaking to SANA).', 'Capacity for about 1,500 students.', 'Supporting the return of displaced families from the camps.'],
    },
    location: { ar: 'وسط مدينة كفرنبل', en: 'Kafranbel city centre' },
    implementer: { ar: 'منظمة رحمة حول العالم، ضمن حملة «الوفاء لإدلب» وبإشراف محافظة إدلب', en: 'Rahma Worldwide, within the “Loyalty to Idlib” campaign, supervised by Idlib Governorate' },
    statusNote: { ar: 'أُعيد الافتتاح في 20 حزيران 2026 بحسب سانا.', en: 'Reopened on 20 June 2026, according to SANA.' },
    sources: [
      { publisher: publishers.sana, title: 'بدء أعمال ترميم ثانوية ذي قار في مدينة كفرنبل بريف إدلب الجنوبي', url: 'https://sana.sy/governorates/2387419/', published: '2026-01-30' },
      { publisher: publishers.sana, title: 'Syria reopens 50 rehabilitated schools in Idlib', url: 'https://sana.sy/en/education/2324447/', published: '2026-06-20' },
      { publisher: publishers.rahma, title: 'A New Chapter Begins At Dhi Qar School', url: 'https://rahmaww.org/Blog-Details/17122/en/a-new-chapter-begins-at-dhi-qar-school', published: '2026-06-19' },
    ],
  },
  {
    slug: 'kafranbel-health-centre',
    category: 'health',
    photo: 'health-centre',
    status: 'progress',
    title: { ar: 'ترميم مركز كفرنبل الصحي', en: 'Rehabilitation of Kafranbel Health Centre' },
    summary: {
      ar: 'أعمال ترميم بدأتها مديرية الصحة في إدلب في أيلول 2025، ولم نجد خبرًا لاحقًا عن انتهائها.',
      en: 'Work started by the Idlib Health Directorate in September 2025; we found no later report of its completion.',
    },
    body: {
      ar: [
        'نشرت سانا في 10 أيلول 2025 أن مديرية الصحة في إدلب بدأت ترميم مركز كفرنبل الصحي لتأمين الرعاية الصحية للأهالي. ولا تذكر المصادر المتاحة حجم الأعمال أو موعد انتهائها.',
        'وتظهر في صورة لسانا من الموقع لافتة «مشروع ترميم المراكز الصحية بريف إدلب الجنوبي» باسم وزارة الصحة ومديرية صحة إدلب، تذكر كفرنبل بين عدة مراكز منها سراقب وخان السبل، وأن التنفيذ لشركة الراقي للإنشاءات.',
      ],
      en: [
        'SANA reported on 10 September 2025 that the Idlib Health Directorate had begun rehabilitating Kafranbel Health Centre to provide health care for residents. The available sources give neither the scope of the work nor a completion date.',
        'A SANA photograph from the site shows a sign of the Ministry of Health and the Idlib Health Directorate for a “project to rehabilitate health centres in southern rural Idlib”. It lists Kafranbel among several centres, including Saraqib and Khan al-Subul, and names Al-Raqi Construction as the contractor.',
      ],
    },
    goals: {
      ar: ['تأمين الرعاية الصحية الأولية لأهالي المدينة (بحسب عنوان خبر سانا).'],
      en: ['Providing primary health care for residents (as stated in SANA’s headline).'],
    },
    location: { ar: 'كفرنبل (الموقع التفصيلي غير مذكور في المصدر)', en: 'Kafranbel (exact site not given in the source)' },
    implementer: { ar: 'مديرية الصحة في إدلب؛ التنفيذ: شركة الراقي للإنشاءات (بحسب لافتة المشروع)', en: 'Idlib Health Directorate; contractor: Al-Raqi Construction (according to the project sign)' },
    statusNote: { ar: 'آخر معلومة منشورة وجدناها: بدء الأعمال في 10 أيلول 2025.', en: 'Latest published information we found: work began on 10 September 2025.' },
    sources: [
      { publisher: publishers.sana, title: 'مديرية الصحة في إدلب تبدأ أعمال ترميم مركز كفرنبل الصحي لتأمين رعاية صحية للأهالي', url: 'https://sana.sy/photos/2282929/', published: '2025-09-10' },
    ],
  },
  {
    slug: 'al-qalb-al-kabeer-school',
    category: 'education',
    photo: 'qalb-kabeer-school',
    status: 'progress',
    title: { ar: 'بناء مدرسة القلب الكبير', en: 'Construction of Al-Qalb Al-Kabeer School' },
    summary: {
      ar: 'مدرسة قيد البناء والتجهيز في كفرنبل، بحسب جمعية IRVD في حزيران 2026.',
      en: 'A school under construction and being equipped in Kafranbel, according to IRVD in June 2026.',
    },
    body: {
      ar: [
        'ذكرت جمعية حماية ضحايا الحروب والكوارث (IRVD) في صفحة حُدّثت في 28 حزيران 2026 أن أعمال البناء والتجهيز مستمرة في مدرسة القلب الكبير بكفرنبل، وأن المخطط يشمل صفوفًا ومخابر ومكتبات ومساحات للأنشطة. ولا تذكر الصفحة موعدًا للانتهاء ولا أرقامًا.',
        'وتحمل لافتة المشروع في الموقع عنوان «مشروع بناء وتجهيز مدرسة القلب الكبير في مدينة كفرنبل»، وعليها شعارات محافظة إدلب ووزارة التربية والتعليم ومؤسسة القلب الكبير وجمعية IRVD.',
      ],
      en: [
        'IRVD wrote on a page updated on 28 June 2026 that construction and equipping were continuing at Al-Qalb Al-Kabeer School in Kafranbel, with classrooms, laboratories, libraries and activity spaces planned. The page gives no completion date or figures.',
        'The sign at the site reads “Project to build and equip Al-Qalb Al-Kabeer School in the city of Kafranbel” and carries the logos of Idlib Governorate, the Ministry of Education, The Big Heart Foundation and IRVD.',
      ],
    },
    goals: {
      ar: ['صفوف دراسية ومخابر ومكتبات ومساحات للأنشطة (بحسب الجهة المنفّذة).'],
      en: ['Classrooms, laboratories, libraries and activity spaces (according to the implementing organisation).'],
    },
    location: { ar: 'كفرنبل (الموقع التفصيلي غير مذكور في المصدر)', en: 'Kafranbel (exact site not given in the source)' },
    implementer: { ar: 'جمعية IRVD، وعلى لافتة المشروع أيضًا: محافظة إدلب ووزارة التربية والتعليم ومؤسسة القلب الكبير', en: 'IRVD; the project sign also shows Idlib Governorate, the Ministry of Education and The Big Heart Foundation' },
    statusNote: { ar: 'الحالة كما وردت في صفحة الجهة المنفّذة بتاريخ 28 حزيران 2026.', en: 'Status as given on the implementing organisation’s page, updated 28 June 2026.' },
    sources: [
      { publisher: publishers.irvd, title: 'Al-Qalb Al-Kabeer School in Kafr Nabl… Stones of Hope Rising Again', url: 'https://alameen.ngo/al-qalb-al-kabeer-school-in-kafr-nabl-stones-of-hope-rising-again/', published: '2026-06-28' },
    ],
  },
];

/** Real, source-backed projects first, then the demonstrations. */
export const sortedProjects = [...projects.filter((p) => p.sources?.length), ...projects.filter((p) => !p.sources?.length)];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
