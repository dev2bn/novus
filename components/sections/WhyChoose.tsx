"use client";

import { useRef, type ComponentType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HoverText } from "@/components/ui/HoverText";
import { Reveal } from "@/components/animations/Reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Hauteur des cartes sur desktop (doit rester égale à h-[440px] du rail)
const H = 440;
const mono = "var(--font-geist-mono)";

type VisualProps = { accent: string };

/* 01 : un processus à l'ancienne barré, remplacé par un flux simple */
function VisualUnderstand({ accent }: VisualProps) {
  const old = ["Papier", "Tableur", "Appels"];
  return (
    <svg viewBox="0 0 360 190" fill="none" aria-hidden="true" className="h-full w-full">
      {[16, 136, 256].map((x, i) => (
        <g key={x} className="vz-fade">
          <rect x={x} y={20} width={88} height={40} rx={6} className="stroke-current" strokeOpacity={0.35} strokeDasharray="4 4" />
          <text x={x + 44} y={44} textAnchor="middle" fontSize={11} fontFamily={mono} className="fill-current" fillOpacity={0.5}>{old[i]}</text>
        </g>
      ))}
      <path d="M10 70 L350 12" pathLength={1} strokeDasharray={1} strokeWidth={1.5} className={`vz-draw stroke-current ${accent}`} />
      <line x1={16} y1={96} x2={344} y2={96} className="stroke-current" strokeOpacity={0.12} />
      <g className={`vz-fade ${accent}`}>
        <rect x={16} y={124} width={140} height={52} rx={8} className="stroke-current" strokeWidth={1.4} />
        <text x={86} y={155} textAnchor="middle" fontSize={12} fontFamily={mono} className="fill-current">Besoin</text>
      </g>
      <g className={`vz-fade ${accent}`}>
        <rect x={204} y={124} width={140} height={52} rx={8} className="stroke-current" strokeWidth={1.4} />
        <text x={274} y={155} textAnchor="middle" fontSize={12} fontFamily={mono} className="fill-current">Outil</text>
      </g>
      <path d="M160 150 H200 M194 144 L200 150 L194 156" pathLength={1} strokeDasharray={1} strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" className={`vz-draw stroke-current ${accent}`} />
      <g className={`vz-pop ${accent}`}>
        <circle cx={344} cy={124} r={11} className="stroke-current" strokeWidth={1.4} />
        <path d="M339 124 L343 128 L349 120" className="stroke-current" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/* 02 : trois paliers, chacun validé avec le client */
function VisualBuild({ accent }: VisualProps) {
  const labels = ["Maquette", "Test", "Validation"];
  return (
    <svg viewBox="0 40 360 140" fill="none" aria-hidden="true" className="h-full w-full">
      <line x1={48} y1={100} x2={312} y2={100} className="stroke-current" strokeOpacity={0.2} />
      <path d="M48 100 H312" pathLength={1} strokeDasharray={1} strokeWidth={2} className={`vz-draw stroke-current ${accent}`} />
      {[48, 180, 312].map((x, i) => (
        <g key={x}>
          <text x={x} y={64} textAnchor="middle" fontSize={11} fontFamily={mono} className="vz-fade fill-current" fillOpacity={0.6}>{labels[i]}</text>
          <g className={`vz-pop ${accent}`}>
            <circle cx={x} cy={100} r={9} className="stroke-current" strokeWidth={1.6} />
            <circle cx={x} cy={100} r={3.5} className="fill-current stroke-none" />
          </g>
          <g className={`vz-pop ${accent}`}>
            <rect x={x - 40} y={130} width={80} height={24} rx={12} className="stroke-current" strokeOpacity={0.7} />
            <text x={x} y={146} textAnchor="middle" fontSize={10} fontFamily={mono} className="fill-current">{"Valid\u00e9"}</text>
          </g>
        </g>
      ))}
    </svg>
  );
}

/* 03 : une date entourée et cochée */
function VisualDeliver({ accent }: VisualProps) {
  const days = ["L", "M", "M", "J", "V", "S", "D"];
  return (
    <svg viewBox="0 0 360 180" fill="none" aria-hidden="true" className="h-full w-full">
      {days.map((d, i) => (
        <text key={i} x={30 + i * 50} y={36} textAnchor="middle" fontSize={10} fontFamily={mono} className="fill-current" fillOpacity={0.5}>{d}</text>
      ))}
      {[12, 13, 14, 15, 16, 17, 18].map((n, i) => (
        <g key={n} className="vz-fade">
          <rect x={10 + i * 50} y={50} width={40} height={64} rx={8} className="stroke-current" strokeOpacity={0.2} />
          <text x={30 + i * 50} y={88} textAnchor="middle" fontSize={14} fontFamily={mono} className="fill-current" fillOpacity={0.8}>{n}</text>
        </g>
      ))}
      <rect x={210} y={50} width={40} height={64} rx={8} pathLength={1} strokeDasharray={1} strokeWidth={1.6} className={`vz-draw stroke-current ${accent}`} />
      <g className={`vz-pop ${accent}`}>
        <rect x={188} y={134} width={84} height={26} rx={13} className="stroke-current" strokeWidth={1.4} />
        <path d="M203 147 L207 151 L213 143" className="stroke-current" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
        <text x={242} y={151} textAnchor="middle" fontSize={11} fontFamily={mono} className="fill-current">{"Livr\u00e9"}</text>
      </g>
    </svg>
  );
}

const steps: {
  n: string;
  name: string;
  text: string;
  points: string[];
  card: string;
  sub: string;
  accent: string;
  line: string;
  rule: string;
  frame: string;
  Visual: ComponentType<VisualProps>;
}[] = [
  {
    n: "01",
    name: "Comprendre",
    text: "Nous prenons le temps de comprendre votre besoin r\u00e9el avant d\u2019\u00e9crire la moindre ligne. Chaque entreprise a ses habitudes et ses contraintes : la solution doit s\u2019y adapter, pas l\u2019inverse.",
    points: ["\u00c9coute attentive", "Analyse de vos processus", "P\u00e9rim\u00e8tre valid\u00e9"],
    card: "bg-black text-paper border-paper/20",
    sub: "text-steel",
    accent: "text-accent-soft",
    line: "#8ea3cc",
    rule: "border-paper/10",
    frame: "border-paper/10 bg-paper/[0.03]",
    Visual: VisualUnderstand,
  },
  {
    n: "02",
    name: "Construire ensemble",
    text: "Nous mettons en place la solution \u00e9tape par \u00e9tape, avec vous. Vous voyez le projet avancer, vous donnez votre avis, et nous ajustons au fil de l\u2019eau pour qu\u2019il r\u00e9ponde vraiment \u00e0 votre quotidien.",
    points: ["Livraisons par \u00e9tapes", "Vos retours pris en compte", "Points d\u2019avancement r\u00e9guliers"],
    card: "bg-paper text-ink border-ink/10",
    sub: "text-ink/70",
    accent: "text-[#4264a0]",
    line: "#4264a0",
    rule: "border-ink/10",
    frame: "border-ink/10 bg-ink/[0.03]",
    Visual: VisualBuild,
  },
  {
    n: "03",
    name: "Livrer dans les d\u00e9lais",
    text: "Ce qui est annonc\u00e9 est livr\u00e9 \u00e0 la date convenue. Un calendrier clair d\u00e8s le d\u00e9part, puis respect\u00e9, pour que vous puissiez organiser votre activit\u00e9 sereinement.",
    points: ["Calendrier annonc\u00e9", "Mise en service encadr\u00e9e", "Aide \u00e0 la prise en main"],
    card: "bg-graphite text-paper border-paper/10",
    sub: "text-steel",
    accent: "text-accent-soft",
    line: "#8ea3cc",
    rule: "border-paper/10",
    frame: "border-paper/10 bg-paper/[0.04]",
    Visual: VisualDeliver,
  },
];

const conclusion =
  "Pour nous, le d\u00e9veloppement n\u2019est qu\u2019un outil\u00a0: son but est d\u2019am\u00e9liorer vos performances et d\u2019all\u00e9ger votre charge mentale.";

/* Anime l'illustration d'une carte : apparition, tracés, puis pastilles */
function addVisual(tl: gsap.core.Timeline, card: HTMLElement, at: string) {
  tl.to(card.querySelectorAll(".vz-fade"), { opacity: 1, stagger: 0.12, duration: 0.4 }, at)
    .to(card.querySelectorAll(".vz-draw"), { strokeDashoffset: 0, stagger: 0.2, duration: 0.7, ease: "power1.inOut" }, ">-0.2")
    .to(card.querySelectorAll(".vz-pop"), { scale: 1, stagger: 0.15, duration: 0.5, ease: "back.out(2)" }, ">-0.2");
}

export function WhyChoose() {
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
          const { desktop, mobile } = ctx.conditions as { desktop: boolean; mobile: boolean };
          const box = el.querySelector<HTMLElement>(".why-box")!;
          const cards = q(".why-card");

          gsap.set(q(".vz-fade"), { opacity: 0 });
          gsap.set(q(".vz-draw"), { strokeDashoffset: 1 });
          gsap.set(q(".vz-pop"), { scale: 0, transformOrigin: "50% 50%" });

          if (desktop) {
            const items = q(".why-rail-item");
            const fill = el.querySelector<HTMLElement>(".why-rail-fill")!;

            gsap.set(box, { display: "block", position: "relative", height: H });
            gsap.set(cards, { position: "absolute", top: 0, left: 0, right: 0, height: H, yPercent: 120 });
            gsap.set(fill, { scaleY: 0 });
            gsap.set(items, { opacity: 0.35 });

            const tl = gsap.timeline({
              defaults: { ease: "power2.out" },
              scrollTrigger: {
                trigger: ".why-stage",
                start: "top top",
                end: "+=320%",
                scrub: 0.6,
                pin: true,
                anticipatePin: 1,
              },
            });

            cards.forEach((card, i) => {
              const c = `c${i}`;
              tl.addLabel(c, i === 0 ? 0 : ">+0.2");
              tl.to(card, { yPercent: 0, duration: 1 }, c);
              tl.fromTo(card.querySelector(".why-line"), { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 0.8 }, `${c}+=0.3`);
              tl.to(items[i], { opacity: 1, duration: 0.4 }, c);
              if (i > 0) tl.to(fill, { scaleY: i / (cards.length - 1), ease: "none", duration: 1 }, c);
              cards.slice(0, i).forEach((prev, k) => {
                const depth = i - k;
                tl.to(prev, { scale: 1 - depth * 0.05, y: -depth * 26, opacity: 1 - depth * 0.35, duration: 1 }, c);
              });
              addVisual(tl, card, `${c}+=0.6`);
            });
          }

          if (mobile) {
            cards.forEach((card) => {
              gsap.set(card, { opacity: 0, y: 40 });
              const tl = gsap.timeline({
                defaults: { ease: "power3.out" },
                scrollTrigger: { trigger: card, start: "top 85%", once: true },
              });
              tl.to(card, { opacity: 1, y: 0, duration: 0.8 });
              tl.fromTo(card.querySelector(".why-line"), { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 0.8 }, "<0.2");
              addVisual(tl, card, "<0.4");
            });
          }

          gsap.fromTo(
            ".why-word",
            { opacity: 0.12, y: 14 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.12,
              ease: "none",
              scrollTrigger: { trigger: ".why-conclusion", start: "top 80%", end: "bottom 55%", scrub: true },
            }
          );
        }
      );
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-theme="dark" className="relative isolate bg-ink px-6 text-paper md:px-12">
      <div className="why-stage mx-auto flex max-w-[1400px] flex-col justify-center py-16 md:min-h-screen">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-steel uppercase">Pourquoi nous choisir</p>
          <HoverText as="h2" className="font-display mt-8 max-w-3xl text-[clamp(2rem,4.6vw,4rem)] leading-[1.06] font-semibold tracking-tight">Votre besoin d&rsquo;abord.</HoverText>
        </Reveal>

        <div className="relative mt-12 md:mt-16 md:pl-16">
          <div aria-hidden="true" className="absolute top-0 left-0 hidden h-[440px] w-10 md:block">
            <div className="absolute top-[3px] bottom-[3px] left-[3px] w-px bg-paper/15" />
            <div className="why-rail-fill absolute top-[3px] bottom-[3px] left-[3px] w-px origin-top bg-accent-soft" />
            {["top-0", "top-1/2 -translate-y-1/2", "bottom-0"].map((pos, i) => (
              <div key={i} className={`why-rail-item absolute left-0 flex items-center gap-3 ${pos}`}>
                <span className="h-[7px] w-[7px] rounded-full bg-accent-soft" />
                <span className="font-mono text-[10px] tracking-[0.2em] text-steel">{`0${i + 1}`}</span>
              </div>
            ))}
          </div>

          <ol className="why-box grid gap-6">
            {steps.map((s) => (
              <li key={s.n} className={`why-card relative grid gap-6 overflow-hidden rounded-xl border p-6 shadow-[0_-20px_50px_-20px_rgba(0,0,0,0.6)] md:grid-cols-2 md:grid-rows-[1fr] md:gap-12 md:p-10 ${s.card}`}>
                <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-px border-t ${s.rule}`}>
                  <div className="why-line absolute inset-0 origin-left" style={{ background: s.line }} />
                </div>

                <div className="flex flex-col justify-between gap-6">
                  <p className={`font-mono text-xs tracking-[0.25em] ${s.accent}`}>{s.n}</p>
                  <div>
                    <p className="font-display text-3xl font-semibold tracking-tight md:text-5xl">{s.name}</p>
                    <p className={`mt-5 max-w-md text-sm leading-relaxed md:text-base ${s.sub}`}>{s.text}</p>
                  </div>
                </div>

                <div className="flex min-h-0 flex-col gap-5">
                  <div className={`relative min-h-36 flex-1 rounded-lg border md:min-h-0 ${s.frame}`}>
                    <div className="absolute inset-0 p-4">
                      <s.Visual accent={s.accent} />
                    </div>
                  </div>
                  <ul className={`flex flex-wrap gap-x-6 gap-y-2 border-t pt-4 text-xs ${s.rule} ${s.sub}`}>
                    {s.points.map((p) => (
                      <li key={p} className="flex items-center gap-2">
                        <span aria-hidden="true" className={`h-1 w-1 shrink-0 rounded-full bg-current ${s.accent}`} />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="why-conclusion font-display mx-auto max-w-[1400px] pt-24 pb-24 text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.15] font-semibold tracking-tight md:pt-40 md:pb-36">
        <span className="block max-w-4xl">
          {conclusion.split(" ").map((w, i) => (
            <span key={i} className="why-word mr-[0.25em] inline-block">{w}</span>
          ))}
        </span>
      </p>
    </section>
  );
}