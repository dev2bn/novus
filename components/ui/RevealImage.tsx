"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export function RevealImage({ src, alt }: { src: string; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    const top = layer.current;
    if (!el || !top || !window.matchMedia("(hover: hover)").matches) return;

    let frame = 0;
    let x = 0, y = 0, tx = 0, ty = 0, r = 0, tr = 0;

    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      r += (tr - r) * 0.12;
      top.style.clipPath = `circle(${r}px at ${x}px ${y}px)`;
      frame = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
    };
    const enter = (e: PointerEvent) => {
      move(e);
      x = tx; y = ty;
      tr = Math.max(110, el.clientWidth * 0.16);
    };
    const leave = () => { tr = 0; };

    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    loop();
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={box} className="absolute inset-0">
      <div ref={layer} aria-hidden="true" className="absolute inset-0" style={{ clipPath: "circle(0px at 50% 50%)" }}>
        <Image src={src} alt={alt} fill sizes="100vw" quality={100} className="object-cover" />
      </div>
    </div>
  );
}