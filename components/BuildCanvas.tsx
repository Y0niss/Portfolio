"use client";

import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { Project } from "@/lib/data";

/**
 * A fake design-tool canvas that "builds" the project as the user scrolls.
 * p: 0 → 1 scroll progress for this card.
 *   0.00–0.15  canvas grid + frame outline draw in
 *   0.15–0.45  wireframe blocks get drawn one by one
 *   0.45–0.62  blocks get filled with the project color, cursor edits them
 *   0.62–0.86  the real site/thumbnail is revealed top → bottom
 *   0.86–1.00  status flips to "Live"
 */

type B = { x: number; y: number; w: number; h: number; r?: number; label?: string };

const blocks: B[] = [
  { x: 4, y: 4, w: 92, h: 8, label: "Nav" },
  { x: 8, y: 20, w: 48, h: 7, label: "H1" },
  { x: 8, y: 30, w: 34, h: 7 },
  { x: 8, y: 41, w: 40, h: 3 },
  { x: 8, y: 48, w: 16, h: 8, r: 999, label: "Button" },
  { x: 58, y: 18, w: 34, h: 38, label: "Image" },
  { x: 8, y: 64, w: 26, h: 28, label: "Card" },
  { x: 37, y: 64, w: 26, h: 28 },
  { x: 66, y: 64, w: 26, h: 28 },
];

function Block({ b, i, p, color }: { b: B; i: number; p: MotionValue<number>; color: string }) {
  const s = 0.15 + i * 0.033;
  const draw = useTransform(p, [s, s + 0.06], [0, 1]);
  const fill = useTransform(p, [0.45 + i * 0.015, 0.55 + i * 0.015], [0, 1]);
  const outline = useTransform(p, [0.6, 0.66], [1, 0]);
  return (
    <motion.div
      className="absolute"
      style={{
        left: `${b.x}%`,
        top: `${b.y}%`,
        width: `${b.w}%`,
        height: `${b.h}%`,
        scaleX: draw,
        opacity: draw,
        originX: 0,
      }}
    >
      <div
        className="absolute inset-0 bg-white/[0.06]"
        style={{ borderRadius: b.r ? 999 : 6 }}
      />
      <motion.div
        className="absolute inset-0"
        style={{
          borderRadius: b.r ? 999 : 6,
          background: i === 4 ? "var(--color-accent)" : `color-mix(in srgb, ${color} 55%, white 12%)`,
          opacity: fill,
        }}
      />
      <motion.div
        className="absolute inset-0 border border-dashed border-accent/60"
        style={{ borderRadius: b.r ? 999 : 6, opacity: outline }}
      />
      {b.label && (
        <motion.span
          className="absolute -top-4 left-0 whitespace-nowrap font-mono text-[9px] text-hi/80"
          style={{ opacity: outline }}
        >
          {b.label}
        </motion.span>
      )}
    </motion.div>
  );
}

