"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-line section-padding">
      <div className="mx-auto max-w-6xl py-10 md:py-14">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 font-display text-lg font-semibold"
          >
            <span className="h-2 w-2 rounded-full bg-accent-lime" />
            {profile.nameLatin}
          </motion.div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-widest text-ink-muted">
            <span>© {year}</span>
            <span>·</span>
            <span>crafted with next.js · framer motion · lenis</span>
          </div>

          <a
            href="#top"
            data-cursor="hover"
            className="rounded-full border border-line bg-bg-elevated px-4 py-2 text-xs font-medium text-ink-muted transition-colors hover:border-white/20 hover:text-ink"
          >
            ↑ наверх
          </a>
        </div>
      </div>
    </footer>
  );
}
