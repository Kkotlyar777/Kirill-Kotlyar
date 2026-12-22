export type Experience = {
  company: string;
  role: string;
  period: string;
  duration: string;
  summary: string;
  highlights: string[];
  caseStudy?: {
    title: string;
    body: string;
  };
};

export const experience: Experience[] = [
  {
    company: "Freelance (fl.ru)",
    role: "Freelance Frontend Developer",
    period: "Ноябрь 2022 — наст. время",
    duration: "4 года 2 мес.",
    summary: "Лендинги и e-commerce end-to-end на Next.js.",
    highlights: [
      "10+ проектов с интеграциями API и кастомными компонентами",
      "Полный цикл: от ТЗ и макетов до деплоя на Vercel",
      "Портфолио: fl.ru/users/kirill-kotlyar",
    ],
  },
  {
    company: "ООО «Сми2»",
    role: "Middle Fullstack Developer",
    period: "Март 2024 — наст. время",
    duration: "2 года 10 мес.",
    summary:
      "Новостной агрегатор, 12 млн посетителей в месяц: веб-версия на Next.js, мобильный WebView-клиент, личный кабинет с подпиской. Около 30% задач — бэкенд на NestJS.",
    highlights: [
      "Внедрил ISR и SSR-кэширование в Next.js: TTFB с 600 до 180 мс, LCP на p75 меньше 2 с",
      "Запустил BFF-слой на Node.js с кэшем в Redis: один запрос вместо 5–6, время ответа API ленты с 450 до 90 мс",
      "Разработал сервис push-уведомлений на NestJS и BullMQ: срочные новости доходят за 20 секунд вместо 5 минут, CTR с 3,1% до 4,7%",
      "Интегрировал платёжный сервис с обработкой webhook: конверсия в оплату подписки с 1,8% до 2,6%",
      "Перевёл ленту на виртуализацию: FPS скролла на Android с 25–30 до 55–60",
      "Реализовал генерацию выжимок и тегов через LLM API: материал готовится к публикации на ~15 минут быстрее",
    ],
    caseStudy: {
      title: "Memory leak в SSR на странице материала",
      body: "Утечка шла через замыкание в кастомном хуке для аналитики. Нашёл через heap snapshot в prod-билде, починил очисткой подписок в useEffect. После фикса RSS процесса перестал расти линейно, перезапуски контейнеров ушли с 3–4 раз в сутки до нуля.",
    },
  },
  {
    company: "Joy Dev",
    role: "Junior → Middle Frontend Developer",
    period: "Июнь 2023 — Март 2024",
    duration: "10 мес.",
    summary: "Внутренняя админ-панель для e-com клиента и лендинги.",
    highlights: [
      "Перевёл админку с Next.js на SPA (React, Vite, React Router), заменил Redux Saga на TanStack Query и Zustand: кодовая база сократилась на ~30%",
      "Перевёл таблицу заказов на TanStack Table с серверной пагинацией и виртуализацией: 10 000+ заказов открываются за 1 с вместо 6 с",
      "Оптимизировал промо-лендинги: Lighthouse Performance с 55 до 90+, LCP на мобильных с 4 до 1,8 с",
      "Собрал и задокументировал 20+ компонентов в Storybook на Radix UI + Tailwind",
      "E2E на Playwright для оформления заказа: релизные поломки ушли с 2 раз/месяц до одной за полгода",
    ],
  },
  {
    company: "ООО «Гуд Моторс»",
    role: "Junior Frontend Developer",
    period: "Январь 2023 — Май 2023",
    duration: "5 мес.",
    summary: "Первое место работы параллельно с учёбой.",
    highlights: [
      "Переписал калькулятор кредита с jQuery на React + Zod. Тикеты про слетающие поля: было 3–5/нед, стало единичные случаи",
      "Code-splitting + lazy-loading для каталога с 3D-превью: первая загрузка на 4G с ~4s до ~2.5s",
      "Unit-тесты на Jest + RTL на бизнес-логику форм и утилиты",
    ],
  },
];
