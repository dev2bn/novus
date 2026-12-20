"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/animations/Reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const items = [
  {
    name: "Utilit\u00e9 d\u2019abord",
    text: "Chaque outil r\u00e9pond \u00e0 un besoin r\u00e9el. Si ce n\u2019est pas utile, nous ne le construisons pas.",
  },
  {
    name: "Responsabilit\u00e9",
    text: "Nous tenons nos engagements, sur la qualit\u00e9 comme sur les d\u00e9lais, et nous traitons avec soin ce que nos clients nous confient.",
  },
  {
    name: "\u00c9volution et innovation",
    text: "Nos outils \u00e9voluent avec ceux qui les utilisent, en s\u2019appuyant sur les technologies r\u00e9centes.",
  },
];

export function AboutValues() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [plain, setPlain] = useState(false);

  useEffect(() => {
    setPlain(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".avx-row").forEach((row, i) => {
          ScrollTrigger.create({
            trigger: row,
            start: "top 62%",
            end: "bottom 38%",
            onToggle: (self) => {
              if (self.isActive) setActive(i);
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-theme="light" className="bg-paper px-6 pt-24 pb-24 text-ink md:px-12 md:pt-36 md:pb-32">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="grid gap-8 md:grid-cols-12">
          <p className="font-mono text-xs tracking-[0.25em] text-ink/60 uppercase md:col-span-3">Nos valeurs</p>
          <h2 className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-balance md:col-span-8 md:col-start-5">
            Ce qui guide chacun de nos choix.
          </h2>
        </Reveal>

        <ol className="mt-16 md:mt-28">
          {items.map((it, i) => {
            const on = plain || active === i;
            return (
              <li
                key={it.name}
                className="avx-row relative border-t border-ink/15 py-10 last:border-b md:py-14"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActive(i);
                }}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -top-px h-px origin-left bg-[#4264a0] transition-transform duration-700 ease-out motion-reduce:transition-none ${
                    on ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <div className="grid gap-4 md:grid-cols-12 md:gap-10">
                  <p className={`font-mono text-xs tracking-[0.25em] transition-colors duration-500 md:col-span-1 md:pt-5 ${on ? "text-[#4264a0]" : "text-ink/40"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <div className="md:col-span-11">
                    <h3
                      className={`font-display text-[clamp(2.25rem,6.2vw,6.5rem)] leading-[1.02] font-semibold tracking-tight text-balance text-ink transition-[color,-webkit-text-stroke-color] duration-500 motion-reduce:transition-none ${
                        on
                          ? "md:[-webkit-text-stroke:1.5px_#0a0a0a]"
                          : "md:text-transparent md:[-webkit-text-stroke:1.5px_rgba(10,10,10,0.32)]"
                      }`}
                    >
                      {it.name}
                    </h3>
                    <p
                      className={`mt-6 max-w-xl text-base leading-relaxed text-ink/75 transition-transform duration-700 ease-out motion-reduce:transition-none md:text-lg ${
                        on ? "md:translate-x-6" : "md:translate-x-0"
                      }`}
                    >
                      {it.text}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}