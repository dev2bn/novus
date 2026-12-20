"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/animations/Reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ACCENT = "66,100,160";
const INK = "10,10,10";

const ambition = "Notre ambition\u00a0: contribuer \u00e0 dynamiser l\u2019\u00e9cosyst\u00e8me num\u00e9rique, au Gabon et ailleurs.";

type Node = { x: number; y: number; r: number; stage: number; at: number; big: boolean };

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

// Reseau fixe : 1 = isoles (constat), 2 = outils simples, 3 = sur mesure, 4 = deborde du cadre
const nodes: Node[] = (() => {
  const r = rng(11);
  const list: Node[] = [];
  const add = (n: number, stage: number, from: number, to: number, big: boolean, pos: () => number) => {
    for (let i = 0; i < n; i++) {
      list.push({ x: pos(), y: 0.07 + r() * 0.86, r: big ? 5.5 : 2 + r() * 1.6, stage, at: from + (i / n) * (to - from), big });
    }
  };
  add(5, 0, -0.3, -0.2, false, () => 0.12 + r() * 0.76);
  add(22, 1, 0.16, 0.5, false, () => 0.05 + r() * 0.9);
  add(7, 2, 0.5, 0.72, true, () => 0.12 + r() * 0.76);
  add(14, 3, 0.74, 0.98, false, () => (r() < 0.5 ? -0.05 + r() * 0.1 : 0.95 + r() * 0.1));
  return list;
})();

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const ease = (v: number) => 1 - Math.pow(1 - v, 3);

export function AboutOrigin() {
  const root = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  // Reseau de points en canvas 2D, pilote par le scroll
  useEffect(() => {
    const section = root.current;
    const canvas = cv.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let target = reduce ? 1 : 0;
    let cur = target;
    let raf = 0;

    const draw = (p: number, t: number) => {
      ctx.clearRect(0, 0, w, h);
      const pts = nodes.map((n, i) => ({
        n,
        a: ease(clamp((p - n.at) / 0.07, 0, 1)),
        x: n.x * w + (reduce ? 0 : Math.sin(t * 0.0005 + i * 1.7) * 4),
        y: n.y * h + (reduce ? 0 : Math.cos(t * 0.0004 + i * 2.3) * 4),
      }));

      const lp = clamp((p - 0.42) / 0.25, 0, 1);
      if (lp > 0) {
        const base = Math.min(w, h) * 0.42;
        ctx.lineWidth = 1;
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const A = pts[i];
            const B = pts[j];
            const a = Math.min(A.a, B.a);
            if (a <= 0) continue;
            const reach = A.n.stage === 3 || B.n.stage === 3 ? base * 2 : base;
            const d = Math.hypot(A.x - B.x, A.y - B.y);
            if (d >= reach) continue;
            ctx.strokeStyle = `rgba(${ACCENT},${(a * lp * (1 - d / reach) * 0.55).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(A.x, A.y);
            ctx.lineTo(B.x, B.y);
            ctx.stroke();
          }
        }
      }

      for (const P of pts) {
        if (P.a <= 0) continue;
        const { n } = P;
        if (n.big) {
          ctx.strokeStyle = `rgba(${ACCENT},${(0.28 * P.a).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(P.x, P.y, n.r * 3 * P.a, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `rgba(${ACCENT},${P.a.toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(${INK},${(0.55 * P.a).toFixed(3)})`;
        }
        ctx.beginPath();
        ctx.arc(P.x, P.y, n.r * (0.4 + 0.6 * P.a), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(cur, performance.now());
    };

    const loop = (t: number) => {
      cur += (target - cur) * 0.08;
      draw(cur, t);
      raf = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);

    let st: ScrollTrigger | undefined;
    let io: IntersectionObserver | undefined;
    if (!reduce) {
      st = ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 75%",
        onUpdate: (s) => {
          target = s.progress;
        },
      });
      io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !raf) raf = requestAnimationFrame(loop);
        else if (!e.isIntersecting && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      });
      io.observe(section);
    }

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
      st?.kill();
      io?.disconnect();
    };
  }, []);

  // Phrase d'ambition : les mots glissent, texte toujours en couleur pleine
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".ao-word", {
          yPercent: 110,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.07,
          scrollTrigger: { trigger: ".ao-end", start: "top 90%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  const mask = "linear-gradient(to right, transparent 0%, #000 28%)";

  return (
    <section ref={root} data-theme="light" className="relative isolate overflow-hidden bg-paper px-6 pt-24 pb-56 text-ink md:px-12 md:pt-36 md:pb-80">
      <canvas
        ref={cv}
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full opacity-60 md:w-[68%] md:opacity-100"
        style={{ maskImage: mask, WebkitMaskImage: mask }}
      />

      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-14 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="font-mono text-xs tracking-[0.25em] text-ink/60 uppercase">{"Origine et histoire"}</p>
            <h2 className="font-display mt-8 text-[clamp(2rem,4.2vw,3.75rem)] leading-[1.05] font-semibold tracking-tight text-balance">
              {"Rendre le num\u00e9rique utile \u00e0 tous."}
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ink/70 md:text-lg">
              {"Au Gabon, la culture num\u00e9rique reste l\u2019affaire de quelques professionnels et \u00e9tudiants. Beaucoup d\u2019entrepreneurs et de commer\u00e7ants passent \u00e0 c\u00f4t\u00e9 de ce qu\u2019un site internet, ou un simple outil de budget ou de facturation, pourrait leur apporter."}
            </p>
          </Reveal>

          <div className="space-y-6 md:col-span-6 md:col-start-7">
            <Reveal>
              <article className="rounded-xl border border-ink bg-ink p-7 text-paper md:p-9">
                <p className="font-mono text-xs tracking-[0.25em] text-accent-soft">01</p>
                <p className="font-display mt-6 text-2xl font-semibold tracking-tight md:text-3xl">{"Des outils simples et utiles."}</p>
                <p className="mt-4 text-sm leading-relaxed text-paper/75 md:text-base">
                  {"Novus est n\u00e9e pour concevoir des outils qui assistent les utilisateurs, am\u00e9liorent leur performance et all\u00e8gent leur charge mentale."}
                </p>
              </article>
            </Reveal>
            <Reveal delay={0.12}>
              <article className="rounded-xl border border-ink/15 bg-paper/80 p-7 backdrop-blur-sm md:p-9">
                <p className="font-mono text-xs tracking-[0.25em] text-ink/50">02</p>
                <p className="font-display mt-6 text-2xl font-semibold tracking-tight md:text-3xl">{"Du sur mesure, de qualit\u00e9 internationale."}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink/70 md:text-base">
                  {"Sur demande, nous concevons des outils sur mesure pour les entreprises, petites ou grandes, avec une exigence de qualit\u00e9 internationale."}
                </p>
              </article>
            </Reveal>
          </div>
        </div>

        <div className="ao-end mt-20 border-t border-ink/15 pt-10 md:mt-28">
          <p className="font-display max-w-4xl text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-tight text-ink">
            {ambition.split(" ").map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
                  <span className="ao-word inline-block">{w}</span>
                </span>{" "}
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}