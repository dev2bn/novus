"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = dot.current;
    const r = ring.current;
    if (!d || !r) return;
    if (!window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;

    document.documentElement.classList.add("has-cursor");
    gsap.set([d, r], { xPercent: -50, yPercent: -50 });
    const dx = gsap.quickTo(d, "x", { duration: 0.1, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.1, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3" });

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const t = e.target as Element;
      const typing = !!t.closest("input:not([type=checkbox]), textarea");
      const active = !!t.closest("a, button, label, input[type=checkbox]");
      gsap.to([d, r], { autoAlpha: typing ? 0 : 1, duration: 0.2, overwrite: "auto" });
      gsap.to(r, { scale: active ? 1.8 : 1, duration: 0.35, overwrite: "auto" });
    };
    const hide = () => gsap.to([d, r], { autoAlpha: 0, duration: 0.2, overwrite: "auto" });

    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  const base = "pointer-events-none invisible fixed top-0 left-0 z-[9999] rounded-full mix-blend-difference";

  return (
    <>
      <div ref={dot} aria-hidden="true" className={`${base} size-1.5 bg-white`} />
      <div ref={ring} aria-hidden="true" className={`${base} size-9 border border-white`} />
    </>
  );
}