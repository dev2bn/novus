import { SectionFade } from "@/components/ui/SectionFade";
import { Reveal } from "@/components/animations/Reveal";
import { TextLink } from "@/components/ui/ButtonLink";
import { products } from "@/lib/content/site";

export function SolutionsPreview() {
  const mvet = products[0];

  return (
    <section data-theme="light" className="relative bg-paper px-6 py-28 text-ink md:px-12 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.25em] text-ink/60 uppercase">03 — Nos solutions</p>
        </Reveal>

        <div className="mt-14 grid gap-16 md:grid-cols-12">
          <Reveal className="md:col-span-6">
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Premier produit de Novus
            </p>
            <p className="font-display mt-6 text-[clamp(3.5rem,8vw,7rem)] leading-[0.95] font-semibold tracking-tight">
              {mvet.name}
            </p>
            <p className="mt-8 max-w-md text-base leading-relaxed text-ink/70 md:text-lg">
              {mvet.summary}
            </p>
            <div className="mt-8">
              <TextLink href="/solutions" tone="onLight">
                Découvrir les solutions
              </TextLink>
            </div>
          </Reveal>

          <ul className="border-b border-ink/15 md:col-span-5 md:col-start-8 md:self-end">
            {mvet.agents.map((agent, i) => (
              <li key={agent.name} className="border-t border-ink/15">
                <Reveal className="flex items-baseline justify-between gap-6 py-7" delay={i * 0.08}>
                  <p className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                    {agent.name}
                  </p>
                  <p className="text-sm text-ink/60">{agent.role}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <SectionFade to="var(--color-paper)" />
    </section>
  );
}