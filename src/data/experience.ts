import type { Localized } from '@/i18n/config';

/**
 * Work history, the technology stack and education.
 * Technology names are the same in both languages.
 */

export interface Role {
  id: string;
  title: Localized;
  /** Shown beside the Arabic title when the English term is the one people know. */
  titleNote?: Partial<Localized>;
  period: Localized;
  organisation: Localized;
  /** One sentence, for roles described in prose. */
  summary?: Localized;
  /** Bullet points, for roles described as a list. */
  points?: Localized<string[]>;
}

export interface StackGroup {
  id: string;
  title: Localized;
  items: string[];
}

export const experienceLead: Localized = {
  en: 'At Takamol Holding in Riyadh since July 2025: first as a co-op, then full time.',
  ar: 'في تكامل القابضة بالرياض منذ يوليو 2025: متدربًا تعاونيًّا أولًا، ثم بدوام كامل.',
};

export const roles: Role[] = [
  {
    id: 'associate-software-engineer',
    title: { en: 'Associate Software Engineer', ar: 'مساعد مهندس البرمجيات' },
    period: { en: 'Feb 2026 to now', ar: 'فبراير 2026 إلى الآن' },
    organisation: { en: 'Takamol Holding · Full time', ar: 'تكامل القابضة · دوام كامل' },
    summary: {
      en: 'Full-time engineer on production systems, contributing to ongoing feature development.',
      ar: 'أعمل بدوام كامل على أنظمة إنتاجية، وأساهم باستمرار في تطوير الخصائص الجديدة.',
    },
  },
  {
    id: 'co-op',
    title: { en: 'Co-op', ar: 'متدرب تعاوني' },
    titleNote: { ar: '(Co-op)' },
    period: { en: 'Jul 2025 to Feb 2026', ar: 'يوليو 2025 إلى فبراير 2026' },
    organisation: { en: 'Takamol Holding · 7 months', ar: 'تكامل القابضة · 7 أشهر' },
    points: {
      en: [
        'Developed and enhanced production features across multiple environments, using GitLab',
        'Built full-stack solutions with React, Spring Boot, REST APIs and SQL',
        'Followed clean-code principles and a Git branching strategy, and took part in code reviews',
        'Reviewed and validated database changes in Bytebase before backend integration',
        'Worked in an Agile/Kanban team on Jira, with daily stand-ups',
        'Wrote technical documentation and Confluence pages for workflows and system features',
        'Completed internal backend training: Redis caching, Liquibase, JWT security, Mockito testing and CI/CD basics',
      ],
      ar: [
        'طوّرت خصائص إنتاجية وحسّنتها عبر بيئات متعددة باستخدام GitLab',
        'بنيت حلولًا متكاملة باستخدام React و Spring Boot و REST APIs و SQL',
        'التزمت بمبادئ الكود النظيف واستراتيجية الـ\u00A0branching في Git، وشاركت في مراجعات الكود',
        'راجعت تغييرات قواعد البيانات وتحققت منها عبر Bytebase قبل ربطها بالباك\u00A0إند',
        'عملت ضمن فريق يتبع Agile/Kanban على Jira، باجتماعات يومية قصيرة',
        'كتبت التوثيق التقني وصفحات Confluence لسير العمل وخصائص النظام',
        'أتممت تدريبًا داخليًّا في الباك\u00A0إند: الـ\u00A0caching بـ\u00A0Redis، و Liquibase، وأمان JWT، واختبارات Mockito، وأساسيات CI/CD',
      ],
    },
  },
];

export const stack: StackGroup[] = [
  {
    id: 'frontend',
    title: { en: 'Frontend', ar: 'الفرونت\u00A0إند' },
    items: [
      'React',
      'TypeScript',
      'Redux',
      'React Query',
      'Tailwind CSS',
      'HTML/CSS',
      'Jest',
      'Figma',
      'Responsive design',
      'Performance optimization',
    ],
  },
  {
    id: 'backend',
    title: { en: 'Backend', ar: 'الباك\u00A0إند' },
    items: ['Java', 'Spring Boot', 'REST APIs', 'JWT', 'Redis', 'JUnit', 'Mockito', 'Swagger/OpenAPI'],
  },
  {
    id: 'data-and-tooling',
    title: { en: 'Data and tooling', ar: 'البيانات والأدوات' },
    items: ['PostgreSQL', 'SQLite', 'Git', 'GitLab', 'Docker', 'CI/CD', 'Jira'],
  },
];

export const education: Localized = {
  en: 'Information Systems, King Saud University',
  ar: 'نظم المعلومات، جامعة الملك سعود',
};
