"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { introImage } from "@/lib/content/assets";

const pillars = [
  ["01", "Conception", "Des solutions utiles"],
  ["02", "Développement", "Logiciels et IA"],
  ["03", "Déploiement", "Prêtes à évoluer"],
];

const mask = "radial-gradient(circle 160px at var(--x) var(--y), black 25%, transparent 100%)";

export function IntroImage() {
  const area = useRef<HTMLDivElement>(null);
  const to = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null);

  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const pos = { x: 0, y: 0 };
    const apply = () => {
      el.style.setProperty("--x", `${pos.x}px`);
      el.style.setProperty("--y", `${pos.y}px`);
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vars = { duration: reduced ? 0 : 0.6, ease: "power3", onUpdate: apply };
    to.current = { x: gsap.quickTo(pos, "x", vars), y: gsap.quickTo(pos, "y", vars) };
    return () => gsap.killTweensOf(pos);
  }, []);

  const follow = (e: PointerEvent<HTMLDivElement>, jump = false) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    to.current?.x(x, jump ? x : undefined);
    to.current?.y(y, jump ? y : undefined);
  };

  return (
    <div className="rounded-2xl bg-ink/[0.04] p-2 shadow-[inset_0_2px_8px_rgba(0,0,0,0.08),0_1px_0_rgba(255,255,255,0.9)]">
      <div
        ref={area}
        onPointerEnter={(e) => follow(e, true)}
        onPointerMove={(e) => follow(e)}
        className="group relative aspect-[16/10] touch-pan-y overflow-hidden rounded-xl bg-graphite select-none"
      >
        <Image
          src={introImage}
          alt="Novus"
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/75 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <div
          aria-hidden="true"
          style={{ maskImage: mask, WebkitMaskImage: mask }}
          className="absolute inset-0 flex items-center justify-center bg-white/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        >
          <span className="font-display text-[clamp(3rem,9vw,8rem)] font-bold tracking-tight text-white">NOVUS</span>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_6px_24px_rgba(0,0,0,0.3),inset_0_0_0_1px_rgba(0,0,0,0.08)]"
        />
        <ul className="absolute inset-x-2 bottom-2 grid grid-cols-3 gap-2 transition-opacity duration-500 group-hover:opacity-0 md:inset-x-4 md:bottom-4">
          {pillars.map(([number, title, text]) => (
            <li key={number} className="rounded-lg border border-white/15 bg-black/40 p-2 text-white backdrop-blur-md md:p-4">
              <span className="font-mono text-[10px] tracking-[0.2em] text-white/60">{number}</span>
              <p className="font-display mt-1 text-[11px] font-semibold md:text-sm">{title}</p>
              <p className="mt-1 hidden text-xs text-white/70 lg:block">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}