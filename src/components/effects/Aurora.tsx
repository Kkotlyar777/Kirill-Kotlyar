"use client";

import { motion } from "framer-motion";

export default function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -left-40 top-[-10%] h-[60vw] w-[60vw] rounded-full bg-accent-violet/25 blur-3xl"
        animate={{
          x: [0, 100, -50, 0],
          y: [0, 80, -40, 0],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-40 top-[20%] h-[55vw] w-[55vw] rounded-full bg-accent-pink/20 blur-3xl"
        animate={{
          x: [0, -80, 60, 0],
          y: [0, -60, 100, 0],
          scale: [1, 0.9, 1.15, 1],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-20%] left-[30%] h-[50vw] w-[50vw] rounded-full bg-accent-cyan/15 blur-3xl"
        animate={{
          x: [0, 60, -80, 0],
          y: [0, -40, 60, 0],
          scale: [1, 1.08, 0.92, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
