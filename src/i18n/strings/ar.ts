import type { UiStrings } from './schema';

/**
 * Arabic interface strings.
 * House rules: everyday developer wording ("الكود", never "الشيفرة"), and the
 * job title is "مساعد مهندس البرمجيات".
 */
export const ar: UiStrings = {
  meta: {
    title: 'عمر المعيوف · مهندس برمجيات في الرياض',
    description:
      'مساعد مهندس البرمجيات في تكامل القابضة. أبني تطبيقات ويب إنتاجية من أولها إلى آخرها: React و TypeScript في الواجهة، و Java و Spring Boot في الخلفية.',
  },

  a11y: {
    skipToContent: 'انتقل إلى المحتوى',
    home: 'عمر المعيوف، الصفحة الرئيسية',
    primaryNav: 'التنقل الرئيسي',
    sectionsNav: 'الأقسام',
    language: 'اللغة',
    switchTheme: 'التبديل بين الوضع الفاتح والداكن',
    menu: 'القائمة',
    introduction: 'تعريف',
    portrait: 'صورة عمر المعيوف',
    newTab: 'يفتح في تبويب جديد',
  },

  nav: {
    work: 'الأعمال',
    experience: 'الخبرة',
    about: 'نبذة',
    contact: 'تواصل',
  },

  actions: {
    talk: 'لنتحدث',
    seeWork: 'شاهد الأعمال',
    resume: 'السيرة الذاتية',
    downloadPdf: 'تحميل PDF',
    codeOnGithub: 'الكود على GitHub',
    code: 'الكود',
    live: 'عرض حي',
    allRepositories: 'كل المستودعات على GitHub',
    backToTop: 'إلى الأعلى',
  },

  hero: {
    now: 'الآن',
  },

  headings: {
    stack: 'التقنيات',
    education: 'التعليم',
  },

  demo: {
    title: 'تجربة حيّة',
    note: 'محاكاة داخل متصفحك',
    send: 'أرسل طلبًا',
    hint: 'ثلاثة طلبات كل عشر ثوانٍ: اضغط الزر مرة رابعة',
    gatekeeperLabel: 'الحارس. اضغط لتعرف ما يفعله.',
    status: {
      full: 'المتبقي 3 من 3',
      left: 'المتبقي {n} من 3 · تتجدد بعد {s} ث',
      limited: 'تم بلوغ الحد · أعد المحاولة بعد {s} ث',
    },
    says: {
      idle: 'ثلاثة طلبات كل عشر ثوانٍ. جرّبني.',
      allowed: 'تفضّل. بقي {n}.',
      lastOne: 'هذا طلبك الثالث. طلب آخر وسأرفض.',
      blocked: 'على مهلك. عُد بعد {s} ث.',
      poked: [
        'أنا تعليمة واحدة تُكتب فوق الدالة.',
        'نافذة ثابتة، والعدّ يتم في Redis.',
        'القائمة السوداء أولًا، ثم البيضاء، ثم دوري.',
      ],
    },
  },

  contact: {
    name: 'الاسم',
    email: 'البريد الإلكتروني',
    message: 'الرسالة',
    send: 'أرسل الرسالة',
    sending: 'جارٍ الإرسال…',
    sent: 'وصلت رسالتك. شكرًا لك، وسأرد عليك قريبًا.',
    failed: 'تعذّر إرسال الرسالة. راسلني مباشرة عبر البريد الإلكتروني.',
    invalid: 'اكتب اسمك وبريدًا إلكترونيًّا صحيحًا ورسالتك.',
    wait: 'وصلت رسالتك قبل قليل. انتظر لحظة قبل إرسال رسالة أخرى.',
    needsScript: 'هذا النموذج يحتاج إلى JavaScript. راسلني مباشرة عبر البريد الإلكتروني.',
  },
};
