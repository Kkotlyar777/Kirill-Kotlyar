export const profile = {
  name: "Kirill Kotlyar",
  email: "kotliarwork@gmail.com",
  telegram: "@Kirillkoral",
  telegramUrl: "https://t.me/Kirillkoral",
  github: "https://github.com/Kkotlyar777",
  portfolio: "https://www.fl.ru/users/kirill-kotlyar/portfolio/",
};

export const facts = [
  { value: "3,5 года", label: "продуктового опыта" },
  { value: "10+", label: "проектов на фрилансе" },
  { value: "React 19", label: "и Next 15 в основе стека" },
  { value: "B2", label: "английский" },
];

export const principles = [
  {
    title: "Измеряю, не гадаю",
    text: "Performance-метрики, heap snapshot, Lighthouse, Vercel Analytics. Цифра до и после есть в каждом рефакторе.",
  },
  {
    title: "Архитектура вперёд фич",
    text: "FSD, аккуратные границы модулей, контракты на TypeScript. Разобрался один раз, и команда едет быстро.",
  },
  {
    title: "SSR и ISR на полную",
    text: "App Router, on-demand revalidate, edge-runtime. Выжимаю TTFB и LCP там, где это влияет на продукт.",
  },
  {
    title: "UI, который ощущается",
    text: "Микроанимации, лёгкая физика, плавный скролл. Только там, где это помогает восприятию.",
  },
];

/** Имена фигур, в которые складываются частицы. Рисунки лежат в src/scenes/particles.ts */
export type Figure = "name" | "laptop" | "gauge" | "paper" | "leak" | "parcel" | "car" | "browser" | "galaxy" | "plane";

export type Job = {
  figure: Figure;
  company: string;
  role: string;
  period: string;
  summary: string;
  points: string[];
  study?: { figure: Figure; title: string; text: string };
};

export const jobs: Job[] = [
  {
    figure: "paper",
    company: "Сми2",
    role: "Middle Fullstack Developer",
    period: "март 2024 — сейчас",
    summary:
      "Новостной агрегатор, 12 млн посетителей в месяц: веб-версия на Next.js, мобильный WebView-клиент, личный кабинет с подпиской. Около 30% задач — бэкенд на NestJS.",
    points: [
      "Внедрил ISR и SSR-кэширование в Next.js: TTFB с 600 до 180 мс, LCP на p75 меньше 2 с",
      "Запустил BFF-слой на Node.js с кэшем в Redis: один запрос вместо 5–6, время ответа API ленты с 450 до 90 мс",
      "Разработал сервис push-уведомлений на NestJS и BullMQ: срочные новости доходят за 20 секунд вместо 5 минут, CTR с 3,1% до 4,7%",
      "Интегрировал платёжный сервис с обработкой webhook: конверсия в оплату подписки с 1,8% до 2,6%",
      "Перевёл ленту на виртуализацию: FPS скролла на Android с 25–30 до 55–60",
      "Реализовал генерацию выжимок и тегов через LLM API: материал готовится к публикации примерно на 15 минут быстрее",
    ],
    study: {
      figure: "leak",
      title: "Утечка памяти в SSR на Node.js",
      text: "Нашёл утечку через heap snapshot и устранил её: перезапуски подов в Kubernetes сократились с 3–4 в сутки до нуля.",
    },
  },
  {
    figure: "parcel",
    company: "Joy Dev",
    role: "Junior, затем Middle Frontend Developer",
    period: "июнь 2023 — март 2024",
    summary: "Внутренняя админ-панель для e-⁠commerce клиента и лендинги.",
    points: [
      "Перевёл админку с Next.js на SPA (React, Vite, React Router), заменил Redux Saga на TanStack Query и Zustand: кодовая база сократилась примерно на 30%",
      "Перевёл таблицу заказов на TanStack Table с серверной пагинацией и виртуализацией: 10 000+ заказов открываются за 1 с вместо 6 с",
      "Оптимизировал промо-лендинги: Lighthouse Performance с 55 до 90+, LCP на мобильных с 4 до 1,8 с",
      "Собрал и задокументировал 20+ компонентов в Storybook на Radix UI и Tailwind",
      "Написал E2E на Playwright для оформления заказа: релизные поломки случались два раза в месяц, стала одна за полгода",
    ],
  },
  {
    figure: "car",
    company: "Гуд Моторс",
    role: "Junior Frontend Developer",
    period: "январь — май 2023",
    summary: "Первое место работы, параллельно с учёбой.",
    points: [
      "Переписал калькулятор кредита с jQuery на React и Zod: тикетов про слетающие поля было 3–5 в неделю, остались единичные случаи",
      "Добавил code-splitting и lazy-loading в каталог с 3D-превью: первая загрузка на 4G с 4 до 2,5 с",
      "Покрыл unit-тестами на Jest и RTL бизнес-логику форм и утилиты",
    ],
  },
  {
    figure: "browser",
    company: "Фриланс",
    role: "Frontend Developer",
    period: "ноябрь 2022 — сейчас",
    summary: "Лендинги и e-⁠commerce на Next.js: полный цикл от ТЗ и макетов до деплоя на Vercel, с интеграциями API и своими компонентами.",
    points: [],
  },
];

export const stack = [
  { title: "Основное", items: ["React", "Next.js", "TypeScript", "Node.js"] },
  { title: "Интерфейс", items: ["Tailwind CSS", "SASS/SCSS", "Material UI", "Radix UI", "Storybook", "Framer Motion", "GSAP", "Lenis"] },
  { title: "Состояние и данные", items: ["TanStack Query", "Redux Toolkit", "RTK Query", "Zustand", "React Hook Form", "Zod"] },
  { title: "Сервер", items: ["NestJS", "PostgreSQL", "Prisma", "Redis", "BullMQ", "REST API", "WebSocket"] },
  { title: "Тесты и качество", items: ["Jest", "React Testing Library", "Playwright", "ESLint"] },
  { title: "Инфраструктура", items: ["Git", "GitLab CI", "Docker", "Kubernetes", "Sentry", "Grafana", "Linux", "Vercel"] },
];
