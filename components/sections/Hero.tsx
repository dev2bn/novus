"use client";

import { HoverText } from "@/components/ui/HoverText";
import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ButtonLink, TextLink } from "@/components/ui/ButtonLink";
import { heroImage } from "@/lib/content/assets";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".js-in", {
          opacity: 0,
          y: 24,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.1,
        });
        gsap.to(".js-bg", {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      data-theme="dark"
      className="relative isolate flex min-h-dvh items-end overflow-hidden bg-ink px-6 pt-32 pb-20 text-paper md:px-12 md:pb-28"
    >
      {/* Image de fond (parallax léger) */}
      <div aria-hidden="true" className="js-bg absolute inset-x-0 -top-[8%] -z-20 h-[116%]">
        <Image
          src={heroImage}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
      </div>

      {/* Overlay sombre : ajuste bg-ink/60 (0 = image pure, 100 = noir) pour régler la lisibilité */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/60" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-ink/80 via-ink/30 to-transparent" />

      <div className="mx-auto w-full max-w-[1400px]">
        <div className="max-w-2xl">
          <p className="js-in font-mono text-xs tracking-[0.25em] text-paper/70 uppercase">
            Novus — Société numérique gabonaise
          </p>

          <HoverText as="h1" className="js-in font-display mt-6 text-[clamp(2rem,4vw,3.75rem)] leading-[1.08] font-semibold tracking-tight">Construire les technologies qui ouvrent de nouvelles possibilités.</HoverText>

          <p className="js-in mt-6 max-w-lg text-base leading-relaxed text-paper/75 md:text-lg">
            Nous concevons, développons et déployons des solutions numériques
            qui transforment les idées en expériences concrètes.
          </p>

          <div className="js-in mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href="/about" tone="onDark">
              Découvrir Novus
            </ButtonLink>
            <TextLink href="/solutions" tone="onDark">
              Explorer nos solutions
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}