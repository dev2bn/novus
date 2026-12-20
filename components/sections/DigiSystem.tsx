"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const ACCENT = "#8ea3cc";

const steps = [
  {
    tag: "Classique",
    title: "Le syst\u00e8me classique",
    text: "Papier, appels, classeurs et fichiers dispers\u00e9s. Chaque \u00e9tape d\u00e9pend d\u2019une personne et d\u2019un document.",
  },
  {
    tag: "Num\u00e9ris\u00e9",
    title: "On num\u00e9rise",
    text: "Les documents deviennent des fichiers, class\u00e9s et retrouvables en quelques secondes.",
  },
  {
    tag: "Connect\u00e9",
    title: "On connecte",
    text: "Les outils \u00e9changent entre eux : les informations ne sont plus ressaisies \u00e0 la main.",
  },
  {
    tag: "Digital",
    title: "Le service digital",
    text: "Un parcours unique, accessible en ligne et suivi de bout en bout.",
  },
];

const layers = [0, 1, 2];

export function DigiSystem() {
  const root = useRef<HTMLElement>(null);
  const [scene, setScene] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    const on = () => setScene(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useGSAP(
    () => {
      if (!scene) return;
      const el = root.current!;
      const q = gsap.utils.selector(el);

      gsap.set(q(".dg-layer"), {
        z: (i: number) => [0, 14, 28][i],
        x: (i: number) => [-24, 18, -6][i],
        y: (i: number) => [10, -14, 6][i],
        rotation: (i: number) => [-7, 5, -2][i],
      });
      gsap.set(q(".dg-screen"), { autoAlpha: 0 });
      gsap.set(q(".dg-paper"), { autoAlpha: 1 });
      gsap.set(q(".dg-pillar"), { rotationX: 90, transformOrigin: "50% 0%", scaleY: 0 });
      gsap.set(q(".dg-cap"), { autoAlpha: 0 });
      gsap.set(q(".dg-cap-0"), { autoAlpha: 1 });
      gsap.set(q(".dg-tag"), { autoAlpha: 0 });
      gsap.set(q(".dg-tag-0"), { autoAlpha: 1 });
      gsap.set(q(".dg-ok"), { autoAlpha: 0, y: 16 });
      gsap.set(q(".dg-bar"), { scaleX: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: q(".dg-stage")[0], start: "top top", end: "+=420%", scrub: 1, pin: true, anticipatePin: 1 },
      });

      tl.to(q(".dg-bar"), { scaleX: 1, duration: 11.5, ease: "none" }, 0);
      tl.to({}, { duration: 1 }, 0);

      // 1 -> 2 : on numerise
      tl.to(q(".dg-cap-0"), { autoAlpha: 0, duration: 0.4 }, 1.5);
      tl.to(q(".dg-cap-1"), { autoAlpha: 1, duration: 0.4 }, 1.8);
      tl.to(q(".dg-tag-0"), { autoAlpha: 0, duration: 0.4 }, 1.5);
      tl.to(q(".dg-tag-1"), { autoAlpha: 1, duration: 0.4 }, 1.8);
      tl.to(q(".dg-layer"), { z: (i: number) => [0, 16, 32][i], x: 0, y: 0, rotation: 0, duration: 2 }, 1.5);
      tl.to(q(".dg-paper"), { autoAlpha: 0, duration: 1 }, 2);
      tl.to(q(".dg-screen"), { autoAlpha: 1, duration: 1 }, 2.3);

      // 2 -> 3 : on connecte
      tl.to(q(".dg-cap-1"), { autoAlpha: 0, duration: 0.4 }, 4.6);
      tl.to(q(".dg-cap-2"), { autoAlpha: 1, duration: 0.4 }, 4.9);
      tl.to(q(".dg-tag-1"), { autoAlpha: 0, duration: 0.4 }, 4.6);
      tl.to(q(".dg-tag-2"), { autoAlpha: 1, duration: 0.4 }, 4.9);
      tl.to(q(".dg-layer"), { z: (i: number) => [0, 110, 220][i], duration: 2.4 }, 4.6);
      tl.to(q(".dg-pillar"), { scaleY: 1, duration: 1.6 }, 5.6);

      // 3 -> 4 : le service digital
      tl.to(q(".dg-cap-2"), { autoAlpha: 0, duration: 0.4 }, 8);
      tl.to(q(".dg-cap-3"), { autoAlpha: 1, duration: 0.4 }, 8.3);
      tl.to(q(".dg-tag-2"), { autoAlpha: 0, duration: 0.4 }, 8);
      tl.to(q(".dg-tag-3"), { autoAlpha: 1, duration: 0.4 }, 8.3);
      tl.to(q(".dg-pillar"), { scaleY: 0, duration: 1 }, 8);
      tl.to(q(".dg-layer"), { z: (i: number) => [0, 6, 12][i], duration: 2.2 }, 8);
      tl.to(q(".dg-layer-0, .dg-layer-1"), { autoAlpha: 0, duration: 1 }, 9.2);
      tl.to(q(".dg-layer-2"), { scale: 1.2, duration: 1.6 }, 9.2);
      tl.to(q(".dg-ok"), { autoAlpha: 1, y: 0, duration: 0.8 }, 10);
      tl.to({}, { duration: 1.2 });
    },
    { scope: root, dependencies: [scene] }
  );

  return (
    <section ref={root} data-theme="dark" className="relative bg-ink px-6 pb-48 text-paper md:px-12 md:pb-72">
      <div className="dg-stage mx-auto grid max-w-[1400px] items-center gap-12 py-20 md:min-h-screen md:grid-cols-12 md:gap-16 md:py-16">
        <div className="md:col-span-5">
          <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft uppercase">{"Comprendre la digitalisation"}</p>
          <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
            {"Digitaliser un service, c\u2019est quoi ?"}
          </h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/65 md:text-base">
            {"C\u2019est faire passer un service du papier et des t\u00e2ches dispers\u00e9es \u00e0 un parcours num\u00e9rique unique, plus rapide et plus fiable."}
          </p>

          {scene ? (
            <>
              <div className="mt-10 grid">
                {steps.map((s, i) => (
                  <div key={s.title} className={`dg-cap dg-cap-${i} col-start-1 row-start-1 max-w-md`}>
                    <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft">{"0" + (i + 1) + " / 04"}</p>
                    <p className="font-display mt-3 text-xl font-semibold tracking-tight md:text-2xl">{s.title}</p>
                    <p className="mt-3 text-sm leading-relaxed text-paper/70 md:text-base">{s.text}</p>
                  </div>
                ))}
              </div>
              <div aria-hidden="true" className="mt-10 h-px max-w-md bg-paper/15">
                <div className="dg-bar h-px origin-left bg-accent-soft" />
              </div>
            </>
          ) : (
            <ol className="mt-10 space-y-6">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-paper/15 pt-5">
                  <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft">{"0" + (i + 1) + " / 04"}</p>
                  <p className="font-display mt-3 text-xl font-semibold tracking-tight">{s.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-paper/70">{s.text}</p>
                </li>
              ))}
            </ol>
          )}
        </div>

        {scene && (
          <div aria-hidden="true" className="relative md:col-span-7">
            <div className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[120px]" style={{ background: "radial-gradient(circle, #4264a0, transparent 70%)" }} />

            <div className="relative h-[520px]" style={{ perspective: "1500px" }}>
              <div
                className="absolute top-1/2 left-1/2 h-[420px] w-[460px] -translate-x-1/2 -translate-y-1/2"
                style={{ transformStyle: "preserve-3d", transform: "rotateX(58deg) rotateZ(-40deg)" }}
              >
                <div className="dg-pillar absolute w-[2px] bg-accent-soft" style={{ left: "calc(50% - 70px)", top: "50%", height: 220 }} />
                <div className="dg-pillar absolute w-[2px] bg-accent-soft" style={{ left: "calc(50% + 70px)", top: "50%", height: 220 }} />

                {layers.map((i) => (
                  <div
                    key={i}
                    className={`dg-layer dg-layer-${i} absolute top-1/2 left-1/2 -mt-[95px] -ml-[150px] h-[190px] w-[300px] rounded-xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]`}
                  >
                    <div
                      className="dg-paper absolute inset-0 rounded-xl border border-black/10"
                      style={{
                        background: "repeating-linear-gradient(to bottom, #efeadf 0px, #efeadf 21px, rgba(10,10,10,0.12) 22px)",
                      }}
                    >
                      <div className="absolute top-4 left-4 h-3 w-24 rounded-sm bg-black/25" />
                      <div className="absolute top-4 right-4 size-6 rounded-full border border-black/25" />
                    </div>
                    <div className="dg-screen absolute inset-0 overflow-hidden rounded-xl border border-white/20 bg-[#14181f]">
                      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                        <span className="size-2 rounded-full bg-white/25" />
                        <span className="size-2 rounded-full bg-white/25" />
                        <span className="size-2 rounded-full bg-white/25" />
                      </div>
                      <div className="space-y-3 p-4">
                        <div className="h-3 w-3/5 rounded-sm" style={{ background: ACCENT }} />
                        <div className="h-2 w-full rounded-sm bg-white/15" />
                        <div className="h-2 w-4/5 rounded-sm bg-white/15" />
                        <div className="flex gap-3 pt-2">
                          <div className="h-9 w-1/3 rounded-md bg-white/10" />
                          <div className="h-9 w-1/3 rounded-md bg-white/10" />
                          <div className="h-9 w-1/3 rounded-md" style={{ background: "rgba(142,163,204,0.35)" }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="absolute top-2 right-2 font-mono text-[0.65rem] tracking-[0.25em] text-paper/60 uppercase">
                <div className="relative grid justify-items-end">
                  {steps.map((s, i) => (
                    <span key={s.tag} className={`dg-tag dg-tag-${i} col-start-1 row-start-1`}>{s.tag}</span>
                  ))}
                </div>
              </div>

              <div className="dg-ok absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-accent-soft/60 bg-ink/80 px-5 py-2.5 text-sm font-semibold backdrop-blur-sm">
                {"\u2713 Service en ligne"}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}