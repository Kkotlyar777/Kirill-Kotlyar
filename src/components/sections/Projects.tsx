"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { projects, type Project } from "@/data/projects";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

const accentBg: Record<Project["accent"], string> = {
  violet:
    "from-accent-violet/30 via-accent-violet/0 to-accent-violet/0 [--dot:rgba(167,139,250,0.9)]",
  pink: "from-accent-pink/30 via-accent-pink/0 to-accent-pink/0 [--dot:rgba(244,114,182,0.9)]",
  cyan: "from-accent-cyan/30 via-accent-cyan/0 to-accent-cyan/0 [--dot:rgba(34,211,238,0.9)]",
  lime: "from-accent-lime/30 via-accent-lime/0 to-accent-lime/0 [--dot:rgba(163,230,53,0.9)]",
};

const accentText: Record<Project["accent"], string> = {
  violet: "text-accent-violet",
  pink: "text-accent-pink",
  cyan: "text-accent-cyan",
  lime: "text-accent-lime",
};

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 md:py-40 section-padding">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="selected work"
          index="04"
          title={
            <>
              Проекты, которые <span className="gradient-text">двигали цифры продукта</span>.
            </>
          }
        />

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col items-start justify-between gap-4 rounded-3xl border border-line bg-bg-elevated p-8 md:flex-row md:items-center md:p-10"
        >
          <div>
            <div className="font-mono text-xs uppercase tracking-widest text-ink-muted">
              freelance portfolio
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold md:text-3xl">
              Ещё 10+ проектов живут на fl.ru
            </h3>
            <p className="mt-2 max-w-xl text-ink-muted">
              Лендинги, e-commerce витрины, интеграции. Часть — под NDA, но большая часть открыта в портфолио.
            </p>
          </div>
          <a
            href={profile.portfolio}
            target="_blank"
            rel="noreferrer noopener"
            data-cursor-label="Открыть"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-transform hover:scale-[1.02]"
          >
            Открыть портфолио
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 20 });
  const sry = useSpring(ry, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(srx, (v) => `${v}deg`);
  const rotateY = useTransform(sry, (v) => `${v}deg`);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  };
  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      style={{ perspective: 1200 }}
      className="group relative"
      data-cursor="hover"
    >
      <motion.div
        ref={ref}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={cn(
          "relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-bg-elevated p-6 transition-colors md:p-8",
          "hover:border-white/15"
        )}
      >
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br opacity-60",
            accentBg[project.accent]
          )}
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-30 transition-opacity group-hover:opacity-60"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--dot) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage:
              "radial-gradient(ellipse at top right, black, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at top right, black, transparent 70%)",
          }}
        />

        <div className="flex items-start justify-between gap-4">
          <div>
            <div
              className={cn(
                "font-mono text-xs uppercase tracking-[0.2em]",
                accentText[project.accent]
              )}
            >
              {project.tagline}
            </div>
            <h3 className="mt-3 font-display text-xl font-semibold md:text-2xl">
              {project.title}
            </h3>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className="font-mono text-xs text-ink-muted">{project.year}</span>
            <span className="rounded-full border border-line bg-bg-soft px-2.5 py-1 text-[10px] uppercase tracking-wider text-ink-muted">
              {project.kind}
            </span>
          </div>
        </div>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted md:text-base">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span
              key={s}
              className="rounded-full border border-line bg-bg-soft px-2.5 py-1 text-[11px] text-ink-muted"
            >
              {s}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-6 inline-flex w-max items-center gap-1.5 text-sm font-medium text-ink"
          >
            Перейти
            <ArrowUpRight
              size={14}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        )}

        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-0 bg-gradient-to-br from-white/0 via-white/5 to-white/0"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          style={{ mixBlendMode: "overlay" }}
        />
      </motion.div>
    </motion.div>
  );
}
