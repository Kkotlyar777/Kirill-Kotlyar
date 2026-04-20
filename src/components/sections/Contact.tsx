"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Copy, Mail, Send, Github, Briefcase, Download } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    copy: profile.email,
  },
  {
    icon: Send,
    label: "Telegram",
    value: profile.telegram,
    href: profile.telegramUrl,
    copy: profile.telegram,
    external: true,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Kkotlyar777",
    href: profile.github,
    copy: profile.github,
    external: true,
  },
  {
    icon: Briefcase,
    label: "Портфолио fl.ru",
    value: "kirill-kotlyar",
    href: profile.portfolio,
    copy: profile.portfolio,
    external: true,
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section
      ref={ref}
      id="contact"
      className="relative overflow-hidden py-32 md:py-48 section-padding"
    >
      <motion.div
        aria-hidden
        style={{ y: wordY }}
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-center"
      >
        <span className="select-none bg-gradient-to-b from-white/5 to-transparent bg-clip-text font-display text-[22vw] font-bold leading-none tracking-tighter text-transparent">
          contact
        </span>
      </motion.div>

      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 h-[40vw] w-[40vw] rounded-full bg-accent-violet/20 blur-[120px]"
      />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-ink-muted"
        >
          <span className="h-px w-8 bg-line" />
          <span>05 · contact</span>
          <span className="h-px w-8 bg-line" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 font-display text-display-lg font-semibold tracking-tight text-balance"
        >
          Давайте <span className="gradient-text">построим</span>
          <br />
          что-нибудь вместе.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-xl text-base text-ink-muted md:text-lg"
        >
          Открыт к офферам на Middle Frontend, проектной занятости и фрилансу. Отвечаю в течение дня.
        </motion.p>

        <div className="mt-10 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row">
          <motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.04 }}
            href={`mailto:${profile.email}`}
            data-cursor-label="Написать"
            className="group relative inline-flex items-center gap-4 rounded-full bg-ink px-8 py-5 font-display text-lg font-semibold text-bg md:text-2xl"
          >
            <span className="relative flex h-3 w-3">
              <span className="absolute inset-0 animate-ping rounded-full bg-accent-lime opacity-75" />
              <span className="relative h-3 w-3 rounded-full bg-accent-lime" />
            </span>
            {profile.email}
            <ArrowUpRight
              size={22}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </motion.a>

          <motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ scale: 1.04 }}
            href={profile.resume}
            download
            data-cursor-label="Скачать"
            className="group relative inline-flex items-center gap-3 rounded-full border border-line bg-bg-elevated px-8 py-5 font-display text-lg font-semibold text-ink transition-colors hover:border-white/30 md:text-xl"
          >
            <Download size={20} />
            Резюме PDF
          </motion.a>
        </div>

        <div className="mt-16 grid w-full gap-3 sm:grid-cols-2">
          {channels.map((c, i) => (
            <Channel key={c.label} channel={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Channel({
  channel,
  index,
}: {
  channel: (typeof channels)[number];
  index: number;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(channel.copy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };

  return (
    <motion.a
      href={channel.href}
      target={channel.external ? "_blank" : undefined}
      rel={channel.external ? "noreferrer noopener" : undefined}
      data-cursor="hover"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.06 }}
      className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-bg-elevated p-5 text-left transition-colors hover:border-white/20"
    >
      <div className="flex min-w-0 items-center gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bg-soft">
          <channel.icon size={18} className="text-accent-violet" />
        </div>
        <div className="min-w-0">
          <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
            {channel.label}
          </div>
          <div className="truncate text-sm font-medium text-ink">{channel.value}</div>
        </div>
      </div>
      <button
        onClick={copy}
        aria-label="Скопировать"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-bg-soft text-ink-muted transition-colors hover:border-white/20 hover:text-ink"
      >
        <Copy size={14} />
        {copied && (
          <span className="absolute -translate-y-8 rounded-md bg-ink px-2 py-1 font-mono text-[10px] text-bg">
            copied
          </span>
        )}
      </button>
    </motion.a>
  );
}
