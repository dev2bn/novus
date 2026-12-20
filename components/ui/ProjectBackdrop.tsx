"use client";

import { useEffect, useRef } from "react";

type Box = { l: number; t: number; r: number; b: number };
const area = (a: Box) => Math.max(0, a.r - a.l) * Math.max(0, a.b - a.t);
const inter = (a: Box, b: Box) =>
  area({ l: Math.max(a.l, b.l), t: Math.max(a.t, b.t), r: Math.min(a.r, b.r), b: Math.min(a.b, b.b) });
const toBox = (r: DOMRect): Box => ({ l: r.left, t: r.top, r: r.right, b: r.bottom });

export function ProjectBackdrop({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const card = el?.closest("article");
    const section = el?.closest("section");
    if (!el || !card || !section) return;

    const place = () => {
      const frameEl = card.querySelector(".js-frame");
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (!frameEl || !w || !h) return;

      const cr = card.getBoundingClientRect();
      const f = toBox(frameEl.getBoundingClientRect());
      const fw = f.r - f.l;
      const fh = f.b - f.t;
      const margin = 24;

      const obstacles = Array.from(section.querySelectorAll("h1,h2,h3,p,.js-frame"))
        .filter((o) => o !== frameEl && !frameEl.contains(o) && !el.contains(o))
        .map((o) => toBox(o.getBoundingClientRect()))
        .filter((b) => area(b) > 0);

      const candidates: [number, number][] = [
        [f.l + (fw - w) / 2, f.t - h * 0.62],
        [f.l, f.t - h * 0.62],
        [f.r - w, f.t - h * 0.62],
        [f.l - w * 0.55, f.t + (fh - h) / 2],
        [f.r - w * 0.45, f.t + (fh - h) / 2],
        [f.l + (fw - w) / 2, f.b - h * 0.4],
      ];

      let best = candidates[0];
      let bestScore = Infinity;
      candidates.forEach(([x, y], i) => {
        const t: Box = { l: x, t: y, r: x + w, b: y + h };
        let score = i * 20;
        for (const o of obstacles) score += inter(t, o);
        const hidden = inter(t, f);
        score += Math.max(0, area(t) * 0.45 - (area(t) - hidden)) * 2;
        const inside = inter(t, { l: margin, t: -1e6, r: window.innerWidth - margin, b: 1e6 });
        score += (area(t) - inside) * 3;
        if (score < bestScore) { bestScore = score; best = [x, y]; }
      });

      el.style.left = `${best[0] - cr.left}px`;
      el.style.top = `${best[1] - cr.top}px`;
    };

    card.addEventListener("pointerenter", place);
    return () => card.removeEventListener("pointerenter", place);
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className="font-display pointer-events-none absolute top-0 left-0 hidden translate-y-2 text-[clamp(4rem,10vw,11rem)] leading-none font-bold tracking-tighter whitespace-nowrap text-transparent opacity-0 transition-[opacity,translate] duration-700 ease-out select-none [-webkit-text-stroke:1px_rgba(11,11,12,0.22)] group-hover:translate-y-0 group-hover:opacity-100 md:block"
    >
      {text}
    </span>
  );
}