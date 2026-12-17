import type { L10n, L10nList } from '../i18n';
import type { IconName } from '../components/icons';

/**
 * DEMONSTRATION projects. They illustrate how the council could present its work.
 * They are not real municipal projects, carry no budgets, and every one is rendered
 * with a "sample content" label.
 */
export type ProjectStatus = 'planned' | 'progress' | 'done';
export type ProjectCategory = 'infrastructure' | 'roads' | 'lighting' | 'cleanliness' | 'public-spaces' | 'water' | 'urban';

export const projectCategories: Record<ProjectCategory, { label: L10n; icon: IconName; tone: string }> = {
  infrastructure: { label: { ar: 'البنية التحتية', en: 'Infrastructure' }, icon: 'hammer', tone: 'coast' },
  roads: { label: { ar: 'تأهيل الطرق', en: 'Road rehabilitation' }, icon: 'road', tone: 'aramos' },
  lighting: { label: { ar: 'الإنارة العامة', en: 'Public lighting' }, icon: 'lamp', tone: 'gold' },
  cleanliness: { label: { ar: 'النظافة', en: 'Cleanliness' }, icon: 'recycle', tone: 'pineal' },
  'public-spaces': { label: { ar: 'المساحات العامة', en: 'Public spaces' }, icon: 'park', tone: 'pineal' },
  water: { label: { ar: 'شبكات المياه', en: 'Water infrastructure' }, icon: 'water', tone: 'coast' },
  urban: { label: { ar: 'التنمية العمرانية', en: 'Urban development' }, icon: 'city', tone: 'mulbrys' },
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
}

export const projects: Project[] = [
  {
    slug: 'main-roads-rehabilitation',
    category: 'roads',
    status: 'progress',
    featured: true,
    photo: 'streets',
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
    photo: 'community',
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
    photo: 'public-space',
    title: { ar: 'تجديد ساحة عامة ومساحة خضراء', en: 'Renewing a public square and green space' },
    summary: {
      ar: 'مثال على مشروع لتهيئة ساحة عامة بمقاعد وتشجير وإنارة، لتكون مكانًا آمنًا للعائلات.',
      en: 'An example project to furnish a public square with seating, trees and lighting as a safe place for families.',
    },
    body: {
      ar: ['يوضّح هذا المثال كيف يمكن عرض تصميم مقترح لمساحة عامة وأخذ آراء الأهالي فيه قبل التنفيذ، بما يعزّز المشاركة في القرار المحلي.'],
      en: ['This example shows how a proposed design for a public space could be shared for residents’ views before implementation, encouraging participation in local decisions.'],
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
    photo: 'panorama',
    title: { ar: 'تحديث المخطط التنظيمي', en: 'Updating the city’s zoning plan' },
    summary: {
      ar: 'مثال على عرض مراحل تحديث المخطط التنظيمي ومشاركة الأهالي في الملاحظات.',
      en: 'An example of presenting the stages of a zoning-plan update and gathering residents’ comments.',
    },
    body: {
      ar: ['يعرض هذا المثال كيف يمكن للمجلس نشر مراحل التخطيط العمراني ومواعيد الاعتراض والملاحظات، بما يحقق الشفافية في قضايا تمسّ ممتلكات الأهالي مباشرة.'],
      en: ['This example shows how the council could publish urban-planning stages and the timetable for comments and objections — transparency on matters that directly affect residents’ property.'],
    },
    goals: {
      ar: ['تنظيم التوسع العمراني.', 'حماية الأراضي الزراعية.', 'إشراك الأهالي في الملاحظات.'],
      en: ['Orderly urban growth.', 'Protecting farmland.', 'Involving residents in comments.'],
    },
    location: { ar: 'حدود المدينة الإدارية', en: 'The city’s administrative area' },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
