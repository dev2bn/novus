"use client";

import { Fragment, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { HoverText } from "@/components/ui/HoverText";
import { Reveal } from "@/components/animations/Reveal";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const MINT = "#c5dfc5";

const intro =
  "Chez Novus, nous d\u00e9veloppons des outils pour nos clients, mais nous en proposons aussi sur abonnement. Ce sont des outils de gain de temps et de performance, des SaaS, pour celles et ceux qui ne veulent pas faire d\u00e9velopper une solution compl\u00e8te, mais simplement r\u00e9pondre \u00e0 un besoin avec une technologie d\u00e9j\u00e0 \u00e9prouv\u00e9e.";

const transition = "Voici les produits disponibles aujourd\u2019hui.";

export function SaasIntro() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".sx-card", {
          y: 48,
          autoAlpha: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.25,
          scrollTrigger: { trigger: ".sx-cards", start: "top 82%", once: true },
        });
        gsap.fromTo(
          ".sx-line",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".sx-end", start: "top 92%", end: "top 62%", scrub: true } }
        );
        gsap.from(".sx-word", {
          yPercent: 110,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".sx-end", start: "top 92%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-theme="dark" className="relative isolate bg-[#0e1411] px-6 pt-16 text-paper md:px-12 md:pt-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-16">
          <Reveal className="md:col-span-7">
            <p className="flex items-center gap-4 font-mono text-xs tracking-[0.25em] text-paper/60 uppercase">
              <span aria-hidden="true" className="h-px w-10" style={{ background: MINT }} />
              SaaS sur abonnement
            </p>
            <HoverText as="h2" className="font-display mt-8 max-w-3xl text-[clamp(2rem,4.6vw,4rem)] leading-[1.06] font-semibold tracking-tight text-balance">
              Pas besoin de tout faire d&eacute;velopper.
            </HoverText>
          </Reveal>
          <Reveal className="md:col-span-5" delay={0.15}>
            <p className="text-sm leading-relaxed text-paper/70 md:text-base">{intro}</p>
          </Reveal>
        </div>

        <div className="sx-cards mt-16 grid gap-6 md:mt-24 md:grid-cols-2 md:gap-8">
          <article className="sx-card flex min-h-[18rem] flex-col justify-between rounded-2xl border border-dashed border-white/15 p-8 md:p-10">
            <p className="font-mono text-xs tracking-[0.25em] text-paper/50 uppercase">Sur mesure</p>
            <div className="mt-12">
              <p className="font-display text-2xl font-semibold tracking-tight md:text-4xl">Votre solution, de bout en bout.</p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/60 md:text-base">
                {"Vous avez un besoin sp\u00e9cifique : nous le construisons avec vous, du cadrage \u00e0 la mise en service."}
              </p>
            </div>
          </article>

          <article className="sx-card flex min-h-[18rem] flex-col justify-between rounded-2xl border bg-paper p-8 text-ink md:p-10" style={{ borderColor: MINT }}>
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-xs tracking-[0.25em] text-ink/60 uppercase">{"Pr\u00eat \u00e0 l\u2019emploi"}</p>
              <span className="rounded-full px-3 py-1 text-[0.65rem] tracking-[0.2em] text-[#0e1411] uppercase" style={{ background: MINT }}>
                SaaS sur abonnement
              </span>
            </div>
            <div className="mt-12">
              <p className="font-display text-2xl font-semibold tracking-tight md:text-4xl">{"Un outil d\u00e9j\u00e0 con\u00e7u, utilisable d\u00e8s maintenant."}</p>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70 md:text-base">
                {"Vous avez un besoin courant : vous vous abonnez et vous l\u2019utilisez, sans attendre un d\u00e9veloppement."}
              </p>
            </div>
          </article>
        </div>

        <div data-keep className="sx-end relative mt-20 flex flex-col gap-8 pt-10 md:mt-28 md:flex-row md:items-center md:justify-between">
          <span aria-hidden="true" className="sx-line absolute inset-x-0 top-0 h-px origin-left bg-white/20" />
          <p className="font-display max-w-2xl text-[clamp(1.375rem,2.6vw,2.125rem)] leading-[1.15] font-semibold tracking-tight text-white">
            {transition.split(" ").map((w, i) => (
              <Fragment key={i}>
                <span className="inline-block overflow-hidden pb-[0.15em] align-bottom">
                  <span className="sx-word inline-block">{w}</span>
                </span>{" "}
              </Fragment>
            ))}
          </p>
          <a
            href="#produit"
            aria-label={"Aller \u00e0 la section Nos produits"}
            className="group inline-flex size-14 shrink-0 items-center justify-center self-start rounded-full border border-white/40 text-white transition-colors duration-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:self-auto"
          >
            <span aria-hidden="true" className="text-xl transition-transform duration-300 group-hover:translate-y-0.5">&darr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}