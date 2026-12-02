"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { skills } from "@/lib/data";
import { FadeUp, SplitText } from "./Reveal";

const statement =
  "I'm a UI/UX designer with an MIS degree and a developer's toolkit. I care about clear hierarchy, fast flows and interfaces that feel effortless — then I ship them myself in clean, responsive code.";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

/** Words light up one by one as you scroll. */
function ScrollText() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = statement.split(" ");
  return (
    <p ref={ref} aria-label={statement} className="font-display text-3xl font-medium leading-tight md:text-5xl">
      {words.map((w, i) => (
        <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

function Pills({ title, list }: { title: string; list: string[] }) {
  return (
    <div>
      <p className="mb-4 text-xs uppercase tracking-[0.2em] text-muted">{title}</p>
      <motion.div
        className="flex flex-wrap gap-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
        transition={{ staggerChildren: 0.05 }}
      >
        {list.map((s) => (
          <motion.span
            key={s}
            variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            whileHover={{ y: -4 }}
            className="rounded-full border border-line bg-card px-5 py-2.5 transition-colors hover:border-accent hover:text-hi"
          >
            {s}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-32 md:px-10">
      <SplitText text="About" className="mb-16 font-display text-5xl font-bold tracking-tight md:text-7xl" />
      <ScrollText />
      <div className="mt-24 grid gap-16 md:grid-cols-2">
        <FadeUp>
          <p className="text-lg leading-relaxed text-muted">
            I&apos;ve worked with engineering and consulting companies, turning complex businesses into
            simple, trustworthy websites. Every project starts with the user and ends with code I&apos;m
            proud to ship.
          </p>
        </FadeUp>
        <div className="flex flex-col gap-10">
          <Pills title="Design" list={skills.design} />
          <Pills title="Build" list={skills.build} />
        </div>
      </div>
    </section>
  );
}
