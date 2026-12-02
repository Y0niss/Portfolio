"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { links } from "@/lib/data";
import { SplitText } from "./Reveal";
import Magnetic from "./Magnetic";

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.85, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [80, 32]);

  return (
    <section id="contact" ref={ref} className="mx-auto max-w-7xl px-4 pb-10 md:px-6">
      <motion.div
        style={{ scale, borderRadius: radius }}
        className="relative overflow-hidden bg-gradient-to-br from-accent to-violet px-8 py-24 text-white md:px-16 md:py-32"
      >
        <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em]">Contact</p>
        <SplitText
          text="Have a project in mind? Let's build it."
          className="max-w-5xl font-display text-[clamp(2.5rem,7vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.04em]"
        />
        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Magnetic strength={0.5}>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex h-40 w-40 items-center justify-center rounded-full bg-ink text-center font-semibold text-paper transition-transform hover:scale-110"
            >
              WhatsApp
              <br />
              me
            </a>
          </Magnetic>
          {links.email && (
            <a
              href={`mailto:${links.email}`}
              className="rounded-full border-2 border-white px-8 py-4 font-semibold transition-colors hover:bg-ink hover:text-paper"
            >
              {links.email}
            </a>
          )}
        </div>
      </motion.div>

      <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line px-2 pt-8 text-sm text-muted">
        <span>© {new Date().getFullYear()} Younis Ibrahim</span>
        <div className="flex gap-6">
          {[
            ["GitHub", links.github],
            ["LinkedIn", links.linkedin],
            ["X", links.x],
          ].map(([l, h]) => (
            <a key={l} href={h} target="_blank" rel="noreferrer" className="py-3 transition-colors hover:text-hi">
              {l}
            </a>
          ))}
        </div>
      </footer>
    </section>
  );
}
