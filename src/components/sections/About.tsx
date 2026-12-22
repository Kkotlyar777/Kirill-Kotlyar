"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Sparkles, Zap, Boxes, Gauge } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import TextReveal from "@/components/ui/TextReveal";

const principles = [
  {
    icon: Gauge,
    title: "Измеряю, не гадаю",
    body: "Performance-метрики, heap snapshot, Lighthouse, Vercel Analytics. Цифра до и после — в каждом рефакторе.",
  },
  {
    icon: Boxes,
    title: "Архитектура вперёд фич",
    body: "FSD, аккуратные границы модулей, контракты на TypeScript. Разобрался один раз — команда едет быстро.",
  },
  {
    icon: Zap,
    title: "SSR / ISR на полную",
    body: "App Router, on-demand revalidate, edge-runtime. Выжимаю TTFB и LCP там, где это влияет на продукт.",
  },
  {
    icon: Sparkles,
    title: "UI, который ощущается",
    body: "Микроанимации, лёгкая физика, плавный скролл. Без вау ради вау — только там, где это помогает восприятию.",
  },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  return (
    <section id="about" className="relative py-28 md:py-40 section-padding">
      <motion.div
        aria-hidden
        style={{ y: bgY }}
        className="absolute right-0 top-10 -z-10 h-96 w-96 rounded-full bg-accent-violet/10 blur-[120px]"
      />

      <div ref={ref} className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="about"
          index="01"
          title={
            <>
              Разработчик, который любит, когда <span className="gradient-text">всё работает быстро</span>.
            </>
          }
        />

        <div className="grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div className="space-y-6 text-lg leading-relaxed text-ink-muted md:text-xl">
            <TextReveal
              as="p"
              stagger={0.015}
              className="text-ink"
            >
              Middle Fullstack Developer с фокусом на фронтенд. Три с половиной года в продакшне — от первых коммерческих лендингов до работы в команде медиа-продукта Сми2.
            </TextReveal>
            <TextReveal
              as="p"
              stagger={0.012}
              delay={0.1}
            >
              Основной стек — React, Next.js, TypeScript, Node.js, NestJS. Люблю работу с рендерингом и производительностью: замеры, профайлер, а не догадки. Сильные стороны — SSR/SSG, сложные списки и состояния, архитектура компонентов.
            </TextReveal>
            <TextReveal
              as="p"
              stagger={0.012}
              delay={0.2}
            >
              Английский — B2, читаю доки и PR-ревью свободно. Работаю удалённо.
            </TextReveal>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-line bg-bg-elevated p-6 transition-colors hover:border-white/20"
              >
                <div className="absolute inset-0 -z-10 opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="absolute inset-0 bg-gradient-to-br from-accent-violet/5 via-transparent to-accent-pink/5" />
                </div>
                <p.icon size={22} className="text-accent-violet" />
                <h3 className="mt-4 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
