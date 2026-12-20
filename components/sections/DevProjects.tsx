"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/animations/Reveal";
import { ProjectBackdrop } from "@/components/ui/ProjectBackdrop";
import { RevealImage } from "@/components/ui/RevealImage";
import { projects } from "@/lib/content/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const label = "Nos projets";
const title = "Des r\u00e9alisations concr\u00e8tes.";
const intro = "Une s\u00e9lection de projets con\u00e7us et livr\u00e9s par Novus.";
const giant = "Portfolio \u2014 Portfolio";

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function describe(p: unknown) {
  return (p as { description?: string }).description;
}

export function DevProjects() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".dp-giant", {
          xPercent: -22,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} data-theme="light" className="relative overflow-hidden bg-[#e8e4dc] px-6 pt-20 pb-48 text-ink md:px-12 md:pt-28 md:pb-72">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_72%_22%,rgba(255,255,255,0.75),transparent)]"
        style={{ maskImage: "linear-gradient(to bottom, transparent 0%, #000 40%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 40%)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute top-10 left-0 select-none md:top-14">
        <span className="dp-giant font-display block text-[clamp(9rem,28vw,28rem)] leading-none font-bold tracking-tighter whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(10,10,10,0.1)]">
          {giant}
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="grid gap-8 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <p className="font-mono text-[0.7rem] tracking-[0.25em] text-steel uppercase">{label}</p>
            <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">{title}</h2>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={0.12}>
            <p className="text-base leading-relaxed text-ink/65 md:text-lg">{intro}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-20 md:mt-20 md:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <li>
                <article className="group relative">
                  <ProjectBackdrop text={p.big} />
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-graphite shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-ink/10">
                      <div className="absolute inset-0 transition-[scale] duration-[1800ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none">
                        <div className="absolute inset-0">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            sizes="(min-width: 768px) 30vw, 100vw"
                            quality={100}
                            className="object-cover"
                          />
                          {p.reveal && <RevealImage src={p.reveal} alt="" />}
                        </div>
                      </div>
                    </div>

                    <div className="mt-7 flex items-baseline gap-4">
                      <span className="font-mono text-xs tracking-[0.2em] text-steel">
                        {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{p.name}</h3>
                    </div>
                    {describe(p) && <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/65 md:text-base">{describe(p)}</p>}
                    <span className="mt-4 block h-px origin-left scale-x-[0.35] bg-ink/25 transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
                    <div className="mt-4 flex items-center justify-between gap-4 text-xs text-ink/60">
                      <span className="truncate">{hostOf(p.url)}</span>
                      <span className="inline-flex shrink-0 items-center gap-2 font-medium text-ink">
                        Voir le projet <span aria-hidden="true">&#8599;</span>
                      </span>
                    </div>
                  </a>
                </article>
              </li>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-20 md:mt-28">
          <article className="group relative overflow-hidden rounded-2xl bg-ink p-6 text-paper shadow-[0_40px_80px_-40px_rgba(0,0,0,0.55)] ring-1 ring-ink/10 md:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 h-[520px] w-[820px] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-35 blur-[140px] transition-opacity duration-[1400ms] group-hover:opacity-60" style={{ background: "radial-gradient(circle, #4264a0, transparent 70%)" }} />

            <div className="relative grid gap-8 md:grid-cols-12 md:items-end md:gap-16">
              <div className="md:col-span-8">
                <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft uppercase">{"SaaS \u00b7 Fait maison"}</p>
                <div className="mt-5 flex items-center gap-4 md:gap-5">
                  <span className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-white/[0.06] p-2.5 md:size-16">
                    <Image src="/images/mvet-logo.png" alt="Logo Mvet" width={64} height={64} className="size-full object-contain" />
                  </span>
                  <h3 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.05] font-semibold tracking-tight">Mvet</h3>
                </div>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-paper/70 md:text-base">
                  {"Notre propre plateforme SaaS d\u2019agents IA, con\u00e7ue et d\u00e9velopp\u00e9e par Novus. Son premier agent, Ntoma, g\u00e8re vos e-mails : vous validez avant chaque envoi."}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {["Plateforme SaaS", "Agents IA", "Validation humaine"].map((t) => (
                    <li key={t} className="rounded-full border border-paper/20 px-3 py-1 font-mono text-[0.6rem] tracking-[0.15em] text-paper/65 uppercase">{t}</li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-4 md:text-right">
                <a href="https://mvet.tech" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-medium text-ink transition-opacity duration-300 hover:opacity-85">
                  {"D\u00e9couvrir Mvet"} <span aria-hidden="true">&#8599;</span>
                </a>
              </div>
            </div>

            <a href="https://mvet.tech" target="_blank" rel="noopener noreferrer" aria-label="Ouvrir mvet.tech" className="relative mt-10 block md:mt-14">
              <div className="overflow-hidden rounded-xl bg-graphite shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)] ring-1 ring-white/15 transition-transform duration-[1200ms] ease-out group-hover:-translate-y-1.5 motion-reduce:transition-none">
                <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-3">
                  <Image src="/images/mvet-logo.png" alt="" width={20} height={20} className="size-5 object-contain" />
                  <span className="mx-auto rounded-full bg-white/[0.06] px-4 py-1 font-mono text-[0.65rem] tracking-[0.1em] text-paper/55">mvet.tech</span>
                  <span className="w-[3.25rem]" aria-hidden="true" />
                </div>
                <Image src="/images/mvet-saas.jpg" alt="Aperçu de la plateforme Mvet" width={1600} height={1000} sizes="(min-width: 1400px) 1300px, 92vw" unoptimized className="block h-auto w-full" />
              </div>
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  );
}