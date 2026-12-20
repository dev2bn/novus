"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ImageReveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const inner = ref.current!.firstElementChild as HTMLElement;
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
        tl.fromTo(ref.current, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power4.inOut" });
        tl.fromTo(inner, { scale: 1.12 }, { scale: 1, duration: 1.6, ease: "power3.out" }, 0);
      });
      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div className={className}>
      <div ref={ref} className="relative aspect-[4/3] overflow-hidden rounded-xl md:aspect-auto md:h-full md:min-h-[640px] md:[&>*]:h-full">
        <div className="h-full w-full">{children}</div>
      </div>
    </div>
  );
}