"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "motion/react";
import { useMedia } from "@/lib/useMedia";

/** Custom cursor: a dot that grows into a "View" bubble over [data-cursor] elements. */
export default function Cursor() {
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const enabled = fine && !reduced;
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // last hovered element, so React only re-renders when the target changes
  const last = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      // follow the mouse 1:1, no easing
      x.set(e.clientX);
      y.set(e.clientY);
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      if (t === last.current) return;
      last.current = t;
      setHovering(!!t);
      setLabel(t?.dataset.cursor ?? null);
    };
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      document.body.classList.remove("has-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;
  const size = label ? 96 : hovering ? 48 : 12;

  return (
    <motion.div
      aria-hidden
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[70] mix-blend-difference"
    >
      <motion.div
        animate={{ width: size, height: size }}
        transition={{ type: "spring", stiffness: 600, damping: 32 }}
        className="flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-xs font-semibold uppercase tracking-wider text-black"
      >
        {label && <span className="mix-blend-normal">{label}</span>}
      </motion.div>
    </motion.div>
  );
}
