import { ContactPattern } from "@/components/sections/ContactPattern";
import { HoverText } from "@/components/ui/HoverText";
import { Reveal } from "@/components/animations/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function ContactCta() {
  return (
    <section data-theme="light" className="relative isolate overflow-hidden bg-paper px-6 pt-20 pb-56 text-ink md:px-12 md:pt-28 md:pb-72">
      <ContactPattern />
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <HoverText as="h2" className="font-display max-w-3xl text-[clamp(2rem,4.6vw,4rem)] leading-[1.06] font-semibold tracking-tight">Un projet en tête ? Donnons-lui vie, ensemble.</HoverText>
        </Reveal>

        <Reveal className="mt-12" delay={0.1}>
          <ButtonLink href="/contact" tone="onLight">
            Entrer en contact
          </ButtonLink>
        </Reveal>
      </div>
      <div aria-hidden="true" data-keep="" className="pointer-events-none absolute inset-x-0 -bottom-px z-[1] h-[calc(10rem+1px)] md:h-[calc(14rem+1px)]" style={{ background: "linear-gradient(to bottom, color-mix(in srgb, var(--color-ink) 0%, transparent) 0%, color-mix(in srgb, var(--color-ink) 1%, transparent) 7%, color-mix(in srgb, var(--color-ink) 5%, transparent) 14%, color-mix(in srgb, var(--color-ink) 10%, transparent) 21%, color-mix(in srgb, var(--color-ink) 18%, transparent) 29%, color-mix(in srgb, var(--color-ink) 26%, transparent) 36%, color-mix(in srgb, var(--color-ink) 35%, transparent) 43%, color-mix(in srgb, var(--color-ink) 45%, transparent) 50%, color-mix(in srgb, var(--color-ink) 55%, transparent) 57%, color-mix(in srgb, var(--color-ink) 65%, transparent) 64%, color-mix(in srgb, var(--color-ink) 74%, transparent) 71%, color-mix(in srgb, var(--color-ink) 82%, transparent) 79%, color-mix(in srgb, var(--color-ink) 90%, transparent) 86%, color-mix(in srgb, var(--color-ink) 95%, transparent) 93%, color-mix(in srgb, var(--color-ink) 100%, transparent) 100%)" }} />
    </section>
  );
}