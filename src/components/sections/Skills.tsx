"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/ui/SectionHeader";
import { marqueeSkills, skillCategories } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-40">
      <div className="section-padding">
        <div className="mx-auto max-w-6xl">
          <SectionHeader
            eyebrow="stack"
            index="03"
            title={
              <>
                Инструменты, которыми пользуюсь <span className="gradient-text">каждый день</span>.
              </>
            }
          />

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-line bg-bg-elevated p-6"
              >
                <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-accent-violet/10 blur-2xl opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="mb-5 flex items-baseline justify-between">
                  <h3 className="font-display text-lg font-semibold">{cat.title}</h3>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink-subtle">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-bg-soft px-3 py-1 text-xs text-ink-muted transition-colors group-hover:border-white/20 group-hover:text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20 flex flex-col gap-4 border-y border-line py-8">
        <Marquee items={marqueeSkills} />
        <Marquee items={[...marqueeSkills].reverse()} reverse />
      </div>
    </section>
  );
}

function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  return (
    <div className="relative overflow-hidden">
      <div
        className={`flex w-max gap-6 whitespace-nowrap ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="inline-flex items-center gap-6 font-display text-4xl font-semibold text-ink-subtle transition-colors hover:text-ink md:text-6xl"
          >
            {item}
            <span className="text-accent-violet/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
