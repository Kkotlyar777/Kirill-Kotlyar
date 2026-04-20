"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Quote } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { experience } from "@/data/experience";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 30%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-28 md:py-40 section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="experience"
          index="02"
          title={
            <>
              Опыт, который <span className="gradient-text">можно измерить в цифрах</span>.
            </>
          }
        />

        <div ref={ref} className="relative">
          <div
            aria-hidden
            className="absolute left-3 top-0 hidden h-full w-px bg-line md:block md:left-[calc(22%_-_1px)]"
          />
          <motion.div
            aria-hidden
            style={{ scaleY: lineScale }}
            className="absolute left-3 top-0 hidden h-full w-px origin-top bg-gradient-to-b from-accent-violet via-accent-pink to-accent-cyan md:block md:left-[calc(22%_-_1px)]"
          />

          <div className="space-y-16 md:space-y-20">
            {experience.map((item, i) => (
              <ExperienceItem key={item.company} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({
  item,
  index,
}: {
  item: (typeof experience)[number];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-15%" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid gap-6 md:grid-cols-[22%_1fr] md:gap-12"
    >
      <div className="relative md:pt-1">
        <div className="flex items-start gap-4">
          <motion.span
            aria-hidden
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="relative mt-2 flex h-6 w-6 shrink-0 items-center justify-center md:absolute md:-right-3 md:top-1"
          >
            <span className="absolute h-6 w-6 rounded-full bg-accent-violet/20 blur-md" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-accent-violet ring-4 ring-bg" />
          </motion.span>

          <div className="flex flex-col gap-1 md:pr-8 md:text-right md:w-full">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-sm text-ink-muted">{item.period}</span>
            <span className="text-xs text-ink-subtle">{item.duration}</span>
          </div>
        </div>
      </div>

      <div className="md:pl-0">
        <div className="mb-1 font-display text-sm uppercase tracking-widest text-accent-violet">
          {item.role}
        </div>
        <h3 className="font-display text-2xl font-semibold md:text-3xl">{item.company}</h3>
        <p className="mt-3 text-base text-ink-muted">{item.summary}</p>

        <ul className="mt-6 space-y-3">
          {item.highlights.map((h, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="relative pl-6 text-sm leading-relaxed text-ink md:text-base"
            >
              <span
                aria-hidden
                className="absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full bg-accent-pink"
              />
              {h}
            </motion.li>
          ))}
        </ul>

        {item.caseStudy && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative mt-8 overflow-hidden rounded-2xl border border-line bg-bg-elevated p-6 md:p-8"
          >
            <div
              aria-hidden
              className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent-pink/10 blur-3xl"
            />
            <div className="flex items-start gap-4">
              <Quote size={20} className="shrink-0 text-accent-pink" />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-muted">
                  case study
                </div>
                <h4 className="mt-1 font-display text-lg font-semibold">
                  {item.caseStudy.title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted md:text-base">
                  {item.caseStudy.body}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.article>
  );
}
