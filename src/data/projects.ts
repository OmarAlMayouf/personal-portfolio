import type { ImageMetadata } from 'astro';

import carSales from '@/assets/projects/car-sales.jpg';
import devDailyTasks from '@/assets/projects/dev-daily-tasks.jpg';
import movieRatings from '@/assets/projects/movie-ratings.jpg';
import noteSharing from '@/assets/projects/note-sharing.jpg';
import pharmacyInventory from '@/assets/projects/pharmacy-inventory.jpg';
import pharmaseekAdminPoster from '@/assets/projects/posters/pharmaseek-admin.jpg';
import pharmaseekMobilePoster from '@/assets/projects/posters/pharmaseek-mobile.jpg';
import rateLimiterPoster from '@/assets/projects/posters/rate-limiter.jpg';
import type { Localized } from '@/i18n/config';

/**
 * The work shown on the page, in three tiers:
 *   featured   the rate limiter, with its live demo
 *   showcase   the two halves of the graduation project
 *   more       five smaller projects
 *
 * Project names are the same in both languages. Everything a visitor reads
 * about them exists once per language.
 *
 * In a summary, text between backticks is shown as code: `@RateLimit`.
 */

/** A short looping clip. The poster shows until the clip loads, and instead of it when motion is reduced. */
export interface Loop {
  /** Path under /public. */
  video: string;
  poster: ImageMetadata;
  alt: Localized;
}

export interface FeaturedProject {
  id: string;
  title: string;
  kind: Localized;
  summary: Localized;
  repo: string;
  loop: Loop;
}

export interface ShowcaseProject extends FeaturedProject {
  stack: string[];
  /** Which coloured tile sits behind the clip. */
  tile: 'indigo' | 'coral';
}

export interface SmallProject {
  id: string;
  title: string;
  summary: Localized;
  image: ImageMetadata;
  alt: Localized;
  repo: string;
  /** A running copy of the project, when there is one. */
  live?: string;
}

export const featured: FeaturedProject = {
  id: 'spring-redis-ratelimiter',
  title: 'Spring Redis Rate Limiter',
  kind: { en: 'Open source · Java library', ar: 'مفتوح المصدر · مكتبة Java' },
  summary: {
    en: 'An annotation-based rate limiter for Spring Boot, backed by Redis. Put `@RateLimit` on a method and it enforces per-user, per-email, per-IP or global limits across every instance.',
    ar: 'مكتبة لتحديد معدّل الطلبات في Spring Boot تعتمد على Redis. أضف `@RateLimit` فوق أي ميثود لتطبّق حدًّا لكل مستخدم أو بريد إلكتروني أو عنوان IP، أو حدًّا عامًّا، على كل الـ\u00A0instances.',
  },
  repo: 'https://github.com/OmarAlMayouf/spring-redis-ratelimiter',
  loop: {
    video: '/media/rate-limiter.mp4',
    poster: rateLimiterPoster,
    alt: {
      en: 'Blue balls queue behind a small gate on a white track; the gate lets them through one at a time',
      ar: 'كرات زرقاء تصطف خلف بوابة صغيرة على مسار أبيض، والبوابة تسمح بمرور كرة واحدة في كل مرة',
    },
  },
};

export const showcase: ShowcaseProject[] = [
  {
    id: 'pharmaseek',
    title: 'Pharmaseek',
    kind: { en: 'Graduation project · Mobile app', ar: 'مشروع التخرج · تطبيق جوال' },
    summary: {
      en: 'One app over many pharmacy databases: search a medicine, compare prices, find the nearest pharmacy in Riyadh that has it, and set reminders.',
      ar: 'تطبيق واحد يجمع قواعد بيانات الصيدليات: ابحث عن الدواء، قارن الأسعار، اعثر على أقرب صيدلية في الرياض يتوفر فيها، واضبط تذكيراتك.',
    },
    stack: ['React Native', 'JavaScript', 'Tailwind CSS', 'Appwrite'],
    repo: 'https://github.com/OmarAlMayouf/Pharmaseek',
    tile: 'indigo',
    loop: {
      video: '/media/pharmaseek-mobile.mp4',
      poster: pharmaseekMobilePoster,
      alt: {
        en: 'A phone showing a map with three location pins, next to a medicine bottle and capsules',
        ar: 'هاتف يعرض خريطة عليها ثلاثة دبابيس مواقع، وبجانبه علبة دواء وكبسولات',
      },
    },
  },
  {
    id: 'pharmaseek-admin-portal',
    title: 'Pharmaseek Admin Portal',
    kind: { en: 'Graduation project · Web admin', ar: 'مشروع التخرج · لوحة إدارة' },
    summary: {
      en: 'The admin side: manage inventory per branch, manage the branches themselves, read dashboard analytics and answer user inquiries.',
      ar: 'جانب المشرفين: إدارة مخزون كل فرع، وإدارة الفروع نفسها، ومتابعة تحليلات لوحة التحكم، والرد على استفسارات المستخدمين.',
    },
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Appwrite'],
    repo: 'https://github.com/OmarAlMayouf/Pharmaseek-Admin-Portal',
    tile: 'coral',
    loop: {
      video: '/media/pharmaseek-admin.mp4',
      poster: pharmaseekAdminPoster,
      alt: {
        en: 'A laptop showing a dashboard with a bar chart, next to a shelf of medicine boxes',
        ar: 'حاسوب محمول يعرض لوحة تحكم فيها رسم بياني، وبجانبه رف عليه علب أدوية',
      },
    },
  },
];

