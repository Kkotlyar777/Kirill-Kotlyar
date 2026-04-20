"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<"default" | "hover" | "text">("default");
  const [label, setLabel] = useState<string | null>(null);
  const raw = { x: useMotionValue(-100), y: useMotionValue(-100) };
  const x = useSpring(raw.x, { stiffness: 400, damping: 40, mass: 0.5 });
  const y = useSpring(raw.y, { stiffness: 400, damping: 40, mass: 0.5 });
  const lastTarget = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const canHover =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(canHover);
    if (!canHover) return;

    const move = (e: MouseEvent) => {
      raw.x.set(e.clientX);
      raw.y.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (target === lastTarget.current) return;
      lastTarget.current = target;

      if (!target) {
        setVariant("default");
        setLabel(null);
        return;
      }

      const interactive = target.closest<HTMLElement>(
        "a, button, [data-cursor='hover'], [data-cursor-label]"
      );
      if (interactive) {
        const l = interactive.getAttribute("data-cursor-label");
        setVariant("hover");
        setLabel(l);
      } else if (
        target.closest("p, h1, h2, h3, h4, h5, h6, span, li, blockquote, input, textarea")
      ) {
        setVariant("text");
        setLabel(null);
      } else {
        setVariant("default");
        setLabel(null);
      }
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [raw.x, raw.y]);

  if (!enabled) return null;

  const sizes = {
    default: 14,
    hover: 56,
    text: 4,
  };

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9999] mix-blend-difference"
        style={{ x, y }}
      >
        <motion.div
          className="flex items-center justify-center rounded-full bg-white"
          animate={{
            width: sizes[variant],
            height: sizes[variant],
            x: -sizes[variant] / 2,
            y: -sizes[variant] / 2,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        >
          {label && (
            <motion.span
              className="whitespace-nowrap text-[11px] font-medium uppercase tracking-wider text-bg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.05 }}
            >
              {label}
            </motion.span>
          )}
        </motion.div>
      </motion.div>

      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[9998]"
        style={{ x: raw.x, y: raw.y }}
      >
        <div
          className="rounded-full border border-white/30"
          style={{
            width: 36,
            height: 36,
            transform: "translate(-50%,-50%)",
            opacity: variant === "default" ? 0.35 : 0,
            transition: "opacity 0.3s",
          }}
        />
      </motion.div>
    </>
  );
}
