"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "#about", label: "О себе", index: "01" },
  { href: "#experience", label: "Опыт", index: "02" },
  { href: "#skills", label: "Стек", index: "03" },
  { href: "#projects", label: "Проекты", index: "04" },
  { href: "#contact", label: "Контакты", index: "05" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 40);
    handle();
    window.addEventListener("scroll", handle, { passive: true });
    return () => window.removeEventListener("scroll", handle);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-6"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-6xl items-center justify-between rounded-full px-6 py-3 transition-all duration-500 section-padding",
            scrolled
              ? "mx-4 md:mx-8 border border-line bg-bg/60 backdrop-blur-xl"
              : "bg-transparent"
          )}
        >
          <a
            href="#top"
            data-cursor="hover"
            className="flex items-center gap-2 font-display text-lg font-semibold tracking-tight"
          >
            <span className="relative flex h-2.5 w-2.5 items-center justify-center">
              <span className="absolute inset-0 rounded-full bg-accent-lime" />
              <span className="absolute inset-0 animate-ping rounded-full bg-accent-lime opacity-75" />
            </span>
            kkotlyar
          </a>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="hover"
                className="group relative rounded-full px-4 py-2 text-sm text-ink-muted transition-colors hover:text-ink"
              >
                <span className="font-mono text-[10px] text-accent-violet/70 mr-1.5">
                  {link.index}
                </span>
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            data-cursor="hover"
            className="hidden items-center gap-2 rounded-full bg-ink px-5 py-2 text-sm font-medium text-bg transition-transform hover:scale-[1.03] md:inline-flex"
          >
            Связаться
            <span className="inline-block">→</span>
          </a>

          <button
            onClick={() => setOpen(!open)}
            data-cursor="hover"
            aria-label="Меню"
            className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-bg-elevated md:hidden"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
              className="block h-px w-4 bg-ink"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
              className="block h-px w-4 bg-ink"
            />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl md:hidden"
            onClick={() => setOpen(false)}
          >
            <nav className="flex h-full flex-col items-start justify-center gap-2 p-10 pt-24">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                  className="flex items-baseline gap-4 font-display text-5xl font-semibold"
                >
                  <span className="font-mono text-base text-accent-violet">{link.index}</span>
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
