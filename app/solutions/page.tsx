import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { PageIntro } from "@/components/sections/PageIntro";
import { ContactCta } from "@/components/sections/ContactCta";
import { agents, mvet, techDomains, type Product } from "@/lib/content/pages";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Les domaines technologiques de Novus et ses produits, à commencer par Mvet, plateforme d’agents intelligents.",
};

type Tone = "dark" | "light";

const toneClass = {
  dark: { label: "text-steel", body: "text-paper/80", frame: "border-paper/25" },
  light: { label: "text-ink/60", body: "text-ink/80", frame: "border-ink/25" },
} as const;

function Logo({ name, tone }: { name: string; tone: Tone }) {
  // À remplacer par le logo du produit.
  return (
    <div
      aria-hidden="true"
      className={`font-display flex size-14 items-center justify-center rounded-xl border text-xl font-semibold ${toneClass[tone].frame}`}
    >
      {name.charAt(0)}
    </div>
  );
}

function Details({ p, tone }: { p: Product; tone: Tone }) {
  const t = toneClass[tone];
  return (
    <dl className="grid gap-10 md:grid-cols-3">
      <div>
        <dt className={`font-mono text-xs tracking-[0.2em] uppercase ${t.label}`}>Problématique résolue</dt>
        <dd className={`mt-4 text-sm leading-relaxed ${t.body}`}>{p.problem}</dd>
      </div>
      <div>
        <dt className={`font-mono text-xs tracking-[0.2em] uppercase ${t.label}`}>Fonctionnalités principales</dt>
        <dd>
          <ul className={`mt-4 space-y-2 text-sm ${t.body}`}>
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </dd>
      </div>
      <div>
        <dt className={`font-mono text-xs tracking-[0.2em] uppercase ${t.label}`}>Public cible</dt>
        <dd className={`mt-4 text-sm leading-relaxed ${t.body}`}>{p.audience}</dd>
      </div>
    </dl>
  );
}

function ProductLink({ p }: { p: Product }) {
  if (!p.url) return null;
  return (
    <a
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group mt-10 inline-flex items-center gap-2 text-sm font-medium underline-offset-8 hover:underline"
    >
      Visiter {p.name}
      <ArrowUpRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

export default function SolutionsPage() {
  return (
    <main>
      <PageIntro kicker="Solutions" title="Des expertises, des produits.">
        <p>
          Novus développe ses propres produits et met son savoir-faire
          technologique au service de projets ambitieux.
        </p>
      </PageIntro>

      <section data-theme="light" className="bg-paper px-6 py-24 text-ink md:px-12 md:py-36">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.25em] text-ink/60 uppercase">A — Domaines technologiques</p>
          </Reveal>
          <ul className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {techDomains.map((d, i) => (
              <li key={d.name} className="border-t border-ink/15 pt-6">
                <Reveal delay={(i % 2) * 0.1}>
                  <p className="font-display text-xl font-semibold tracking-tight md:text-2xl">{d.name}</p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">{d.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-theme="dark" className="bg-ink px-6 py-24 text-paper md:px-12 md:py-36">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.25em] text-steel uppercase">B — Produits développés</p>
          </Reveal>

          <Reveal className="mt-14">
            <div className="flex items-center gap-5">
              <Logo name={mvet.name} tone="dark" />
              <p className="font-mono text-xs tracking-[0.2em] text-accent-soft uppercase">
                Premier produit de Novus
              </p>
            </div>
            <h2 className="font-display mt-8 text-[clamp(3rem,9vw,7.5rem)] leading-[0.95] font-semibold tracking-tight">
              {mvet.name}
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-steel md:text-lg">{mvet.summary}</p>
          </Reveal>

          <Reveal className="mt-14 border-t border-paper/10 pt-10">
            <Details p={mvet} tone="dark" />
            <ProductLink p={mvet} />
          </Reveal>
        </div>
      </section>

      <section data-theme="light" className="bg-paper px-6 py-24 text-ink md:px-12 md:py-36">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="font-mono text-xs tracking-[0.25em] text-ink/60 uppercase">
              Les agents de l’écosystème Mvet
            </p>
          </Reveal>

          <ul className="mt-14 border-b border-ink/15">
            {agents.map((a) => (
              <li key={a.name} className="border-t border-ink/15 py-14">
                <Reveal>
                  <div className="grid gap-10 md:grid-cols-12">
                    <div className="md:col-span-4">
                      <Logo name={a.name} tone="light" />
                      <h3 className="font-display mt-6 text-3xl font-semibold tracking-tight md:text-4xl">{a.name}</h3>
                      <p className="mt-2 text-sm text-accent">{a.role}</p>
                    </div>
                    <div className="md:col-span-8">
                      <p className="max-w-xl text-base leading-relaxed text-ink/70">{a.summary}</p>
                      <div className="mt-10">
                        <Details p={a} tone="light" />
                      </div>
                      <ProductLink p={a} />
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCta />
    </main>
  );
}