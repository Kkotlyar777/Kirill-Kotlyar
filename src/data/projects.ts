export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  year: string;
  kind: string;
  link?: string;
  accent: "violet" | "pink" | "cyan" | "lime";
};

export const projects: Project[] = [
  {
    id: "sm2-feed",
    title: "Виртуализированная лента новостей",
    tagline: "Сми2 · product",
    description:
      "Переписал основной feed на react-window с кастомным хуком для измерения высот карточек с картинками. До фикса ~25–30 FPS на средних Android, после — стабильные 55–60.",
    stack: ["Next.js", "react-window", "Intersection Observer", "TypeScript"],
    year: "2025",
    kind: "Performance",
    accent: "violet",
  },
  {
    id: "sm2-ssr",
    title: "SSR-кэш и ISR для топ-страниц",
    tagline: "Сми2 · infra",
    description:
      "Стратегии revalidate и on-demand ISR. TTFB горячих страниц упал с ~600 мс до ~180 мс, LCP под 2 с на 75-м перцентиле.",
    stack: ["Next.js", "ISR", "SSR-кэш", "TypeScript"],
    year: "2025",
    kind: "SSR / Infra",
    accent: "cyan",
  },
  {
    id: "sm2-bff",
    title: "BFF-слой для ленты",
    tagline: "Сми2 · backend",
    description:
      "Собрал BFF на Node.js с кэшем в Redis: клиент делает один запрос вместо 5–6. Время ответа API ленты сократилось с 450 до 90 мс.",
    stack: ["Node.js", "Redis", "Next.js", "TypeScript"],
    year: "2025",
    kind: "Backend",
    accent: "lime",
  },
  {
    id: "sm2-push",
    title: "Сервис push-уведомлений",
    tagline: "Сми2 · backend",
    description:
      "Написал сервис рассылки на NestJS с очередями BullMQ. Срочные новости доставляются за 20 секунд вместо 5 минут, CTR вырос с 3,1% до 4,7%.",
    stack: ["NestJS", "BullMQ", "Redis", "TypeScript"],
    year: "2025",
    kind: "Backend",
    accent: "violet",
  },
  {
    id: "sm2-webview",
    title: "Мобильный WebView-клиент",
    tagline: "Сми2 · mobile",
    description:
      "Интеграция пушей и pull-to-refresh через нативный bridge, хендлинг офлайна. Не «мобильная разработка» — честный WebView, но с нормальным UX.",
    stack: ["Next.js", "Native bridge", "Service Worker", "Push API"],
    year: "2025",
    kind: "WebView · Mobile",
    accent: "pink",
  },
  {
    id: "joy-admin",
    title: "Перевод админки на SPA",
    tagline: "Joy Dev · e-commerce",
    description:
      "Перевёл внутреннюю админ-панель с Next.js на SPA. Redux Saga → TanStack Query + Zustand. Кодовая база сократилась на ~30%.",
    stack: ["React", "Vite", "React Router", "TanStack Query", "Zustand"],
    year: "2024",
    kind: "Migration",
    accent: "lime",
  },
  {
    id: "joy-ds",
    title: "Компонентная библиотека в Storybook",
    tagline: "Joy Dev · design system",
    description:
      "Собрал 20+ компонентов в Storybook на Radix UI + Tailwind. Дизайнер перестал присылать макеты на «а так можно?» — теперь сначала смотрит Storybook.",
    stack: ["Storybook", "Radix UI", "Tailwind", "TypeScript"],
    year: "2024",
    kind: "Design System",
    accent: "violet",
  },
  {
    id: "gm-credit",
    title: "Калькулятор кредита",
    tagline: "Гуд Моторс · first job",
    description:
      "Переписал калькулятор с jQuery-логики на React + Zod для валидации. Тикеты про «слетают поля» упали с 3–5 в неделю до единичных случаев.",
    stack: ["React", "Zod", "React Hook Form"],
    year: "2023",
    kind: "Refactor",
    accent: "pink",
  },
  {
    id: "fl-ecom",
    title: "Лендинги и e-commerce на fl.ru",
    tagline: "Freelance · 10+ проектов",
    description:
      "End-to-end проекты на Next.js: от макетов до деплоя. Интеграции с API, кастомные компоненты, оплаты, аналитика.",
    stack: ["Next.js", "Tailwind", "Framer Motion", "Sanity / Strapi"],
    year: "2022 — наст.",
    kind: "Freelance",
    link: "https://www.fl.ru/users/kirill-kotlyar/portfolio/",
    accent: "cyan",
  },
];
