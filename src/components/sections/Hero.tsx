"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown, Github, Mail, MapPin } from "lucide-react";
import Aurora from "@/components/effects/Aurora";
import MagneticButton from "@/components/ui/MagneticButton";
import { profile } from "@/data/profile";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden pt-28 section-padding"
    >
      <Aurora />

      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden />

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted"
        >
          <span className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent-lime opacity-75" />
              <span className="relative h-2 w-2 rounded-full bg-accent-lime" />
            </span>
            открыт к офферам
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={12} /> {profile.location}
          </span>
          <span>fullstack / next.js · {profile.yearsOfExperience}+ years</span>
        </motion.div>

        <div className="relative">
          <motion.h1 className="font-display font-semibold tracking-tight text-display-xl">
            <WordReveal word="Kirill" delay={0.1} />
            <br />
            <span className="relative inline-block">
              <WordReveal word="Kotlyar." delay={0.25} className="gradient-text" />
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className="absolute -bottom-2 left-0 block h-[3px] bg-gradient-to-r from-accent-violet via-accent-pink to-accent-cyan"
              />
            </span>
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end"
        >
          <div className="max-w-2xl">
            <p className="text-lg text-ink-muted md:text-xl">
              <span className="text-ink">Fullstack-разработчик</span> с фокусом на фронтенд: React, Next.js и
              производительность. Делаю интерфейсы, которые ощущаются так, как выглядят.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton
              href="#projects"
              data-cursor-label="Посмотреть"
              className="bg-ink text-bg hover:bg-white border-transparent"
            >
              <span>Проекты</span>
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </MagneticButton>

            <MagneticButton href="#contact" data-cursor-label="Написать">
              <Mail size={16} />
              <span>Связаться</span>
            </MagneticButton>

            <MagneticButton
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor-label="GitHub"
              aria-label="GitHub"
              className="px-4"
            >
              <Github size={16} />
            </MagneticButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="mt-6 grid grid-cols-2 gap-px rounded-2xl border border-line bg-line md:grid-cols-4"
        >
          {profile.stats.map((s) => (
            <div
              key={s.label}
              className="bg-bg-elevated p-6 first:rounded-l-2xl last:rounded-r-2xl md:p-8"
            >
              <div className="font-display text-4xl font-semibold md:text-5xl">{s.value}</div>
              <div className="mt-2 text-xs uppercase tracking-wider text-ink-muted">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-ink-muted"
      >
        <span>scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} />
        </motion.span>
      </motion.div>
    </section>
  );
}

function WordReveal({
  word,
  delay = 0,
  className = "",
}: {
  word: string;
  delay?: number;
  className?: string;
}) {
  return (
    <span className="inline-block overflow-hidden align-top" style={{ paddingBottom: "0.1em" }}>
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${className}`}
      >
        {word}
      </motion.span>
    </span>
  );
}
