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
      "Стратегии revalidate и on-demand ISR. TTFB горячих страниц упал с ~600 мс до ~180 мс, LCP под 2 с на 75-м перцентиле по Vercel Analytics.",
    stack: ["Next.js App Router", "ISR", "Edge runtime", "Vercel"],
    year: "2025",
    kind: "SSR / Infra",
    accent: "cyan",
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
    title: "Миграция админки на App Router",
    tagline: "Joy Dev · e-commerce",
    description:
      "Перевёл внутреннюю админ-панель с CRA на Next.js App Router. Redux Saga → TanStack Query + Zustand. Кодбаза ужалась на ~30%.",
    stack: ["Next.js", "TanStack Query", "Zustand", "Radix UI"],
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
