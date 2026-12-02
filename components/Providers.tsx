"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import Cursor from "./Cursor";
import ScrollProgress from "./ScrollProgress";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.09, smoothWheel: true, anchors: true }}>
      <MotionConfig reducedMotion="user">
        <ScrollProgress />
        <Cursor />
        {children}
      </MotionConfig>
    </ReactLenis>
  );
}
