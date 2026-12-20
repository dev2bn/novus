"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/animations/Reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const tasks = [
  "R\u00e9pondre aux messages",
  "Noter les commandes",
  "Mettre \u00e0 jour le stock",
  "Pr\u00e9parer les factures",
  "Relancer les clients",
];

const steps = [
  {
    n: "01",
    title: "Il apprend",
    text: "Un agent se configure \u00e0 partir de votre fa\u00e7on de travailler.",
    ex: "Vos tarifs, vos horaires, votre ton.",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z" />
        <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v15h5.5a1.5 1.5 0 0 1 1.5 1.5z" />
      </svg>
    ),
  },
  {
    n: "02",
    title: "Il s\u2019occupe",
    text: "Il prend en charge les t\u00e2ches qui reviennent chaque jour.",
    ex: "Messages, commandes, stock, factures.",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 12a8 8 0 0 1-14 5.3M4 12A8 8 0 0 1 18 6.7" />
        <path d="M18 3v4h-4M6 21v-4h4" />
      </svg>
    ),
  },
  {
    n: "03",
    title: "Vous validez",
    text: "Les actions importantes ne partent jamais sans votre accord.",
    ex: "Vous gardez toujours la main.",
    icon: (
      <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="m8 12.5 2.8 2.8L16 9.5" />
      </svg>
    ),
  },
];

const ACCENT = "#8ea3cc";
const CY = [70, 135, 200, 265, 330];

