import type { Localized } from '@/i18n/config';

/**
 * Who Omar is: the words used in the hero, the About section and Contact.
 * Every visible sentence exists once per language.
 */

export interface Fact {
  label: Localized;
  value: Localized;
  /** True when the value is Latin text (a package name) that must not be mirrored in Arabic. */
  latin?: boolean;
}

export interface Profile {
  name: { first: Localized; last: Localized; full: Localized };
  kicker: Localized;
  lead: Localized;
  now: { role: Localized; company: Localized; note: Localized };
  clock: { city: Localized; offset: string; country: Localized };
  about: { headline: Localized; paragraphs: Localized<string[]>; facts: Fact[] };
  contact: { headline: Localized };
}

export const profile: Profile = {
  name: {
    first: { en: 'Omar', ar: 'عمر' },
    last: { en: 'AlMayouf', ar: 'المعيوف' },
    full: { en: 'Omar AlMayouf', ar: 'عمر المعيوف' },
  },

  /** The small line above the name. */
  kicker: {
    en: 'Full-stack engineer · Riyadh',
    ar: 'مهندس برمجيات · واجهات أمامية وخلفية · الرياض',
  },

  /** The paragraph under the name. */
  lead: {
    en: 'Associate Software Engineer at Takamol Holding. I build production web apps end to end: React and TypeScript up front, Java and Spring Boot behind.',
    ar: 'مساعد مهندس البرمجيات في تكامل القابضة. أبني تطبيقات ويب إنتاجية من أولها إلى آخرها: React و TypeScript في الواجهة، و Java و Spring Boot في الخلفية.',
  },

  /** The dark "Now" tile. */
  now: {
    role: { en: 'Associate Software Engineer', ar: 'مساعد مهندس البرمجيات' },
    company: { en: 'Takamol Holding · since Feb 2026', ar: 'تكامل القابضة · منذ فبراير 2026' },
    note: { en: 'Started there as a co-op in Jul 2025', ar: 'بدأت فيها متدربًا تعاونيًّا في يوليو 2025' },
  },

  /** The clock tile. The time itself is filled in by src/scripts/clock.ts. */
  clock: {
    city: { en: 'Riyadh', ar: 'الرياض' },
    offset: 'UTC+3',
    country: { en: 'Saudi Arabia', ar: 'السعودية' },
  },

  about: {
    headline: {
      en: 'An Information Systems graduate building production software in Riyadh.',
      ar: 'خريج نظم معلومات يبني برمجيات إنتاجية في الرياض.',
    },
    paragraphs: {
      en: [
        'I studied Information Systems at King Saud University and now work as an Associate Software Engineer at Takamol Holding. I care about user-centric, scalable applications with clean architecture and strong performance.',
        'Day to day that means React, Spring Boot, REST APIs and database-driven systems. I enjoy turning complex requirements into software that is intuitive, reliable and ready for production.',
      ],
      ar: [
        'درست نظم المعلومات في جامعة الملك سعود، وأعمل اليوم مساعد مهندس البرمجيات في تكامل القابضة. أهتم ببناء تطبيقات تتمحور حول المستخدم وقابلة للتوسع، بمعمارية نظيفة وأداء قوي.',
        'عمليًّا يعني ذلك React و Spring Boot وواجهات REST وأنظمة قائمة على قواعد البيانات. أستمتع بتحويل المتطلبات المعقدة إلى برمجيات سهلة وموثوقة وجاهزة للإنتاج.',
      ],
    },
    facts: [
      {
        label: { en: 'Based in', ar: 'المقر' },
        value: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، المملكة العربية السعودية' },
      },
      {
        label: { en: 'Role', ar: 'الدور' },
        value: { en: 'Associate Software Engineer, Takamol Holding', ar: 'مساعد مهندس البرمجيات، تكامل القابضة' },
      },
      {
        label: { en: 'Focus', ar: 'التركيز' },
        value: { en: 'Full-stack web: React and Spring Boot', ar: 'تطوير الويب المتكامل: React و Spring Boot' },
      },
      {
        label: { en: 'Open source', ar: 'مفتوح المصدر' },
        value: { en: 'spring-redis-ratelimiter v1.0.2', ar: 'spring-redis-ratelimiter v1.0.2' },
        latin: true,
      },
    ],
  },

  contact: {
    headline: {
      en: "Got a role, a project or a question? Let's talk.",
      ar: 'لديك وظيفة أو مشروع أو سؤال؟ لنتحدث.',
    },
  },
};
