"use client";

import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import Logo from "./Logo";

const items = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const lenis = useLenis();

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 200);
    setSolid(v > 40);
  });

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    lenis?.scrollTo(href, { offset: -20, duration: 1.4 });
  };

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        solid ? "border-b border-line bg-ink/70 backdrop-blur-xl" : ""
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <a href="#top" onClick={(e) => go(e, "#top")} className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight">
          <Logo className="h-9 w-9" />
          younis
        </a>
        <nav aria-label="Main" className="flex items-center gap-1 text-sm">
          {items.map((it) => (
            <a
              key={it.href}
              href={it.href}
              onClick={(e) => go(e, it.href)}
              className="group relative hidden px-4 py-3 sm:block"
            >
              {it.label}
              <span className="absolute inset-x-4 bottom-2 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => go(e, "#contact")}
            className="rounded-full border border-white/15 px-5 py-3 transition-colors hover:border-accent hover:bg-accent hover:text-white"
          >
            Let&apos;s talk
          </a>
        </nav>
      </div>
    </motion.header>
  );
}
