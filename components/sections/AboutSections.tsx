"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { values } from "@/lib/content/pages";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Words({ text, accent }: { text: string; accent?: RegExp }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
            <span className={`as-word inline-block${accent && accent.test(w) ? " text-accent-soft" : ""}`}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

const pillars = [
  {
    n: "01",
    label: "Notre vision",
    text: "Un Gabon o\u00f9 chaque entrepreneur, du petit commerce \u00e0 la grande entreprise, s\u2019appuie sur le num\u00e9rique au quotidien.",
  },
  {
    n: "02",
    label: "Notre mission",
    text: "Concevoir des outils simples et fiables, et des solutions sur mesure aux standards internationaux.",
  },
];

export function AboutPillars() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".ap-col").forEach((col, i) => {
          const tl = gsap.timeline({ delay: i * 0.1, scrollTrigger: { trigger: col, start: "top 82%", once: true } });
          tl.fromTo(col.querySelector(".ap-line"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power3.out" })
            .from(col.querySelector(".ap-label"), { autoAlpha: 0, y: 14, duration: 0.7, ease: "power3.out" }, "<0.2")
            .from(col.querySelectorAll(".as-word"), { yPercent: 110, duration: 0.9, ease: "power3.out", stagger: 0.04 }, "<0.1");
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-theme="dark" className="bg-graphite px-6 pt-24 pb-56 text-paper md:px-12 md:pt-36 md:pb-80">
      <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-2 md:gap-24">
        {pillars.map((p) => (
          <div key={p.n} className="ap-col">
            <div className="relative h-px bg-paper/15">
              <span className="ap-line absolute inset-0 origin-left bg-accent-soft" />
            </div>
            <p className="ap-label mt-6 flex items-center gap-4 font-mono text-xs tracking-[0.25em] text-accent-soft uppercase">
              <span>{p.n}</span>
              <span>{p.label}</span>
            </p>
            <p className="font-display mt-10 text-[clamp(1.625rem,3vw,2.75rem)] leading-[1.12] font-semibold tracking-tight text-balance">
              <Words text={p.text} />
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AboutValues() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".av-label", { autoAlpha: 0, y: 14, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: ".av-head", start: "top 85%", once: true } });
        gsap.from(".av-head .as-word", { yPercent: 110, duration: 0.9, ease: "power3.out", stagger: 0.05, scrollTrigger: { trigger: ".av-head", start: "top 85%", once: true } });
        const st = { trigger: ".av-list", start: "top 85%", once: true };
        gsap.fromTo(".av-line", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power3.out", stagger: 0.12, scrollTrigger: st });
        gsap.from(".av-in > :not(:first-child)", { autoAlpha: 0, y: 24, duration: 0.9, ease: "power3.out", stagger: 0.04, delay: 0.3, scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-theme="light" className="bg-paper px-6 pt-24 pb-56 text-ink md:px-12 md:pt-36 md:pb-80">
      <div className="mx-auto max-w-[1400px]">
        <div className="av-head grid gap-8 md:grid-cols-12">
          <p className="av-label font-mono text-xs tracking-[0.25em] text-ink/60 uppercase md:col-span-3">Nos valeurs</p>
          <h2 className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.1] font-semibold tracking-tight text-balance md:col-span-8 md:col-start-5">
            <Words text={"Ce qui guide chacun de nos choix."} />
          </h2>
        </div>

        <ul className="av-list group/list mt-16 grid gap-y-12 md:mt-24 md:grid-cols-5">
          {values.map((v, i) => (
            <li key={v.name} className="transition-opacity duration-500 group-hover/list:opacity-40 hover:opacity-100! md:pr-6">
              <div className="av-in">
                <div className="relative h-px bg-ink/15">
                  <span className="av-line absolute inset-0 origin-left bg-ink" />
                </div>
                <p className="mt-6 font-mono text-xs tracking-[0.25em] text-ink/50">{String(i + 1).padStart(2, "0")}</p>
                <p className="font-display mt-6 text-xl font-semibold tracking-tight md:text-2xl">{v.name}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink/70">{v.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutPhilosophy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const st = { trigger: ".aph-text", start: "top 85%", once: true };
        gsap.from(".aph-label", { autoAlpha: 0, y: 14, duration: 0.8, ease: "power3.out", scrollTrigger: st });
        gsap.from(".as-word", { yPercent: 110, duration: 1, ease: "power3.out", stagger: 0.06, scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-theme="dark" className="bg-ink px-6 pt-24 pb-56 text-paper md:px-12 md:pt-36 md:pb-80">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12">
        <p className="aph-label font-mono text-xs tracking-[0.25em] text-steel uppercase md:col-span-3">Philosophie technologique</p>
        <p className="aph-text font-display text-[clamp(1.75rem,3.8vw,3.5rem)] leading-[1.1] font-semibold tracking-tight text-balance md:col-span-8 md:col-start-5">
          <Words text={"Une bonne technologie se fait oublier\u00a0: elle simplifie, elle s\u2019adapte, elle dure."} accent={/simplifie|adapte|dure/} />
        </p>
      </div>
    </section>
  );
}