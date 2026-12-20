"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export function NovusWatermark() {
  const [mounted, setMounted] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    let frame = 0;
    let current = 0;

    const tick = () => {
      const h = window.innerHeight;
      const max = document.documentElement.scrollHeight - h;
      const box = document.getElementById("portfolio")?.getBoundingClientRect();
      const onPortfolio = !!box && box.top < h * 0.8 && box.bottom > h * 0.2;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      current += (progress - current) * 0.08;

      if (word.current) word.current.style.opacity = onPortfolio ? "0" : "1";
      word.current?.style.setProperty("--a", window.scrollY < h * 0.6 ? "1" : "0.22");
      if (bar.current) bar.current.style.height = `${current * 100}%`;
      frame = requestAnimationFrame(tick);
    };

    tick();
    return () => cancelAnimationFrame(frame);
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none select-none mix-blend-difference transition-opacity duration-700"
      style={{ position: "fixed", top: 96, bottom: 40, right: 10, zIndex: 40, display: "flex", alignItems: "center", gap: 10 }}
    >
      <span
        ref={word}
        className="font-display font-bold tracking-tighter text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,var(--a,1))]"
        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", fontSize: "min(9vw, 13vh)", lineHeight: 1, transition: "opacity 0.7s" }}
      >
        NOVUS
      </span>
      <div style={{ position: "relative", alignSelf: "stretch", width: 2, background: "rgba(255,255,255,0.25)" }}>
        <div ref={bar} style={{ position: "absolute", top: 0, left: 0, width: "100%", height: 0, background: "#fff" }} />
      </div>
    </div>,
    document.body
  );
}