"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** Infinite marquee whose speed and direction react to scroll velocity. */
export default function Marquee({ items, baseVelocity = -2 }: { items: string[]; baseVelocity?: number }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-25, -50, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  const row = (
    <>
      {items.map((s) => (
        <span key={s} className="flex items-center gap-10 pr-10">
          {s}
          <span className="text-hi">✦</span>
        </span>
      ))}
    </>
  );

  return (
    <div aria-hidden className="overflow-hidden border-y border-line py-8">
      <motion.div
        style={{ x }}
        className="flex whitespace-nowrap font-display text-5xl font-bold tracking-tight md:text-7xl"
      >
        {row}
        {row}
        {row}
        {row}
      </motion.div>
    </div>
  );
}
