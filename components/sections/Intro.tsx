import { SectionFade } from "@/components/ui/SectionFade";
import { IntroPattern } from "@/components/sections/IntroPattern";
import { TextLink } from "@/components/ui/ButtonLink";
import { IntroImage } from "@/components/sections/IntroImage";
import { IntroTitle } from "@/components/sections/IntroTitle";
import { IntroFacts } from "@/components/sections/IntroFacts";
import { ImageReveal } from "@/components/sections/ImageReveal";

export function Intro() {
  return (
    <section data-theme="light" className="relative isolate bg-paper px-6 pt-28 pb-72 text-ink md:px-12 md:pt-40 md:pb-[25rem]">
      <IntroPattern />
      <div aria-hidden="true" className="js-fondu pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] z-[2] h-[calc(6rem+1px)] md:h-[calc(8rem+1px)]" style={{ background: "linear-gradient(to top, color-mix(in srgb, var(--color-paper) 100%, transparent) 0%, color-mix(in srgb, var(--color-paper) 99%, transparent) 7%, color-mix(in srgb, var(--color-paper) 95%, transparent) 13%, color-mix(in srgb, var(--color-paper) 90%, transparent) 20%, color-mix(in srgb, var(--color-paper) 82%, transparent) 27%, color-mix(in srgb, var(--color-paper) 74%, transparent) 33%, color-mix(in srgb, var(--color-paper) 65%, transparent) 40%, color-mix(in srgb, var(--color-paper) 55%, transparent) 47%, color-mix(in srgb, var(--color-paper) 45%, transparent) 53%, color-mix(in srgb, var(--color-paper) 35%, transparent) 60%, color-mix(in srgb, var(--color-paper) 26%, transparent) 67%, color-mix(in srgb, var(--color-paper) 18%, transparent) 73%, color-mix(in srgb, var(--color-paper) 10%, transparent) 80%, color-mix(in srgb, var(--color-paper) 5%, transparent) 87%, color-mix(in srgb, var(--color-paper) 1%, transparent) 93%, color-mix(in srgb, var(--color-paper) 0%, transparent) 100%)" }} />
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-12 md:items-stretch md:gap-16">
        <div className="flex flex-col justify-between gap-12 md:col-span-6">
          <div>
            <p className="font-mono text-xs tracking-[0.25em] text-ink/60 uppercase">01 &mdash; Qui sommes-nous</p>
            <IntroTitle text={"Novus, soci\u00e9t\u00e9 num\u00e9rique gabonaise fond\u00e9e en 2025."} />
          </div>

          <div>
            <p className="max-w-lg text-base leading-relaxed text-ink/70 md:text-lg">
              {"Nous modernisons la fa\u00e7on de travailler des entreprises : automatisation des processus, outils de productivit\u00e9 et de performance, au Gabon et ailleurs."}
            </p>
            <IntroFacts
              rows={[
                { label: "Origine", value: "Gabon" },
                { label: "Fondation", value: "2025" },
                { label: "Domaine", value: "Solutions num\u00e9riques et automatisation" },
                { label: "Produit", value: "Mvet" },
              ]}
            />
          </div>

          <div>
            <p className="max-w-md text-sm leading-relaxed text-ink/60">
              {"Notre conviction : une technologie n\u2019a de valeur que si elle est utile, accessible et capable d\u2019\u00e9voluer avec ceux qui l\u2019utilisent."}
            </p>
            <div className="mt-6">
              <TextLink href="/about" tone="onLight">
                En savoir plus sur Novus
              </TextLink>
            </div>
          </div>
        </div>

        <ImageReveal className="md:col-span-6 md:col-start-7">
          <IntroImage />
        </ImageReveal>
      </div>      <SectionFade to="var(--color-ink)" />
    </section>
  );
}
