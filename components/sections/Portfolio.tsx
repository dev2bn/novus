"use client";

import { useRef } from "react";
import Image from "next/image";
import { ProjectBackdrop } from "@/components/ui/ProjectBackdrop";
import { PortfolioShapes } from "@/components/animations/PortfolioShapes";
import { RevealImage } from "@/components/ui/RevealImage";
import { PortfolioCta } from "@/components/sections/PortfolioCta";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { projects } from "@/lib/content/portfolio";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const title = "Des r\u00e9alisations qui parlent d\u2019elles-m\u00eames.".split(" ");

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

// Affiche une description si le projet en a une (champ facultatif `description` dans portfolio.ts).
function describe(p: unknown) {
  return (p as { description?: string }).description;
}

export function Portfolio() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 767px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desktop } = ctx.conditions as { desktop: boolean };

          gsap.to(".js-giant", {
            xPercent: -22,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          });

          gsap.from(".js-w", {
            yPercent: 115,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.07,
            scrollTrigger: { trigger: ".js-head", start: "top 80%" },
          });
          gsap.from(".js-head-meta", {
            y: 20,
            autoAlpha: 0,
            duration: 1,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: { trigger: ".js-head", start: "top 80%" },
          });

          const cards = gsap.utils.toArray<HTMLElement>(".js-card");

          const reveal = (card: HTMLElement, at: ScrollTrigger.Vars) => {
            gsap.fromTo(
              card.querySelector(".js-frame"),
              { clipPath: "inset(100% 0% 0% 0%)" },
              { clipPath: "inset(0% 0% 0% 0%)", duration: 1.7, ease: "power4.inOut", scrollTrigger: at }
            );
            gsap.fromTo(
              card.querySelector(".js-img"),
              { scale: 1.3 },
              { scale: 1, duration: 2.2, ease: "power3.out", scrollTrigger: at }
            );
            gsap.from(card.querySelectorAll(".js-meta"), {
              y: 26,
              autoAlpha: 0,
              duration: 1.1,
              ease: "power3.out",
              stagger: 0.12,
              delay: 0.5,
              scrollTrigger: at,
            });
          };

          if (desktop) {
            const pin = el.querySelector<HTMLElement>(".js-hpin")!;
            const track = el.querySelector<HTMLElement>(".js-htrack")!;
            const bar = el.querySelector<HTMLElement>(".js-hbar")!;
            gsap.set(pin, { overflowX: "hidden" });

            const dist = () => Math.max(0, track.scrollWidth - pin.clientWidth);
            const range = () => "+=" + dist();

            const move = gsap.to(track, {
              x: () => -dist(),
              ease: "none",
              scrollTrigger: { trigger: pin, start: "top top", end: range, scrub: 0.6, pin: true, anticipatePin: 1, invalidateOnRefresh: true },
            });
            gsap.fromTo(
              bar,
              { scaleX: 0 },
              { scaleX: 1, ease: "none", scrollTrigger: { trigger: pin, start: "top top", end: range, scrub: true, invalidateOnRefresh: true } }
            );

            cards.forEach((card) => {
              const onScreen = card.getBoundingClientRect().left < pin.clientWidth * 0.85;
              reveal(
                card,
                onScreen
                  ? { trigger: pin, start: "top 70%" }
                  : { trigger: card, containerAnimation: move, start: "left 88%", toggleActions: "play none none none" }
              );
            });
          } else {
            cards.forEach((card) => {
              reveal(card, { trigger: card, start: "top 82%" });
              gsap.fromTo(
                card.querySelector(".js-par"),
                { yPercent: -7 },
                {
                  yPercent: 7,
                  ease: "none",
                  scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
                }
              );
            });
          }
        }
      );
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root} id="portfolio"
      data-theme="light"
      className="relative overflow-hidden bg-[#e8e4dc] px-6 pt-28 pb-72 text-ink md:px-12 md:pt-44 md:pb-[25rem]"
    >
      <PortfolioShapes />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_72%_22%,rgba(255,255,255,0.75),transparent)]" style={{ maskImage: "linear-gradient(to bottom, transparent 0%, #000 40%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 40%)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute top-16 left-0 select-none md:top-20">
        <span className="js-giant font-display block text-[clamp(9rem,28vw,28rem)] leading-none font-bold tracking-tighter whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(10,10,10,0.1)]">
          {"Portfolio \u2014 Portfolio"}
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <div className="js-head grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="js-head-meta font-mono text-xs tracking-[0.25em] text-steel uppercase">03 &mdash; Portfolio</p>
            <h2 className="group/t font-display mt-8 text-[clamp(2rem,4.6vw,4rem)] leading-[1.08] font-semibold tracking-tight text-balance">
              {title.map((word, i) => (
                <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom transition-opacity duration-700 hover:opacity-100! hover:duration-150 group-hover/t:opacity-35">
                  <span className="js-w inline-block">{word}</span>
                </span>
              ))}
            </h2>
          </div>
          <p className="js-head-meta max-w-xs text-sm leading-relaxed text-ink/60 md:col-span-3 md:col-start-10">
            {"Une s\u00e9lection de projets con\u00e7us et livr\u00e9s par Novus."}
          </p>
        </div>
      </div>

      <div className="js-hpin relative z-10 mt-24 md:-mx-12 md:mt-16 md:flex md:min-h-screen md:flex-col md:justify-center md:gap-12 md:overflow-x-auto md:overflow-y-hidden">
        <div className="js-htrack grid gap-y-24 md:flex md:w-max md:items-start md:gap-16 md:pr-12 md:pl-[max(3rem,calc((100vw-1400px)/2))]">
          {projects.map((project, i) => (
            <article key={project.name} className="js-card group relative md:w-[min(60vw,840px)] md:shrink-0">
              <ProjectBackdrop text={project.big} />
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="block">
              <div className="js-frame relative aspect-[2/1] overflow-hidden rounded-lg bg-graphite ring-1 ring-ink/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)]">
                <div className="js-par absolute inset-x-0 -top-[10%] h-[120%] transition-[scale] duration-[1800ms] ease-out group-hover:scale-[1.05]">
                  <div className="js-img absolute inset-0">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      sizes="(min-width: 768px) 60vw, 100vw"
                      quality={100}
                      className="object-cover"
                    />
                    {project.reveal && <RevealImage src={project.reveal} alt="" />}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-baseline gap-5">
                <span className="js-meta font-mono text-xs tracking-[0.2em] text-steel">
                  {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
                <h3 className="js-meta font-display text-2xl font-semibold tracking-tight md:text-4xl">{project.name}</h3>
              </div>
              {describe(project) && (
                <p className="js-meta mt-4 max-w-md text-sm leading-relaxed text-ink/65 md:text-base">{describe(project)}</p>
              )}
              <span className="js-meta mt-4 block h-px origin-left bg-ink/25 transition-transform duration-700 ease-out group-hover:scale-x-100 md:scale-x-[0.35]" />
              <div className="js-meta mt-4 flex items-center justify-between gap-4 text-xs text-ink/60">
                <span className="truncate">{hostOf(project.url)}</span>
                <span className="inline-flex shrink-0 items-center gap-2 font-medium text-ink">
                  Voir le projet <span aria-hidden="true">&#8599;</span>
                </span>
              </div>
              </a>
            </article>
          ))}
        </div>

        <div aria-hidden="true" className="hidden h-px bg-ink/15 motion-reduce:hidden md:mx-12 md:block md:ml-[max(3rem,calc((100vw-1400px)/2+3rem))] md:mr-[max(3rem,calc((100vw-1400px)/2+3rem))]">
          <div className="js-hbar h-full origin-left bg-ink" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px]">
        <PortfolioCta />
      </div>
    </section>
  );
}