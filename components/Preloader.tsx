"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useMedia } from "@/lib/useMedia";
import Logo from "./Logo";

export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);
  const reduced = useMedia("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    let n = 0;
    const id = setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * 12));
      setCount(n);
      if (n === 100) {
        clearInterval(id);
        setTimeout(() => setDone(true), 350);
      }
    }, 60);
    return () => clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!done && !reduced && (
        <motion.div
          key="loader"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[80] flex items-end justify-between bg-gradient-to-br from-accent to-violet p-8 text-white"
        >
          <span className="flex items-center gap-3 font-display text-2xl font-bold">
            <Logo className="h-10 w-10" />
            younis
          </span>
          <span className="font-display text-[22vw] font-bold leading-none tracking-tighter tabular-nums md:text-[14vw]">
            {count}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
