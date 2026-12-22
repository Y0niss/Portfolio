"use client";

import { useEffect, useRef } from "react";

/** Fixed canvas behind the page. If WebGL can't start, `.flat` shows plain screenshots instead. */
export default function Scene() {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    import("@/lib/scene.js")
      .then((m) => document.fonts.ready.then(() => m.startScene()))
      .catch(() => document.documentElement.classList.add("flat"));
  }, []);
  return <canvas id="gl" aria-hidden="true" />;
}