export const more: SmallProject[] = [
  {
    id: 'dev-daily-tasks',
    title: 'Dev Daily Tasks',
    summary: {
      en: 'A kanban board for developers, with priorities, filters and dark mode.',
      ar: 'لوحة مهام بأسلوب كانبان للمطورين، مع الأولويات والتصفية والوضع الداكن.',
    },
    image: devDailyTasks,
    alt: {
      en: 'A kanban board with coloured cards, one card mid-move',
      ar: 'لوحة كانبان عليها بطاقات ملوّنة، وإحداها أثناء النقل',
    },
    repo: 'https://github.com/OmarAlMayouf/dev-daily-tasks',
    live: 'https://omaralmayouf.github.io/dev-daily-tasks',
  },
  {
    id: 'movie-ratings',
    title: 'Movie & TV Show Ratings',
    summary: {
      en: 'Browse, rate and explore films and shows in a React app on Firebase.',
      ar: 'تصفّح الأفلام والمسلسلات وقيّمها في تطبيق React يعمل على Firebase.',
    },
    image: movieRatings,
    alt: {
      en: 'A film clapperboard, five stars and a box of popcorn',
      ar: 'لوح تصوير سينمائي وخمس نجوم وعلبة فشار',
    },
    repo: 'https://github.com/OmarAlMayouf/Movie_Ratings',
    live: 'https://omaralmayouf.github.io/Movie_Ratings/',
  },
  {
    id: 'car-sales-app',
    title: 'Car Sales App',
    summary: {
      en: 'A C2C mobile app for buying and selling cars: listings, browsing and direct messages.',
      ar: 'تطبيق جوال لبيع السيارات وشرائها بين الأفراد: عروض وتصفّح ومراسلة مباشرة.',
    },
    image: carSales,
    alt: {
      en: 'A toy car with a price tag and a car key',
      ar: 'سيارة لعبة عليها بطاقة سعر وبجانبها مفتاح',
    },
    repo: 'https://github.com/OmarAlMayouf/CarSalesApp',
  },
  {
    id: 'note-sharing-app',
    title: 'Note Sharing App',
    summary: {
      en: 'Group notes on mobile, with real-time push notifications for anything new.',
      ar: 'ملاحظات جماعية على الجوال، بإشعارات فورية عند نشر أي جديد.',
    },
    image: noteSharing,
    alt: {
      en: 'A stack of notes, a chat bubble and a notification bell',
      ar: 'رزمة ملاحظات وفقاعة محادثة وجرس إشعارات',
    },
    repo: 'https://github.com/OmarAlMayouf/NoteSharingApp',
  },
  {
    id: 'pharmacy-inventory-system',
    title: 'Pharmacy Inventory System',
    summary: {
      en: 'Tracks pharmacy stock levels and expiry dates, on a Django back end.',
      ar: 'نظام ويب لمتابعة مخزون الصيدلية وتواريخ الانتهاء، مبني على Django.',
    },
    image: pharmacyInventory,
    alt: {
      en: 'A shelf of medicine boxes with one empty slot and a clipboard',
      ar: 'رف عليه علب أدوية وفيه خانة فارغة، وبجانبه لوح ملاحظات',
    },
    repo: 'https://github.com/OmarAlMayouf/IS424-Project',
  },
];

/** The line under the section heading. */
export const workLead: Localized = {
  en: 'An open-source library first, then both halves of my graduation project, then everything else.',
  ar: 'مكتبة مفتوحة المصدر أولًا، ثم مشروع التخرج بشقّيه، وبعدهما بقية المشاريع.',
};
