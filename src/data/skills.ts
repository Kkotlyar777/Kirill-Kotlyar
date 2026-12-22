export type SkillCategory = {
  title: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Core",
    items: ["React", "Next.js", "TypeScript", "Node.js"],
  },
  {
    title: "Styling & UI",
    items: ["Tailwind CSS", "SASS/SCSS", "Material UI", "Framer Motion", "GSAP", "Lenis"],
  },
  {
    title: "State & Data",
    items: ["TanStack Query", "Redux Toolkit", "RTK Query", "Zustand", "React Hook Form", "Zod"],
  },
  {
    title: "Backend",
    items: ["NestJS", "PostgreSQL", "Prisma", "Redis", "BullMQ", "REST API", "WebSocket"],
  },
  {
    title: "Testing & Quality",
    items: ["Jest", "React Testing Library", "Playwright", "ESLint"],
  },
  {
    title: "Infrastructure",
    items: ["Git", "GitLab CI", "Docker", "Kubernetes", "Sentry", "Grafana", "Linux", "Vercel"],
  },
];

export const marqueeSkills = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind",
  "Framer Motion",
  "TanStack Query",
  "Zustand",
  "Redux Toolkit",
  "React Hook Form",
  "Zod",
  "Playwright",
  "Jest",
  "Storybook",
  "GSAP",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Redis",
  "Docker",
  "GitLab CI",
  "Radix UI",
  "SSR / ISR",
  "Feature-Sliced Design",
];