export default function BuildCanvas({
  p: raw,
  project,
  index,
}: {
  p: MotionValue<number>;
  project: Project;
  index: number;
}) {
  const reduce = useReducedMotion();
  // reduced motion → show the finished state
  const p = useTransform(raw, (v) => (reduce ? 1 : v));

  const gridOpacity = useTransform(p, [0, 0.12, 0.8, 1], [0, 1, 1, 0.35]);
  const frameDraw = useTransform(p, [0.02, 0.16], [0, 1]);
  const wireOpacity = useTransform(p, [0.7, 0.86], [1, 0]);

  // real content reveal (top → bottom)
  const reveal = useTransform(p, [0.62, 0.86], [100, 0]);
  const clip = useMotionTemplate`inset(0% 0% ${reveal}% 0% round 8px)`;
  const scanTop = useTransform(reveal, (r) => `${100 - r}%`);
  const scanOpacity = useTransform(p, [0.6, 0.63, 0.84, 0.87], [0, 1, 1, 0]);

  // fake cursor path across the blocks
  const cx = useTransform(p, [0.12, 0.25, 0.38, 0.5, 0.6, 0.72, 0.9], [80, 30, 70, 20, 75, 50, 88]);
  const cy = useTransform(p, [0.12, 0.25, 0.38, 0.5, 0.6, 0.72, 0.9], [90, 26, 38, 55, 78, 40, 92]);
  const cLeft = useMotionTemplate`${cx}%`;
  const cTop = useMotionTemplate`${cy}%`;
  const cursorOpacity = useTransform(p, [0.1, 0.14, 0.9, 0.96], [0, 1, 1, 0]);

  // progress number + status
  const pct = useTransform(p, (v) => `${Math.min(100, Math.round(Math.max(0, v) * 116))}%`);
  const building = useTransform(p, [0.86, 0.9], [1, 0]);
  const live = useTransform(p, [0.86, 0.9], [0, 1]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* dotted canvas */}
      <motion.div
        aria-hidden
        className="absolute inset-0"
        style={{
          opacity: gridOpacity,
          backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />

      {/* tool header */}
      <div className="absolute inset-x-0 top-0 flex h-[9%] min-h-7 items-center justify-between border-b border-white/10 bg-black/30 px-4 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="ml-3 truncate font-mono text-[10px] text-white/60">
            {String(index + 1).padStart(2, "0")} · younis / {project.title.toLowerCase().replace(/\s+/g, "-")}
          </span>
        </div>
        <div className="relative h-5 w-24 font-mono text-[10px]">
          <motion.span
            style={{ opacity: building }}
            className="absolute right-0 top-0 flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-0.5 text-white/80"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Building <motion.span>{pct}</motion.span>
          </motion.span>
          <motion.span
            style={{ opacity: live }}
            className="absolute right-0 top-0 rounded-full bg-accent px-2 py-0.5 font-semibold text-white"
          >
            ● Live
          </motion.span>
        </div>
      </div>

      {/* the frame */}
      <div className="absolute bottom-[6%] left-[6%] right-[6%] top-[16%]">
        <span className="absolute -top-4 left-0 font-mono text-[9px] text-white/50">Frame · Desktop 1440</span>

        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden>
          <motion.rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            rx="8"
            fill="none"
            stroke="var(--color-accent)"
            strokeOpacity="0.7"
            strokeWidth="1"
            style={{ pathLength: frameDraw }}
          />
        </svg>

        {/* wireframe */}
        <motion.div className="absolute inset-0" style={{ opacity: wireOpacity }}>
          {blocks.map((b, i) => (
            <Block key={i} b={b} i={i} p={p} color={project.color} />
          ))}
        </motion.div>

        {/* real content */}
        <motion.div
          className="absolute inset-0 overflow-hidden rounded-lg"
          style={{ clipPath: clip, backgroundColor: project.color }}
        >
          {project.embed ? (
            <iframe
              src={project.url}
              title={`${project.title} live preview`}
              loading="lazy"
              tabIndex={-1}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 h-[400%] w-[400%] origin-top-left scale-[0.25] border-0 bg-white"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.thumbnail}
                alt={`${project.title} preview`}
                className="max-h-[50%] max-w-[55%] object-contain transition-transform duration-700 ease-out group-hover:scale-110"
              />
            </div>
          )}
        </motion.div>

        {/* scan line */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 h-px bg-accent shadow-[0_0_12px_2px_rgba(0,71,255,0.8)]"
          style={{ top: scanTop, opacity: scanOpacity }}
        />

        {/* fake cursor */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute z-10"
          style={{ left: cLeft, top: cTop, opacity: cursorOpacity }}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" className="drop-shadow">
            <path d="M1 1l5 14 2-6 6-2z" fill="var(--color-accent)" stroke="#05070D" strokeWidth="1" />
          </svg>
          <span className="ml-3 rounded bg-accent px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white">
            Younis
          </span>
        </motion.div>
      </div>
    </div>
  );
}
