"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function IntroTitle({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".intro-word",
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.12,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 50%", scrub: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <h2 ref={ref} className="font-display mt-8 text-[clamp(2rem,4.2vw,4rem)] leading-[1.05] font-semibold tracking-tight text-balance">
      {text.split(" ").map((w, i) => (
        <span key={i} className="intro-word mr-[0.25em] inline-block">{w}</span>
      ))}
    </h2>
  );
}