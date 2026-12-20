"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Row = { label: string; value: string };

export function IntroFacts({ rows }: { rows: Row[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".fact-line", {
          scaleX: 0,
          transformOrigin: "left center",
          stagger: 0.15,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="mt-10">
      <dl>
        {rows.map((r) => (
          <div key={r.label} className="relative grid grid-cols-[6.5rem_1fr] gap-4 py-3.5 text-sm">
            <span aria-hidden="true" className="fact-line absolute inset-x-0 top-0 h-px bg-ink/15" />
            <dt className="text-ink/50">{r.label}</dt>
            <dd className="font-medium text-ink">{r.value}</dd>
          </div>
        ))}
      </dl>
      <span aria-hidden="true" className="fact-line block h-px bg-ink/15" />
    </div>
  );
}