"use client";

import { useEffect } from "react";

const stops = [0, 0.013, 0.049, 0.104, 0.175, 0.259, 0.352, 0.45, 0.55, 0.648, 0.741, 0.825, 0.896, 0.951, 1];

export function JunctionBlend({ first = 1 }: { first?: number }) {
  useEffect(() => {
    const created: HTMLElement[] = [];
    const hidden: HTMLElement[] = [];

    const build = () => {
      created.splice(0).forEach((n) => n.remove());
      const tall = window.matchMedia("(min-width: 768px)").matches;
      const height = tall ? 288 : 192;
      const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));

      document.querySelectorAll<HTMLElement>("[data-sf], [data-fade]").forEach((n) => {
        n.style.display = "none";
        hidden.push(n);
      });

      for (let i = first; i < sections.length - 1; i++) {
        const prev = sections[i];
        const next = sections[i + 1];
        if (prev.querySelector("[data-keep]")) continue;
        const bg = getComputedStyle(next).backgroundColor;
        if (!bg || bg === "rgba(0, 0, 0, 0)" || bg === "transparent") continue;
        const sameBg = getComputedStyle(prev).backgroundColor === bg;
        if (sameBg) continue;
        if (getComputedStyle(prev).position === "static") prev.style.position = "relative";

        const steps = stops
          .map((a, k) => `color-mix(in srgb, ${bg} ${Math.round(a * 100)}%, transparent) ${Math.round((k / (stops.length - 1)) * 100)}%`)
          .join(", ");
        const el = document.createElement("div");
        el.setAttribute("aria-hidden", "true");
        el.style.cssText = `position:absolute;left:0;right:0;bottom:-1px;height:${height + 1}px;z-index:1;pointer-events:none;background:linear-gradient(to bottom, ${steps})`;
        prev.appendChild(el);
        created.push(el);
      }
    };

    build();
    window.addEventListener("resize", build);
    return () => {
      window.removeEventListener("resize", build);
      created.forEach((n) => n.remove());
      hidden.forEach((n) => (n.style.display = ""));
    };
  }, [first]);

  return null;
}