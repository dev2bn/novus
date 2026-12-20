"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function Words({ text, accent }: { text: string; accent?: RegExp }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
            <span className={`apx-w inline-block${accent && accent.test(w) ? " text-accent-soft" : ""}`}>{w}</span>
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

const mission = "Concevoir des outils simples et fiables, et des solutions sur mesure aux standards internationaux.";
const vision = "Un Gabon o\u00f9 chaque entrepreneur, du petit commerce \u00e0 la grande entreprise, s\u2019appuie sur le num\u00e9rique au quotidien.";

export function AboutPillars() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const q = (s: string) => Array.from(el.querySelectorAll<HTMLElement>(s));
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean };

          if (desktop) {
            const mWords = q(".apx-m .apx-w");
            const vWords = q(".apx-v .apx-w");
            const stage = el.querySelector<HTMLElement>(".apx-stage")!;

            gsap.set(mWords, { opacity: 0.35 });
            gsap.set(vWords, { yPercent: 110, opacity: 0.35 });
            gsap.set(".apx-vl", { autoAlpha: 0 });
            gsap.set(".apx-fill", { scaleX: 0 });
            gsap.set(".apx-dot", { left: "0%" });
            gsap.set(".apx-halo", { scale: 0.7, opacity: 0.2 });

            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: { trigger: stage, start: "top top", end: "+=260%", scrub: 0.6, pin: true, anticipatePin: 1 },
            });

            tl.to(mWords, { opacity: 1, stagger: 0.08, duration: 0.5 }, 0);
            tl.addLabel("exit", "+=0.8");
            tl.to(mWords, { yPercent: -110, stagger: 0.03, duration: 0.4, ease: "power2.in" }, "exit");
            tl.to(".apx-ml", { autoAlpha: 0, duration: 0.3 }, "exit");
            tl.to(".apx-dot", { left: "100%", duration: 1.4, ease: "power1.inOut" }, "exit");
            tl.to(".apx-fill", { scaleX: 1, duration: 1.4, ease: "power1.inOut" }, "exit");
            tl.to(".apx-halo", { scale: 1.5, opacity: 0.55, duration: 1.8 }, "exit");
            tl.to(".apx-vl", { autoAlpha: 1, duration: 0.4 }, "exit+=0.8");
            tl.to(vWords, { yPercent: 0, stagger: 0.04, duration: 0.5, ease: "power3.out" }, "exit+=0.8");
            tl.to(vWords, { opacity: 1, stagger: 0.06, duration: 0.5 }, "exit+=1.3");
            tl.to({}, { duration: 0.9 });
          } else {
            q(".apx-stmt").forEach((s) => {
              gsap.from(s.querySelectorAll(".apx-w"), {
                yPercent: 110,
                duration: 0.9,
                ease: "power3.out",
                stagger: 0.05,
                scrollTrigger: { trigger: s, start: "top 85%", once: true },
              });
            });
          }
        }
      );
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-theme="dark" className="relative isolate overflow-hidden bg-graphite px-6 pb-56 text-paper md:px-12 md:pb-80">
      <div
        aria-hidden="true"
        className="apx-halo pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[520px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(circle, #4264a0, transparent 70%)" }}
      />

      <div className="apx-stage mx-auto flex max-w-[1400px] flex-col py-24 md:min-h-screen md:justify-center md:pt-36 md:pb-16">
        <div aria-hidden="true" className="hidden items-center gap-6 md:flex">
          <span className="font-mono text-xs tracking-[0.25em] text-steel">2025</span>
          <div className="relative h-px flex-1 bg-paper/15">
            <div className="apx-fill absolute inset-0 origin-left bg-accent-soft" />
            <span className="apx-dot absolute top-1/2 left-0 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-soft shadow-[0_0_14px_3px_rgba(142,163,204,0.55)]" />
          </div>
          <span className="font-mono text-xs tracking-[0.25em] text-steel uppercase">Demain</span>
        </div>

        <div className="mt-0 grid gap-24 md:mt-24 md:gap-0">
          <div className="apx-stmt apx-m md:col-start-1 md:row-start-1">
            <p className="apx-ml font-mono text-xs tracking-[0.25em] text-accent-soft uppercase">{"01 \u00b7 Notre mission \u00b7 Aujourd\u2019hui"}</p>
            <p className="font-display mt-8 max-w-5xl text-[clamp(2rem,5.2vw,5rem)] leading-[1.05] font-semibold tracking-tight text-balance">
              <Words text={mission} accent={/simples|fiables/} />
            </p>
          </div>

          <div className="apx-stmt apx-v md:col-start-1 md:row-start-1">
            <p className="apx-vl font-mono text-xs tracking-[0.25em] text-accent-soft uppercase">{"02 \u00b7 Notre vision \u00b7 Demain"}</p>
            <p className="font-display mt-8 max-w-5xl text-[clamp(2rem,5.2vw,5rem)] leading-[1.05] font-semibold tracking-tight text-balance">
              <Words text={vision} accent={/Gabon|num\u00e9rique/} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}