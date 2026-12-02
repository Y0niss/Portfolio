"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SplitText } from "./Reveal";
import Magnetic from "./Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "-40%"]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-svh items-center overflow-hidden pt-28">
      {/* floating glow */}
      <motion.div
        aria-hidden
        style={{ y: blobY }}
        animate={{ scale: [1, 1.15, 1], rotate: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-violet/40 to-accent/30 blur-[120px]"
      />

      <motion.div style={{ y, opacity }} className="relative mx-auto w-full max-w-7xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.9, ease }}
          className="mb-8 flex items-center gap-3 text-sm text-muted"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
          </span>
          Available for freelance projects
        </motion.div>

        <SplitText
          as="h1"
          delay={2}
          text="I design interfaces people actually enjoy using."
          highlight={["actually", "enjoy"]}
          className="max-w-6xl font-display text-[clamp(3rem,9vw,8.5rem)] font-bold leading-[0.92] tracking-[-0.04em]"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.6, ease }}
          className="mt-10 max-w-xl text-lg leading-relaxed text-muted md:text-xl"
        >
          I&apos;m Younis — a UI/UX designer who also builds what he designs. Websites, menus and
          digital identities, from first sketch to live code.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.8, ease }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Magnetic>
            <a
              href="#work"
              className="block rounded-full bg-accent px-8 py-4 font-semibold text-white transition-transform hover:scale-105"
            >
              View my work
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="block rounded-full border border-white/15 px-8 py-4 font-semibold transition-colors hover:border-paper"
            >
              Contact me
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted md:flex"
      >
        Scroll
        <motion.span
          animate={{ scaleY: [0, 1, 0], originY: [0, 0, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="block h-10 w-px bg-muted"
        />
      </motion.div>
    </section>
  );
}