export function AgentDefinition() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = root.current!;
        const q = gsap.utils.selector(el);
        const svg = q(".ex-svg")[0];
        const tweens: gsap.core.Tween[] = [];

        gsap.from(q(".ex-chip"), { autoAlpha: 0, x: -28, duration: 0.8, ease: "power3.out", stagger: 0.09, scrollTrigger: { trigger: svg, start: "top 80%", once: true } });
        gsap.from(q(".ex-line"), { autoAlpha: 0, duration: 1, stagger: 0.09, delay: 0.3, scrollTrigger: { trigger: svg, start: "top 80%", once: true } });
        gsap.from(q(".ex-core"), { autoAlpha: 0, scale: 0.6, svgOrigin: "500 200", duration: 1, ease: "power3.out", delay: 0.4, scrollTrigger: { trigger: svg, start: "top 80%", once: true } });
        gsap.from(q(".ex-card"), { autoAlpha: 0, x: 24, duration: 0.9, ease: "power3.out", delay: 0.9, scrollTrigger: { trigger: svg, start: "top 80%", once: true } });

        tweens.push(gsap.to(q(".ex-spin"), { rotation: 360, svgOrigin: "500 200", duration: 40, repeat: -1, ease: "none", paused: true }));
        tweens.push(gsap.to(q(".ex-breath"), { scale: 1.06, svgOrigin: "500 200", duration: 2.2, repeat: -1, yoyo: true, ease: "sine.inOut", paused: true }));

        const travel = (p: SVGPathElement, dot: SVGCircleElement, delay: number, dur: number) => {
          const len = p.getTotalLength();
          const o = { t: 0 };
          tweens.push(
            gsap.to(o, {
              t: 1,
              duration: dur,
              delay,
              repeat: -1,
              repeatDelay: 0.4,
              ease: "power1.inOut",
              paused: true,
              onUpdate: () => {
                const pt = p.getPointAtLength(o.t * len);
                dot.setAttribute("cx", String(pt.x));
                dot.setAttribute("cy", String(pt.y));
                dot.setAttribute("opacity", String(Math.sin(o.t * Math.PI)));
              },
            })
          );
        };
        const ins = q(".ex-in") as unknown as SVGPathElement[];
        const dots = q(".ex-dot") as unknown as SVGCircleElement[];
        ins.forEach((p, i) => travel(p, dots[i], i * 0.55, 2.4));
        travel(q(".ex-out")[0] as unknown as SVGPathElement, q(".ex-dot-out")[0] as unknown as SVGCircleElement, 1.2, 1.8);

        ScrollTrigger.create({
          trigger: svg,
          start: "top 90%",
          end: "bottom 5%",
          onToggle: (s) => tweens.forEach((t) => (s.isActive ? t.play() : t.pause())),
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-theme="light" className="bg-paper px-6 pt-20 pb-36 text-ink md:px-12 md:pt-28 md:pb-52">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5">
            <p className="font-mono text-[0.7rem] tracking-[0.25em] text-ink/55 uppercase">Comprendre les agents IA</p>
            <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
              Un agent IA, c&rsquo;est quoi ?
            </h2>
          </Reveal>
          <Reveal className="md:col-span-6 md:col-start-7" delay={0.12}>
            <p className="font-display text-xl leading-snug font-semibold tracking-tight md:text-[1.65rem]">
              {"Un agent IA est un assistant num\u00e9rique. Il apprend votre fa\u00e7on de travailler, puis s\u2019occupe \u00e0 votre place des t\u00e2ches qui reviennent chaque jour."}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ink/60 md:text-base">
              {"Imaginez un employ\u00e9 qui ne dort jamais, n\u2019oublie rien, et vous pr\u00e9vient seulement quand une d\u00e9cision vous revient. Voici, en images, comment cela fonctionne."}
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14 md:mt-20">
          <div className="relative overflow-hidden rounded-3xl border border-ink bg-ink p-5 text-paper md:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[120px]" style={{ background: "radial-gradient(circle, #4264a0, transparent 70%)" }} />

            <svg className="ex-svg relative hidden w-full md:block" viewBox="0 0 1000 400" role="img" aria-label={"Cinq t\u00e2ches r\u00e9p\u00e9titives convergent vers un agent, qui ne vous soumet qu\u2019une d\u00e9cision \u00e0 valider."}>
              <defs>
                <radialGradient id="exg" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#6f8fd0" />
                  <stop offset="100%" stopColor="#4264a0" />
                </radialGradient>
              </defs>

              <g fontFamily="ui-monospace, monospace" fontSize="10" letterSpacing="3" fill="rgba(255,255,255,0.5)" textAnchor="middle">
                <text x="155" y="28">{"LES T\u00c2CHES"}</text>
                <text x="500" y="28">{"L\u2019AGENT"}</text>
                <text x="840" y="28">{"LA D\u00c9CISION"}</text>
              </g>

              {CY.map((cy, i) => (
                <path key={i} className="ex-line ex-in" d={`M270 ${cy} C 390 ${cy}, 400 200, 454 200`} fill="none" stroke="rgba(142,163,204,0.35)" strokeWidth="1" />
              ))}
              <path className="ex-line ex-out" d="M546 200 L 720 200" fill="none" stroke="rgba(142,163,204,0.35)" strokeWidth="1" />

              {tasks.map((t, i) => (
                <g key={t} className="ex-chip">
                  <rect x="40" y={CY[i] - 22} width="230" height="44" rx="22" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.18)" />
                  <circle cx="64" cy={CY[i]} r="3" fill="rgba(255,255,255,0.4)" />
                  <text x="80" y={CY[i] + 4.5} fontSize="13" fill="#e8e6e1">{t}</text>
                </g>
              ))}

              <g className="ex-core">
                <circle className="ex-breath" cx="500" cy="200" r="70" fill="none" stroke="rgba(142,163,204,0.35)" />
                <circle className="ex-spin" cx="500" cy="200" r="94" fill="none" stroke="rgba(142,163,204,0.55)" strokeWidth="1.5" strokeDasharray="2 9" strokeLinecap="round" />
                <circle cx="500" cy="200" r="46" fill="url(#exg)" />
                <clipPath id="exface"><circle cx="500" cy="200" r="46" /></clipPath>
                <image href="/images/agent-face.jpg" x="454" y="154" width="92" height="92" preserveAspectRatio="xMidYMid slice" clipPath="url(#exface)" />
                <circle cx="500" cy="200" r="46" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
              </g>

              <g className="ex-card">
                <rect x="720" y="130" width="240" height="140" rx="18" fill="rgba(255,255,255,0.05)" stroke={ACCENT} strokeOpacity="0.5" />
                <text x="744" y="162" fontFamily="ui-monospace, monospace" fontSize="10" letterSpacing="3" fill={ACCENT}>{"\u00c0 VALIDER"}</text>
                <text x="744" y="192" fontSize="13" fontWeight="600" fill="#fff">{"Confirmer la livraison \u00e0 15 h ?"}</text>
                <rect x="744" y="220" width="92" height="30" rx="15" fill={ACCENT} />
                <text x="790" y="239.5" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0a0a0a">{"Valider \u2713"}</text>
                <rect x="846" y="220" width="92" height="30" rx="15" fill="none" stroke="rgba(255,255,255,0.3)" />
                <text x="892" y="239.5" textAnchor="middle" fontSize="12" fill="#e8e6e1">Modifier</text>
              </g>

              {CY.map((_, i) => (
                <circle key={i} className="ex-dot" cx="270" cy={CY[i]} r="3.5" fill={ACCENT} opacity="0" />
              ))}
              <circle className="ex-dot-out" cx="546" cy="200" r="3.5" fill="#fff" opacity="0" />
            </svg>

            <div className="relative md:hidden">
              <p className="font-mono text-[0.65rem] tracking-[0.2em] text-paper/50 uppercase">{"Les t\u00e2ches"}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {tasks.map((t) => (
                  <li key={t} className="rounded-full border border-white/20 px-3 py-1.5 text-xs">{t}</li>
                ))}
              </ul>
              <div className="my-5 flex items-center gap-4">
                <span className="h-px flex-1 bg-accent-soft/40" />
                <span className="rounded-full bg-[#4264a0] px-5 py-2 text-sm font-semibold">Agent</span>
                <span className="h-px flex-1 bg-accent-soft/40" />
              </div>
              <div className="rounded-2xl border border-accent-soft/50 bg-white/5 p-4">
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-accent-soft uppercase">{"\u00c0 valider"}</p>
                <p className="mt-2 text-sm font-semibold">{"Confirmer la livraison \u00e0 15 h ?"}</p>
                <span className="mt-3 inline-block rounded-full bg-accent-soft px-4 py-1.5 text-xs font-semibold text-ink">{"Valider \u2713"}</span>
              </div>
            </div>
          </div>
        </Reveal>

        <p className="mt-5 text-center font-mono text-[0.65rem] tracking-[0.2em] text-ink/45 uppercase">
          {"Illustration p\u00e9dagogique : un agent se con\u00e7oit sur demande, selon votre activit\u00e9."}
        </p>

        <p className="mt-16 font-mono text-[0.7rem] tracking-[0.25em] text-ink/55 uppercase md:mt-24">{"Comment \u00e7a fonctionne"}</p>
        <ul className="mt-6 grid gap-5 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <li className="group relative flex h-full min-h-[19rem] flex-col justify-between overflow-hidden rounded-2xl border border-ink/15 p-7 transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-paper motion-reduce:transition-none md:p-8">
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent-soft transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
                <div className="flex items-start justify-between">
                  <span className="font-display text-6xl leading-none font-semibold text-transparent transition-all duration-500 [-webkit-text-stroke:1px_rgba(10,10,10,0.28)] group-hover:[-webkit-text-stroke-color:rgba(255,255,255,0.4)] md:text-7xl">{s.n}</span>
                  <span className="flex size-11 items-center justify-center rounded-full border border-ink/20 text-[#4264a0] transition-colors duration-500 group-hover:border-paper/30 group-hover:text-accent-soft">{s.icon}</span>
                </div>
                <div className="mt-12">
                  <p className="font-display text-xl font-semibold tracking-tight md:text-2xl">{s.title}</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/65 transition-colors duration-500 group-hover:text-paper/75">{s.text}</p>
                  <p className="mt-5 border-t border-ink/10 pt-4 font-mono text-[0.65rem] tracking-[0.15em] text-ink/50 uppercase transition-colors duration-500 group-hover:border-paper/15 group-hover:text-accent-soft">{s.ex}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
        <div className="ex-auto mt-20 md:mt-28">
          <div className="grid gap-6 md:grid-cols-12 md:gap-16">
            <Reveal className="md:col-span-5">
              <p className="font-mono text-[0.7rem] tracking-[0.25em] text-ink/55 uppercase">{"Et l\u2019automatisation ?"}</p>
              <h3 className="font-display mt-6 text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.15] font-semibold tracking-tight text-balance">
                {"Deux outils, deux r\u00f4les."}
              </h3>
            </Reveal>
            <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
              <p className="text-base leading-relaxed text-ink/70 md:text-lg">
                {"Automatiser, c\u2019est faire faire \u00e0 la machine, sans y penser, une t\u00e2che qui se r\u00e9p\u00e8te toujours de la m\u00eame fa\u00e7on."}
              </p>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6">
            <Reveal>
              <div className="h-full rounded-2xl border border-ink/15 p-7 md:p-9">
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-ink/50 uppercase">Automatisation</p>
                <p className="font-display mt-5 text-xl font-semibold tracking-tight md:text-2xl">{"Une r\u00e8gle simple, toujours la m\u00eame."}</p>
                <p className="mt-5 border-t border-ink/10 pt-4 text-sm leading-relaxed text-ink/65 md:text-base">
                  {"Exemple : d\u00e8s qu\u2019une commande est valid\u00e9e, la facture part."}
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-ink bg-ink p-7 text-paper md:p-9">
                <p className="font-mono text-[0.65rem] tracking-[0.2em] text-accent-soft uppercase">Agent IA</p>
                <p className="font-display mt-5 text-xl font-semibold tracking-tight md:text-2xl">{"Il comprend, s\u2019adapte et pr\u00e9pare une d\u00e9cision."}</p>
                <p className="mt-5 border-t border-paper/15 pt-4 text-sm leading-relaxed text-paper/75 md:text-base">
                  {"Exemple : il lit le message d\u2019un client, comprend sa demande et pr\u00e9pare la r\u00e9ponse."}
                </p>
              </div>
            </Reveal>
          </div>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-ink/60 md:text-base">
            {"Les deux se combinent : l\u2019automatisation fait le travail r\u00e9p\u00e9titif, l\u2019agent g\u00e8re ce qui demande de comprendre."}
          </p>
        </div>
      </div>
    </section>
  );
}