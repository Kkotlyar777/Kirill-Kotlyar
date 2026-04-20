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
    duration: "3 года 6 мес.",
    summary: "Лендинги и e-commerce end-to-end на Next.js.",
    highlights: [
      "10+ проектов с интеграциями API и кастомными компонентами",
      "Полный цикл: от ТЗ и макетов до деплоя на Vercel",
      "Портфолио: fl.ru/users/kirill-kotlyar",
    ],
  },
  {
    company: "ООО «Сми2»",
    role: "Middle Frontend Developer",
    period: "Март 2024 — Ноябрь 2025",
    duration: "1 год 9 мес.",
    summary:
      "Команда из 4 фронтендеров. Лента, страницы материалов, мобильный WebView-клиент.",
    highlights: [
      "Переписал ленту на react-window: при 2000 элементов скролл поднялся с 25–30 до стабильных 55–60 FPS",
      "SSR-кэш через revalidate + ISR для топ-страниц: TTFB с ~600 мс до ~180 мс, LCP под 2s на 75-м перцентиле",
      "Вёл мобильный WebView-клиент: пуши, pull-to-refresh через нативный bridge, офлайн",
      "Код-ревью 10–15 PR в неделю, в паре с тимлидом написал гайдлайны по UI-киту",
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
      "Перевёл админку с CRA на Next.js App Router. Переложил Redux Saga на TanStack Query + Zustand — кодбаза ужалась на ~30%, отказались от 4 саг из 7",
      "Собрал и задокументировал 20+ компонентов в Storybook на Radix UI + Tailwind",
      "E2E на Playwright для оформления заказа: релизные поломки ушли с 2 раз/месяц до одной за полгода",
      "Внедрил Feature-Sliced Design. Первый подход не взлетел — переделали через 2 месяца после ретро",
    ],
  },
  {
    company: "ООО «Гуд Моторс»",
    role: "Junior Frontend Developer",
    period: "Ноябрь 2022 — Май 2023",
    duration: "7 мес.",
    summary: "Первое место работы параллельно с учёбой.",
    highlights: [
      "Переписал калькулятор кредита с jQuery на React + Zod. Тикеты про слетающие поля: было 3–5/нед, стало единичные случаи",
      "Code-splitting + lazy-loading для каталога с 3D-превью: первая загрузка на 4G с ~4s до ~2.5s",
      "Unit-тесты на Jest + RTL на бизнес-логику форм и утилиты",
    ],
  },
];
