import type { UiStrings } from './schema';

/**
 * Arabic interface strings.
 * House rules: everyday developer wording, the way developers actually talk.
 * Technical terms stay in English where that is what people say ("annotation",
 * "blacklist", "REST APIs", "instances"), or take the spoken Arabic form
 * ("الكود", never "الشيفرة"; "الباك إند", not "الخلفية"). Never a literal
 * translation. The job title is "مساعد مهندس البرمجيات".
 *
 * `\u00A0` is a space that never breaks a line. It glues "الـ" to the English
 * word after it, and keeps "الباك إند" together, so neither is split across lines.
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
      limited: 'وصلت للحد · أعد المحاولة بعد {s} ث',
    },
    says: {
      idle: 'ثلاثة طلبات كل عشر ثوانٍ. جرّبني.',
      allowed: 'تفضّل. بقي {n}.',
      lastOne: 'هذا طلبك الثالث. طلب آخر وسأرفض.',
      blocked: 'على مهلك. عُد بعد {s} ث.',
      poked: [
        'أنا annotation واحدة فوق الميثود.',
        'أعدّ الطلبات في Redis بطريقة fixed window.',
        'أتحقق من الـ\u00A0blacklist أولًا، ثم الـ\u00A0whitelist، وبعدها أطبّق الحد.',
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
