"use client";

import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";

const reasons = [
  {
    n: "01",
    title: "Des clients plus rapides que vous",
    text: "Un client habitu\u00e9 \u00e0 tout obtenir en quelques secondes n\u2019attend plus des jours une r\u00e9ponse, un devis ou une facture.",
  },
  {
    n: "02",
    title: "Des d\u00e9cisions fond\u00e9es sur des faits",
    text: "Quand les informations sont \u00e0 jour et au m\u00eame endroit, on pilote son activit\u00e9 avec des donn\u00e9es fiables plut\u00f4t qu\u2019au ressenti.",
  },
  {
    n: "03",
    title: "Une entreprise qui tient sans vous",
    text: "Des process document\u00e9s et num\u00e9riques permettent de grandir, de d\u00e9l\u00e9guer et de transmettre sans tout perdre.",
  },
];

const africa = [
  {
    title: "Le t\u00e9l\u00e9phone d\u2019abord",
    text: "Chez nous, le mobile est souvent le premier outil de travail. Les solutions doivent \u00eatre pens\u00e9es pour lui.",
  },
  {
    title: "Sauter des \u00e9tapes",
    text: "Inutile de passer par des syst\u00e8mes lourds et co\u00fbteux : on peut d\u00e9marrer simple, directement avec des outils actuels.",
  },
  {
    title: "Se structurer pour grandir",
    text: "Facturation, suivi, comptabilit\u00e9 : des process clairs inspirent confiance aux clients, aux partenaires et aux financeurs.",
  },
  {
    title: "Une r\u00e9alit\u00e9 \u00e0 respecter",
    text: "Connexion variable, habitudes locales, \u00e9quipes \u00e0 former : nous adaptons la solution au terrain, pas l\u2019inverse.",
  },
];

export function DigiWhy() {
  return (
    <section data-theme="light" className="bg-paper px-6 pt-20 pb-24 text-ink md:px-12 md:pt-28 md:pb-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-8 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <p className="font-mono text-[0.7rem] tracking-[0.25em] text-ink/55 uppercase">{"Pourquoi digitaliser"}</p>
            <h2 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
              {"Le num\u00e9rique n\u2019attend pas."}
            </h2>
          </Reveal>
          <Reveal className="md:col-span-5 md:col-start-8" delay={0.12}>
            <p className="text-base leading-relaxed text-ink/70 md:text-lg">
              {"Digitaliser son entreprise n\u2019est plus un confort. C\u2019est ce qui d\u00e9cide, aujourd\u2019hui, de la rapidit\u00e9 avec laquelle on sert ses clients et de la solidit\u00e9 avec laquelle on grandit."}
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3 md:gap-6">
          {reasons.map((r, i) => (
            <Reveal key={r.n} delay={i * 0.08}>
              <li className="group relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-2xl border border-ink/15 p-7 transition-colors duration-500 hover:border-ink hover:bg-ink hover:text-paper motion-reduce:transition-none md:p-8">
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent-soft transition-transform duration-700 ease-out group-hover:scale-x-100 motion-reduce:transition-none" />
                <span className="font-display text-6xl leading-none font-semibold text-transparent transition-all duration-500 [-webkit-text-stroke:1px_rgba(10,10,10,0.28)] group-hover:[-webkit-text-stroke-color:rgba(255,255,255,0.4)] md:text-7xl">{r.n}</span>
                <div className="mt-12">
                  <p className="font-display text-xl font-semibold tracking-tight md:text-2xl">{r.title}</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/65 transition-colors duration-500 group-hover:text-paper/75">{r.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-20 md:mt-28">
          <div data-theme="dark" className="relative overflow-hidden rounded-3xl bg-ink p-7 text-paper shadow-[0_50px_90px_-50px_rgba(0,0,0,0.6)] ring-1 ring-ink/10 md:p-16">
            <div aria-hidden="true" className="pointer-events-none absolute top-0 right-0 h-[520px] w-[720px] translate-x-1/4 -translate-y-1/3 rounded-full opacity-35 blur-[140px]" style={{ background: "radial-gradient(circle, #4264a0, transparent 70%)" }} />
            <span aria-hidden="true" className="font-display pointer-events-none absolute -right-6 -bottom-10 text-[clamp(7rem,20vw,19rem)] leading-none font-bold tracking-tighter text-transparent select-none [-webkit-text-stroke:1px_rgba(255,255,255,0.08)]">Afrique</span>

            <div className="relative grid gap-8 md:grid-cols-12 md:gap-16">
              <div className="md:col-span-6">
                <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft uppercase">{"Et chez nous, en Afrique"}</p>
                <h3 className="font-display mt-6 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.1] font-semibold tracking-tight text-balance">
                  {"Une longueur d\u2019avance \u00e0 saisir."}
                </h3>
              </div>
              <p className="text-base leading-relaxed text-paper/70 md:col-span-5 md:col-start-8 md:text-lg">
                {"Beaucoup d\u2019entreprises africaines n\u2019ont pas h\u00e9rit\u00e9 de lourds syst\u00e8mes \u00e0 remplacer. Elles peuvent adopter directement des outils modernes, pens\u00e9s pour le t\u00e9l\u00e9phone et pour leur r\u00e9alit\u00e9."}
              </p>
            </div>

            <ul className="relative mt-12 grid gap-x-12 gap-y-10 md:mt-16 md:grid-cols-2">
              {africa.map((a, i) => (
                <li key={a.title} className="group border-t border-paper/15 pt-6">
                  <p className="font-mono text-[0.7rem] tracking-[0.25em] text-accent-soft">{String(i + 1).padStart(2, "0")}</p>
                  <p className="font-display mt-4 text-xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-1.5 motion-reduce:transition-none md:text-2xl">{a.title}</p>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-paper/70 md:text-base">{a.text}</p>
                </li>
              ))}
            </ul>

            <div className="relative mt-14 flex flex-col gap-6 border-t border-paper/15 pt-8 md:mt-20 md:flex-row md:items-center md:justify-between">
              <p className="font-display max-w-xl text-xl leading-snug font-semibold tracking-tight md:text-2xl">
                {"Digitaliser aujourd\u2019hui, c\u2019est prendre de l\u2019avance sur ceux qui attendront."}
              </p>
              <Link href="/contact" className="inline-block self-start rounded-full bg-paper px-7 py-3.5 text-sm font-medium text-ink transition-opacity duration-300 hover:opacity-85">
                {"Parler de votre entreprise \u2192"}
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}