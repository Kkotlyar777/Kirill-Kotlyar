"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow: string;
  index: string;
  title: React.ReactNode;
  className?: string;
};

export default function SectionHeader({ eyebrow, index, title, className }: Props) {
  return (
    <div className={cn("mb-14 flex flex-col gap-6 md:mb-20", className)}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted"
      >
        <span className="text-accent-violet">{index}</span>
        <span className="h-px flex-1 max-w-[60px] bg-line" />
        <span>{eyebrow}</span>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
        className="font-display text-display-md text-balance"
      >
        {title}
      </motion.div>
    </div>
  );
}
