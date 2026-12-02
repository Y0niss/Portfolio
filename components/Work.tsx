"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "motion/react";
import { projects, type Project } from "@/lib/data";
import { SplitText } from "./Reveal";
import BuildCanvas from "./BuildCanvas";

const ease = [0.22, 1, 0.36, 1] as const;

function Card({ p, i }: { p: Project; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  // 0 → 1 while the card travels from the bottom of the screen to its center
  const { scrollYProgress: build } = useScroll({ target: ref, offset: ["start end", "center center"] });

  // 3D tilt + spotlight
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(500px circle at ${mx}% ${my}%, rgba(0,71,255,0.22), transparent 60%)`;

  return (
    <motion.a
      ref={ref}
      href={p.url}
      target="_blank"
      rel="noreferrer"
      data-cursor="View"
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, delay: (i % 2) * 0.15, ease }}
      className={`group block ${i % 2 ? "md:mt-32" : ""}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, backgroundColor: p.color }}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          ry.set((px - 0.5) * 10);
          rx.set((0.5 - py) * 10);
          mx.set(px * 100);
          my.set(py * 100);
        }}
        onPointerLeave={() => {
          rx.set(0);
          ry.set(0);
        }}
        className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line"
      >
        <BuildCanvas p={build} project={p} index={i} />
        <motion.div
          aria-hidden
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      </motion.div>

      <div className="mt-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-bold md:text-3xl">
            <span className="bg-gradient-to-r from-accent to-violet bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
              {p.title}
            </span>
          </h3>
          <p className="mt-2 text-muted">{p.description}</p>
        </div>
        <div className="flex flex-none flex-col items-end gap-2 text-sm">
          <span className="rounded-full border border-white/15 px-3 py-1.5 text-paper/80">{p.role}</span>
          <span className="text-muted">{p.year}</span>
        </div>
      </div>
    </motion.a>
  );
}

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-7xl px-6 py-32 md:px-10">
      <div className="mb-20 flex flex-wrap items-end justify-between gap-6 border-b border-line pb-8">
        <SplitText text="Selected work" className="font-display text-5xl font-bold tracking-tight md:text-7xl" />
        <p className="text-muted">{String(projects.length).padStart(2, "0")} projects</p>
      </div>
      <div className="grid gap-x-10 gap-y-20 md:grid-cols-2">
        {projects.map((p, i) => (
          <Card key={p.title} p={p} i={i} />
        ))}
      </div>
    </section>
  );
}
