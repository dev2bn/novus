"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { SectionFade } from "@/components/ui/SectionFade";
import { DomainsPattern } from "@/components/sections/DomainsPattern";
import { HoverText } from "@/components/ui/HoverText";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Reveal } from "@/components/animations/Reveal";
import { domains } from "@/lib/content/home";
import ia1 from "@/public/images/services/ia-1.jpg";
import ia2 from "@/public/images/services/ia-2.jpg";
import dev1 from "@/public/images/services/dev-1.jpg";
import dev2 from "@/public/images/services/dev-2.jpg";

type Shot = { src: StaticImageData; delay: number; duration: number; offset: string };
type Preview = { shots?: [Shot, Shot]; label: string; text: string };

// Pour ajouter des images plus tard : ajouter une propri\u00e9t\u00e9 `shots` \u00e0 l'entr\u00e9e du service.
const previews: Record<number, Preview> = {
  0: {
    label: "Intelligence artificielle",
    text: "Nous concevons des mod\u00e8les, des assistants et des automatisations qui prennent en charge les t\u00e2ches r\u00e9p\u00e9titives, pour que vos \u00e9quipes se concentrent sur ce qui compte.",
    shots: [
      { src: ia1, delay: 0, duration: 700, offset: "" },
      { src: ia2, delay: 380, duration: 1000, offset: "mt-10" },
    ],
  },
  1: {
    label: "D\u00e9veloppement logiciel",
    text: "Applications web et mobiles, plateformes et outils m\u00e9tier : des logiciels sur mesure, pens\u00e9s pour durer et pour \u00e9voluer avec votre activit\u00e9.",
    shots: [
      { src: dev1, delay: 120, duration: 900, offset: "mt-6" },
      { src: dev2, delay: 0, duration: 750, offset: "" },
    ],
  },
  2: {
    label: "Digitalisation",
    text: "Nous accompagnons les entreprises dans leur transition num\u00e9rique : processus d\u00e9mat\u00e9rialis\u00e9s, outils connect\u00e9s et \u00e9quipes form\u00e9es pour en tirer parti.",
  },
};

const TEXT_DELAY = 200;
const SHOTS_DELAY = 700;

export function Domains() {
  const [active, setActive] = useState<number | null>(0);
  const lastPointer = useRef("mouse");

  return (
    <section data-theme="dark" className="relative bg-ink px-6 pt-28 pb-72 text-paper md:px-12 md:pt-40 md:pb-[25rem]">
      <DomainsPattern />
      <div className="relative mx-auto grid max-w-[1400px] gap-16 md:grid-cols-12 md:gap-y-14">
        <Reveal className="md:col-span-12">
          <p className="font-mono text-xs tracking-[0.25em] text-steel uppercase">
            02 &mdash; Domaines d&apos;intervention
          </p>
          <HoverText as="h2" className="font-display mt-8 max-w-3xl text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.12] font-semibold tracking-tight">
            Des expertises au service de vos ambitions.
          </HoverText>
        </Reveal>

        <div aria-hidden="true" className="pointer-events-none hidden md:col-span-4 md:grid md:self-start">
          {Object.entries(previews).map(([key, { shots, label, text }]) => {
            const on = active === Number(key);
            return (
              <div key={key} className="col-start-1 row-start-1 w-[140%]">
                <div className="max-w-md">
                  <span
                    style={{ transitionDelay: on ? `${TEXT_DELAY - 150}ms` : "0ms" }}
                    className={`block h-px origin-left bg-paper/25 transition-transform duration-1000 ease-out motion-reduce:transition-none ${
                      on ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                  <p
                    style={{ transitionDelay: on ? `${TEXT_DELAY}ms` : "0ms" }}
                    className={`mt-5 font-mono text-xs tracking-[0.25em] text-accent-soft uppercase transition-opacity duration-700 motion-reduce:transition-none ${
                      on ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    {label}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-paper/80 md:text-base">
                    {text.split(" ").map((word, k) => (
                      <span key={k} className="mr-[0.3em] inline-block overflow-hidden pb-[0.2em] align-bottom">
                        <span
                          style={{ transitionDelay: on ? `${TEXT_DELAY + 150 + k * 28}ms` : "0ms" }}
                          className={`inline-block transition-transform duration-700 ease-out motion-reduce:transition-none ${
                            on ? "translate-y-0" : "translate-y-full"
                          }`}
                        >
                          {word}
                        </span>
                      </span>
                    ))}
                  </p>
                </div>

                {shots && (
                  <div className="mt-10 grid grid-cols-2 items-start gap-3">
                    {shots.map(({ src, delay, duration, offset }) => (
                      <div
                        key={src.src}
                        style={{
                          transitionDelay: on ? `${SHOTS_DELAY + delay}ms` : "0ms",
                          transitionDuration: on ? `${duration}ms` : "300ms",
                        }}
                        className={`overflow-hidden rounded-[3px] bg-graphite transition-all ease-out motion-reduce:transition-none ${offset} ${
                          on ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                        }`}
                      >
                        <Image src={src} alt="" sizes="(min-width: 768px) 60vw, 90vw" quality={100} className="h-auto w-full" />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <ul
          className="border-b border-paper/10 md:col-span-7 md:col-start-6 md:self-start"
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setActive(0);
          }}
        >
          {domains.map((domain, i) => {
            const on = active === i;
            const dimmed = active !== null && !on;
            return (
              <li
                key={domain}
                className="relative border-t border-paper/10"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActive(i);
                }}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -top-px h-px origin-left bg-accent-soft transition-transform duration-700 ease-out motion-reduce:transition-none ${
                    on ? "scale-x-100" : "scale-x-0"
                  }`}
                />
                <Reveal>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`domain-panel-${i}`}
                    onPointerDown={(e) => {
                      lastPointer.current = e.pointerType;
                    }}
                    onClick={() => setActive((a) => (a === i && lastPointer.current !== "mouse" ? null : i))}
                    onFocus={(e) => {
                      if (e.currentTarget.matches(":focus-visible")) setActive(i);
                    }}
                    className="flex w-full items-baseline gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft md:gap-10 md:py-7"
                  >
                    <span className={`font-mono text-xs transition-colors duration-500 motion-reduce:transition-none ${on ? "text-accent-soft" : "text-steel"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display text-xl leading-snug font-medium tracking-tight transition-all duration-500 motion-reduce:transition-none md:text-2xl ${
                        on ? "translate-x-2 text-white" : dimmed ? "text-paper/40" : "text-paper/70"
                      }`}
                    >
                      {domain}
                    </span>
                  </button>

                  <div
                    id={`domain-panel-${i}`}
                    aria-hidden={!on}
                    className={`grid transition-[grid-template-rows] duration-500 motion-reduce:transition-none md:hidden ${
                      on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-6 pl-10 text-sm leading-relaxed text-paper/70">{previews[i]?.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-6 border-t border-white/15 pt-8 md:col-span-12 md:flex-row md:items-center md:justify-between">
          <p className="text-xs tracking-[0.3em] uppercase opacity-60">{"Un besoin pr\u00e9cis ? Voyez comment nous intervenons."}</p>
          <ButtonLink href="/solutions" tone="onDark">
            {"D\u00e9couvrir nos solutions"}
          </ButtonLink>
        </div>
      </div>
      <SectionFade to="var(--color-paper)" />
    </section>
  );
}