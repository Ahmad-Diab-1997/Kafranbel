import type { L10n, L10nList } from '../i18n';
import type { IconName } from '../components/icons';

/**
 * Municipal services directory. These describe how each service COULD be offered
 * through the portal. None is operational online in the prototype, and the step
 * lists are indicative until the council approves its own procedures.
 */
export interface Service {
  slug: string;
  icon: IconName;
  title: L10n;
  summary: L10n;
  description: L10n;
  steps: L10nList;
  prepare: L10nList;
  department: L10n;
  /** Highlighted in the homepage quick-access band. */
  quick?: boolean;
}

export const services: Service[] = [
  {
    slug: 'administrative',
    icon: 'building',
    quick: true,
    title: { ar: 'الخدمات الإدارية', en: 'Administrative services' },
    summary: { ar: 'المعاملات والإفادات والطلبات الإدارية التي يقدّمها المجلس للمواطنين.', en: 'Certificates, statements and administrative requests handled by the council.' },
    description: {
      ar: 'تجمع هذه الخدمة المعاملات الإدارية اليومية التي يراجع المواطنون المجلس من أجلها، مع توضيح خطوات كل معاملة والجهة المختصة بها، بهدف تقليل المراجعات المتكررة واختصار الوقت.',
      en: 'This service gathers the everyday administrative transactions residents bring to the council, explaining the steps for each and the office responsible, to reduce repeat visits and save time.',
    },
    steps: {
      ar: ['الاطلاع على دليل المعاملة ومتطلباتها في البوابة.', 'تجهيز الوثائق المطلوبة قبل المراجعة.', 'تقديم الطلب في مبنى المجلس أو عبر البوابة عند تفعيل الخدمة.', 'متابعة حالة الطلب واستلام النتيجة.'],
      en: ['Read the transaction guide and its requirements on the portal.', 'Prepare the required documents before visiting.', 'Submit the request at the council building, or online once the service is activated.', 'Track the request and collect the result.'],
    },
    prepare: {
      ar: ['البطاقة الشخصية أو ما يقوم مقامها.', 'الوثائق المتعلقة بموضوع الطلب.', 'وسيلة تواصل فعّالة لمتابعة الطلب.'],
      en: ['Personal ID or an accepted equivalent.', 'Documents related to the request.', 'A working contact number or email for follow-up.'],
    },
    department: { ar: 'قسم الشؤون الإدارية', en: 'Administrative Affairs Department' },
  },
  {
    slug: 'complaints',
    icon: 'message',
    quick: true,
    title: { ar: 'شكاوى ومقترحات المواطنين', en: 'Complaints and suggestions' },
    summary: { ar: 'قناة واضحة لإيصال الشكاوى والملاحظات والمقترحات إلى المجلس ومتابعتها.', en: 'A clear channel for raising complaints, observations and suggestions, and following them up.' },
    description: {
      ar: 'تتيح هذه الخدمة للمواطن إيصال شكواه أو ملاحظته أو مقترحه إلى الجهة المختصة في المجلس، مع رقم مرجعي لمتابعتها، بما يعزّز الشفافية والثقة بين المجلس والأهالي.',
      en: 'Residents can send a complaint, observation or suggestion to the responsible office, with a reference number to follow it up — strengthening transparency and trust between the council and the community.',
    },
    steps: {
      ar: ['اختيار نوع الملاحظة: شكوى أو مقترح أو بلاغ عن مشكلة خدمية.', 'وصف المشكلة وتحديد موقعها بدقة، وإرفاق صورة إن أمكن.', 'استلام رقم مرجعي لمتابعة الحالة.', 'إشعار المواطن بالإجراء المتخذ.'],
      en: ['Choose the type: complaint, suggestion or report of a service problem.', 'Describe the issue and its exact location, attaching a photo where possible.', 'Receive a reference number to track the case.', 'Be notified of the action taken.'],
    },
    prepare: {
      ar: ['وصف واضح للمشكلة.', 'الموقع أو أقرب معلم معروف.', 'صورة توضيحية عند الإمكان.'],
      en: ['A clear description of the problem.', 'The location or nearest known landmark.', 'A photo where possible.'],
    },
    department: { ar: 'مكتب العلاقات العامة وشؤون المواطنين', en: 'Public Relations and Citizens’ Affairs Office' },
  },
  {
    slug: 'cleanliness',
    icon: 'recycle',
    quick: true,
    title: { ar: 'النظافة وإدارة النفايات', en: 'Cleanliness and waste management' },
    summary: { ar: 'مواعيد جمع النفايات، والإبلاغ عن تراكمها، وحملات النظافة في الأحياء.', en: 'Collection schedules, reporting build-ups and neighbourhood clean-up campaigns.' },
    description: {
      ar: 'تعرض الخدمة جداول جمع النفايات حسب الأحياء، وتتيح الإبلاغ عن نقاط التراكم، وتعلن عن حملات النظافة التطوعية والبلدية، حرصًا على بيئة صحية لأهالي المدينة.',
      en: 'Shows waste-collection schedules by neighbourhood, lets residents report build-up points and announces municipal and volunteer clean-up campaigns, for a healthier city.',
    },
    steps: {
      ar: ['الاطلاع على جدول الجمع الخاص بالحي.', 'الإبلاغ عن نقطة تراكم مع تحديد موقعها.', 'متابعة معالجة البلاغ.'],
      en: ['Check the collection schedule for your neighbourhood.', 'Report a build-up point with its location.', 'Follow up on how the report was handled.'],
    },
    prepare: {
      ar: ['اسم الحي أو الشارع.', 'صورة للموقع عند الإمكان.'],
      en: ['The neighbourhood or street name.', 'A photo of the site where possible.'],
    },
    department: { ar: 'قسم النظافة والخدمات البيئية', en: 'Cleanliness and Environmental Services Department' },
  },
  {
    slug: 'roads',
    icon: 'road',
    quick: true,
    title: { ar: 'الطرق والأرصفة', en: 'Roads and pavements' },
    summary: { ar: 'الإبلاغ عن الحفر والأضرار ومتابعة أعمال تأهيل الطرق والأرصفة.', en: 'Report potholes and damage, and follow road and pavement rehabilitation works.' },
    description: {
      ar: 'تتيح الخدمة الإبلاغ عن أضرار الطرق والأرصفة وتصريف مياه الأمطار، وتعرض أعمال التأهيل الجارية والمخطط لها مع مواقعها، ليعرف الأهالي ما يجري في شوارعهم.',
      en: 'Report damage to roads, pavements and storm drainage, and see ongoing and planned rehabilitation works and their locations, so residents know what is happening on their streets.',
    },
    steps: {
      ar: ['تحديد موقع الضرر على الخريطة أو بوصف دقيق.', 'إرفاق صورة توضيحية.', 'متابعة إدراج البلاغ ضمن خطة الصيانة.'],
      en: ['Mark the damage on the map or describe it precisely.', 'Attach a photo.', 'Follow up as it is added to the maintenance plan.'],
    },
    prepare: { ar: ['الموقع الدقيق.', 'صورة للضرر.'], en: ['The exact location.', 'A photo of the damage.'] },
    department: { ar: 'قسم الخدمات الفنية', en: 'Technical Services Department' },
  },
  {
    slug: 'lighting',
    icon: 'lamp',
    quick: true,
    title: { ar: 'الإنارة العامة', en: 'Street lighting' },
    summary: { ar: 'الإبلاغ عن أعطال الإنارة ومتابعة مشاريع الإنارة في الشوارع والساحات.', en: 'Report lighting faults and follow lighting projects in streets and squares.' },
    description: {
      ar: 'تهدف الخدمة إلى تسريع إصلاح أعطال الإنارة العامة عبر بلاغات محددة الموقع، وإلى إطلاع الأهالي على مشاريع الإنارة الجديدة في الشوارع والساحات العامة.',
      en: 'Speeds up repairs to public lighting through location-specific reports, and keeps residents informed of new lighting in streets and public squares.',
    },
    steps: {
      ar: ['تحديد موقع العمود أو الشارع المعطّل.', 'وصف العطل باختصار.', 'متابعة الإصلاح.'],
      en: ['Identify the faulty pole or street.', 'Briefly describe the fault.', 'Follow up on the repair.'],
    },
    prepare: { ar: ['اسم الشارع أو أقرب معلم.', 'رقم العمود إن وُجد.'], en: ['Street name or nearest landmark.', 'Pole number if visible.'] },
    department: { ar: 'قسم الخدمات الفنية', en: 'Technical Services Department' },
  },
  {
    slug: 'building-permits',
    icon: 'permit',
    quick: true,
    title: { ar: 'رخص البناء والترميم', en: 'Building and restoration permits' },
    summary: { ar: 'إرشادات طلبات رخص البناء والترميم والمتطلبات الفنية والإدارية.', en: 'Guidance on building and restoration permit applications and their requirements.' },
    description: {
      ar: 'مع عودة الأهالي وإعادة الإعمار، تتزايد الحاجة إلى إرشادات واضحة لترخيص البناء والترميم. تعرض هذه الخدمة المراحل والمتطلبات العامة، على أن تُعتمد التفاصيل والرسوم من الجهات المختصة.',
      en: 'As residents return and rebuild, clear guidance on building and restoration permits is increasingly needed. This service sets out the general stages and requirements; details and fees are to be confirmed by the competent authorities.',
    },
    steps: {
      ar: ['الاطلاع على دليل الترخيص والمتطلبات الفنية.', 'تجهيز الوثائق والمخططات الهندسية.', 'تقديم الطلب ودراسته من القسم المختص.', 'الكشف الميداني ثم إصدار القرار.'],
      en: ['Read the permit guide and technical requirements.', 'Prepare the documents and engineering drawings.', 'Submit the application for review by the department.', 'Site inspection, followed by a decision.'],
    },
    prepare: {
      ar: ['وثيقة إثبات الملكية أو التصرف.', 'المخططات الهندسية المعتمدة.', 'البطاقة الشخصية لصاحب العلاقة.'],
      en: ['Proof of ownership or right of use.', 'Approved engineering drawings.', 'Personal ID of the applicant.'],
    },
    department: { ar: 'قسم التخطيط العمراني والرخص', en: 'Urban Planning and Permits Department' },
  },
  {
    slug: 'citizen-affairs',
    icon: 'people',
    title: { ar: 'شؤون المواطنين', en: 'Citizens’ affairs' },
    summary: { ar: 'استقبال المراجعين وتوجيههم، ومتابعة شؤون العائدين إلى المدينة.', en: 'Receiving and guiding visitors, and supporting residents returning to the city.' },
    description: {
      ar: 'تُعنى الخدمة باستقبال المراجعين وتوجيههم إلى الجهة المختصة، وتوفير معلومات عملية للعائدين إلى كفرنبل حول الخدمات المتاحة والجهات التي يمكن مراجعتها.',
      en: 'Receives visitors and directs them to the right office, and gives practical information to people returning to Kafranbel about available services and whom to contact.',
    },
    steps: {
      ar: ['الاطلاع على دليل المراجعة في البوابة.', 'التواصل مع مكتب شؤون المواطنين.', 'التوجيه إلى الجهة المختصة.'],
      en: ['Read the visitor guide on the portal.', 'Contact the Citizens’ Affairs office.', 'Be directed to the responsible office.'],
    },
    prepare: { ar: ['البطاقة الشخصية.', 'ملخص مكتوب للحاجة أو الطلب.'], en: ['Personal ID.', 'A short written summary of the need.'] },
    department: { ar: 'مكتب العلاقات العامة وشؤون المواطنين', en: 'Public Relations and Citizens’ Affairs Office' },
  },
  {
    slug: 'enquiries',
    icon: 'info',
    title: { ar: 'الاستعلامات البلدية', en: 'Municipal enquiries' },
    summary: { ar: 'إجابات عن الأسئلة الشائعة والإجراءات ومواعيد المراجعة.', en: 'Answers to common questions, procedures and visiting times.' },
    description: {
      ar: 'مرجع واحد للإجابة عن أسئلة المواطنين المتكررة حول الإجراءات والمراجعات والجهات المختصة، يخفّف الضغط عن المكاتب ويوفّر الوقت على الأهالي.',
      en: 'A single reference answering residents’ recurring questions about procedures, visits and responsible offices — easing pressure on staff and saving residents’ time.',
    },
    steps: {
      ar: ['البحث في الأسئلة الشائعة.', 'استخدام البحث في البوابة.', 'التواصل مع المجلس إن لم تجد الإجابة.'],
      en: ['Search the frequently asked questions.', 'Use the portal search.', 'Contact the council if the answer is not there.'],
    },
    prepare: { ar: ['سؤال واضح ومحدد.'], en: ['A clear, specific question.'] },
    department: { ar: 'مكتب الاستعلامات', en: 'Enquiries Office' },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
