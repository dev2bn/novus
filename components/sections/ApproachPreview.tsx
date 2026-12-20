import { SectionFade } from "@/components/ui/SectionFade";
import { HoverText } from "@/components/ui/HoverText";
import { Reveal } from "@/components/animations/Reveal";
import { TextLink } from "@/components/ui/ButtonLink";
import { steps } from "@/lib/content/home";

export function ApproachPreview() {
  return (
    <section data-theme="light" className="relative bg-paper px-6 pt-28 pb-72 text-ink md:px-12 md:pt-40 md:pb-[25rem]">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-ink/60 uppercase">05 — Notre approche</p>
        </Reveal>

        <Reveal className="mt-12 max-w-3xl">
          <HoverText as="h2" className="font-display text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.12] font-semibold tracking-tight">Des solutions réfléchies et durables.</HoverText>
        </Reveal>

        <ol className="mt-20 grid gap-x-8 gap-y-12 md:grid-cols-5">
          {steps.map((step, i) => (
            <li key={step.title} className="relative border-t border-ink/15 pt-6">
              <span aria-hidden="true" className="absolute -top-px left-0 h-px w-10 bg-accent" />
              <Reveal delay={i * 0.08}>
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                <p className="font-display mt-8 text-xl font-semibold tracking-tight md:text-2xl">
                  {step.title}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="mt-16">
          <TextLink href="/approach" tone="onLight">
            Voir notre méthode
          </TextLink>
        </Reveal>
      </div>
    <SectionFade to="var(--color-graphite)" />
    </section>
  );
}