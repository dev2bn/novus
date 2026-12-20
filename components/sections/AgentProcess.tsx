"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/animations/Reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ACCENT = "#8ea3cc";

const steps = [
  {
    title: "Premier contact",
    text: "Si aucun de nos agents existants ne convient, vous nous \u00e9crivez. Nous planifions ensuite un rendez-vous.",
    together: false,
  },
  {
    title: "Rendez-vous",
    text: "Nos \u00e9quipes viennent \u00e0 vous, ou \u00e9changent \u00e0 distance, selon votre disponibilit\u00e9 et votre pr\u00e9f\u00e9rence. Nous \u00e9tudions en profondeur votre situation, vos besoins et vos process.",
    together: true,
  },
  {
    title: "Inventaire des outils",
    text: "Vous nous indiquez les outils que vous utilisez en interne : l\u2019agent devra travailler avec eux.",
    together: false,
  },
  {
    title: "Validation de la compr\u00e9hension",
    text: "Nous reformulons ce que nous avons compris. Vous confirmez ou vous corrigez. Rien ne d\u00e9marre sans votre accord.",
    together: true,
  },
  {
    title: "Devis et calendrier",
    text: "Nous fixons le co\u00fbt et les d\u00e9lais avant de commencer.",
    together: false,
  },
  {
    title: "D\u00e9veloppement",
    text: "Nos \u00e9quipes construisent l\u2019agent \u00e0 partir de vos process, dans les d\u00e9lais fix\u00e9s.",
    together: false,
  },
  {
    title: "Test et ajustements",
    text: "Nous livrons une premi\u00e8re version que vous testez. Nous la modifions autant que n\u00e9cessaire, jusqu\u2019\u00e0 votre validation.",
    together: true,
  },
  {
    title: "Mise en route",
    text: "Installation et prise en main par vos \u00e9quipes, pour que l\u2019agent soit r\u00e9ellement op\u00e9rationnel.",
    together: false,
  },
];

const notes = [
  { label: "Petite ou grande", text: "La d\u00e9marche est la m\u00eame, \u00e0 l\u2019\u00e9chelle de votre entreprise : un commerce de quartier comme un groupe." },
  { label: "Confidentialit\u00e9", text: "Les informations que vous nous confiez sur vos process restent confidentielles." },
];

export function AgentProcess() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const list = el.querySelector<HTMLElement>(".ap-list")!;
      const fill = el.querySelector<HTMLElement>(".ap-fill")!;
      const steps = Array.from(el.querySelectorAll<HTMLElement>(".ap-step"));
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lit = steps.map(() => false);

      const apply = (it: HTMLElement, on: boolean, instant: boolean) => {
        const body = it.querySelectorAll(".ap-body");
        const dot = it.querySelector(".ap-dot");
        const num = it.querySelector(".ap-num");
        const rule = it.querySelector(".ap-rule");
        const d = instant ? 0 : undefined;
        gsap.to(body, { opacity: on ? 1 : 0.3, duration: d ?? 0.6, overwrite: "auto" });
        gsap.to(rule, { scaleX: on ? 1 : 0, duration: d ?? (on ? 1.1 : 0.4), ease: "power3.out", overwrite: "auto" });
        gsap.to(num, { color: on ? ACCENT : "rgba(142,163,204,0)", duration: d ?? 0.7, overwrite: "auto" });
        gsap.to(dot, {
          backgroundColor: on ? ACCENT : "#1a1a1a",
          borderColor: on ? ACCENT : "rgba(255,255,255,0.4)",
          scale: on ? 1.3 : 1,
          duration: d ?? 0.5,
          overwrite: "auto",
        });
      };

      if (reduce) {
        gsap.set(fill, { scaleY: 1 });
        steps.forEach((s) => apply(s, true, true));
        return;
      }

      gsap.set(steps.map((s) => s.querySelectorAll(".ap-body")), { opacity: 0.3 });
      gsap.set(el.querySelectorAll(".ap-rule"), { scaleX: 0 });
      gsap.set(el.querySelectorAll(".ap-num"), { color: "rgba(142,163,204,0)" });

      let raf = 0;
      const update = () => {
        raf = 0;
        const line = window.innerHeight * 0.62;
        const r = list.getBoundingClientRect();
        const total = Math.max(1, r.height - 16);
        gsap.set(fill, { scaleY: Math.min(1, Math.max(0, (line - r.top - 8) / total)) });
        steps.forEach((s, i) => {
          const on = s.getBoundingClientRect().top < line;
          if (on !== lit[i]) {
            lit[i] = on;
            apply(s, on, false);
          }
        });
      };
      const schedule = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };

      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      window.addEventListener("load", schedule);
      const t1 = window.setTimeout(schedule, 400);
      const t2 = window.setTimeout(schedule, 1500);
      return () => {
        if (raf) cancelAnimationFrame(raf);
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
        window.removeEventListener("load", schedule);
      };
    },
    { scope: root }
  );

  return (
    <section ref={root} data-theme="dark" className="bg-graphite px-6 pt-20 pb-56 text-paper md:px-12 md:pt-28 md:pb-80">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft uppercase">{"Notre m\u00e9thode"}</p>
            <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
              {"De votre besoin \u00e0 votre agent."}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={0.12}>
            <p className="text-base leading-relaxed text-paper/70 md:text-lg">
              {"Votre agent est construit autour de vos process, pas l\u2019inverse. Voici comment nous proc\u00e9dons, de la premi\u00e8re prise de contact \u00e0 la mise en service."}
            </p>
          </Reveal>
        </div>

        <ol className="ap-list relative mt-16 md:mt-24">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-4 w-px bg-paper/15 md:left-8" />
          <span aria-hidden="true" className="ap-fill absolute top-2 bottom-2 left-4 w-px origin-top bg-accent-soft md:left-8" />

          {steps.map((s, i) => (
            <li key={s.title} className="ap-step grid grid-cols-[2rem_1fr] gap-x-6 pb-14 last:pb-0 md:grid-cols-[4rem_1fr] md:gap-x-10 md:pb-20">
              <span className="relative z-10 flex justify-center pt-1.5">
                <span className="ap-dot block size-3 rounded-full border border-paper/40 bg-[#1a1a1a]" />
              </span>
              <div className="relative">
                <span aria-hidden="true" className="absolute inset-x-0 top-[0.4rem] h-px bg-paper/10" />
                <span aria-hidden="true" className="ap-rule absolute inset-x-0 top-[0.4rem] h-px origin-left bg-accent-soft/60" />
                <div className="ap-body grid gap-4 pt-8 md:grid-cols-12 md:gap-10 md:pt-10">
                  <span
                    aria-hidden="true"
                    className="ap-num font-display text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.9] font-semibold md:col-span-4"
                    style={{ color: "transparent", WebkitTextStroke: "1px rgba(142,163,204,0.5)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="md:col-span-4 md:pt-3">
                    <p className="font-display text-xl font-semibold tracking-tight md:text-2xl">{s.title}</p>
                    {s.together && (
                      <span className="mt-4 inline-block rounded-full border border-accent-soft/50 px-3 py-1 font-mono text-[0.6rem] tracking-[0.2em] text-accent-soft uppercase">Ensemble</span>
                    )}
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-paper/70 md:col-span-4 md:pt-4 md:text-base">{s.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-8 md:mt-24 md:grid-cols-2 md:gap-10">
          {notes.map((n, i) => (
            <Reveal key={n.label} delay={i * 0.08}>
              <div className="border-t border-paper/15 pt-5">
                <p className="font-mono text-[0.7rem] tracking-[0.25em] text-paper/50 uppercase">{n.label}</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/75 md:text-base">{n.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 md:mt-20">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-paper px-7 py-3.5 text-sm font-medium text-ink transition-opacity duration-300 hover:opacity-85"
          >
            {"Planifier un rendez-vous \u2192"}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
